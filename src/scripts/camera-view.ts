import {
  LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, PerspectiveCamera,
  RepeatWrapping, Scene, SphereGeometry, SRGBColorSpace, Texture, WebGLRenderer,
} from 'three';
import { locations, portraitLens, type LocationName } from './camera-scenes';
import { createCameraModel } from './ptz-model';

const rad = Math.PI / 180;
const source = (name: string) => '/assets/images/pov/' + name + '.webp';

// Projection at unit distance. Cap the vertical FOV in portrait fullscreen so
// the image stays undistorted across narrow viewports.
export const halfWidthAt = (aspect: number, zoom: number, fov = 94) =>
  Math.min(Math.tan(fov * .5 * rad), portraitLens * aspect) / zoom;

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.src = url;
    image.decode().then(() => resolve(image), reject);
  });
}

function panoramaGeometry() {
  const sphere = new SphereGeometry(10, 128, 80);
  sphere.scale(-1, 1, 1);
  const material = new MeshBasicMaterial();
  const scene = new Scene();
  scene.add(new Mesh(sphere, material));
  return { scene, material };
}

// A browser without WebGL 2 can still look around the 360° photograph by
// projecting each output ray onto the equirectangular bitmap.
function softwareView(canvas: HTMLCanvasElement) {
  const screen = canvas.getContext('2d')!;
  const cache = new Map<LocationName, Uint32Array>();
  let pixels: Uint32Array | null = null;
  const width = 3072, height = width / 2;
  return {
    has(name: LocationName) {
      return cache.has(name);
    },
    select(name: LocationName) {
      pixels = cache.get(name) ?? null;
    },
    load(name: LocationName, image: HTMLImageElement) {
      const buffer = document.createElement('canvas');
      buffer.width = width;
      buffer.height = height;
      const ctx = buffer.getContext('2d')!;
      ctx.drawImage(image, 0, 0, width, height);
      const data = new Uint32Array(ctx.getImageData(0, 0, width, height).data.buffer);
      buffer.width = buffer.height = 0;
      cache.set(name, data);
      pixels = data;
    },
    render(bearing: number, pitch: number, lens: number, aspect: number) {
      if (!pixels) return;
      const w = Math.min(800, canvas.clientWidth, Math.floor(720 * aspect));
      const h = Math.round(w / aspect);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      const frame = screen.createImageData(w, h);
      const dest = new Uint32Array(frame.data.buffer);
      const sin = Math.sin(pitch), cos = Math.cos(pitch);
      const unit = width / (2 * Math.PI);
      const offset = ((bearing % (2 * Math.PI)) + 2 * Math.PI) * unit + width;
      const delta = 2 * lens / w;
      let index = 0;
      for (let j = 0; j < h; j++) {
        const y = (h * .5 - j - .5) * delta;
        const up = y * cos + sin;
        const forward = cos - y * sin;
        for (let i = 0; i < w; i++) {
          const x = (i + .5) * delta - lens;
          const u = Math.floor(offset + Math.atan2(x, forward) * unit) % width;
          const v = Math.max(0, Math.min(height - 1, Math.floor(height * .5 - Math.atan2(up, Math.hypot(x, forward)) * unit)));
          dest[index++] = pixels[v * width + u];
        }
      }
      screen.putImageData(frame, 0, 0);
    },
  };
}

export function createView(canvas: HTMLCanvasElement, modelCanvas: HTMLCanvasElement) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: false });
  const renderer = context ? new WebGLRenderer({ canvas, context, antialias: true }) : null;
  const fallback = renderer ? null : softwareView(canvas);
  const camera = new PerspectiveCamera(60, 1, .05, 100);
  const panorama = panoramaGeometry();
  const textures = new Map<LocationName, Texture>();
  const model = renderer && modelCanvas.getContext('webgl2', { antialias: true, alpha: true })
    ? createCameraModel(modelCanvas) : null;
  const poster = new Image();
  if (!model) {
    poster.alt = '';
    modelCanvas.replaceWith(poster);
  }

  let generation = 0;
  let current: LocationName | null = null;

  async function load(name: LocationName) {
    const request = ++generation;
    current = name;
    if (renderer) {
      const cached = textures.get(name);
      if (cached) {
        panorama.material.map = cached;
        panorama.material.needsUpdate = true;
        return;
      }
    } else if (fallback!.has(name)) {
      fallback!.select(name);
      return;
    }

    const image = await loadImage(source(name));
    if (request !== generation) return;

    if (fallback) {
      fallback.load(name, image);
    } else {
      const texture = new Texture(image);
      texture.colorSpace = SRGBColorSpace;
      texture.wrapS = RepeatWrapping;
      texture.generateMipmaps = true;
      texture.minFilter = LinearMipmapLinearFilter;
      texture.magFilter = LinearFilter;
      texture.anisotropy = Math.min(8, renderer!.capabilities.getMaxAnisotropy());
      texture.needsUpdate = true;
      textures.set(name, texture);
      panorama.material.map = texture;
      panorama.material.needsUpdate = true;
    }
  }

  function draw(pan: number, tilt: number, zoom: number, ptz: boolean) {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height || !current) return;
    const spec = locations[current];
    const aspect = width / height;
    const lens = halfWidthAt(aspect, zoom, ptz ? 94 : spec.fixedFov);
    const activePan = ptz ? pan : spec.fixedPan;
    const activeTilt = ptz ? tilt : spec.fixedTilt;
    const centre = spec.centre * 2 * Math.PI;

    if (renderer) {
      if (!panorama.material.map) return;
      const scale = Math.min(devicePixelRatio, 1.75, 1920 / width, 1350 / height);
      const w = Math.round(width * scale), h = Math.round(height * scale);
      if (w !== canvas.width || h !== canvas.height) renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.fov = 2 * Math.atan(lens / aspect) / rad;
      camera.updateProjectionMatrix();
      // After inverting the sphere along X, forward (-Z) corresponds to U=.75.
      const yaw = activePan * rad + centre - 1.5 * Math.PI;
      camera.rotation.set(activeTilt * rad, -yaw, 0, 'YXZ');
      renderer.render(panorama.scene, camera);
    } else {
      fallback!.render(centre + activePan * rad, activeTilt * rad, lens, aspect);
    }

    if (model) model.update(pan, ptz ? tilt : spec.fixedTilt, zoom, ptz);
    else {
      const url = source(ptz ? 'ptz' : 'fixed');
      if (poster.getAttribute('src') !== url) poster.src = url;
    }
  }
  return { load, draw };
}
