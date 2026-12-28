import {
  PCFShadowMap, PerspectiveCamera, Scene, WebGLRenderer,
} from 'three';
import { locations, portraitLens, type LocationName } from './camera-scenes';
import { createCameraModel } from './ptz-model';

const rad = Math.PI / 180;
const source = (name: string) => '/assets/images/pov/' + name + '.webp';

// Projection at unit distance. Cap the vertical FOV in portrait fullscreen so
// the frame stays undistorted across narrow viewports.
export const halfWidthAt = (aspect: number, zoom: number, fov = 94) =>
  Math.min(Math.tan(fov * .5 * rad), portraitLens * aspect) / zoom;

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.src = url;
    image.decode().then(() => resolve(image), reject);
  });
}

// A browser without WebGL 2 can still pan around a pre-rendered cartoon
// panorama in PTZ mode and inspect the upper-right fixed mount render.
function softwareView(canvas: HTMLCanvasElement) {
  const screen = canvas.getContext('2d')!;
  let pixels: Uint32Array | null = null;
  let fixedImage: HTMLImageElement | null = null;
  const width = 2048, height = width / 2;
  return {
    load(panorama: HTMLImageElement, fixed: HTMLImageElement) {
      const buffer = document.createElement('canvas');
      buffer.width = width;
      buffer.height = height;
      const ctx = buffer.getContext('2d')!;
      ctx.drawImage(panorama, 0, 0, width, height);
      pixels = new Uint32Array(ctx.getImageData(0, 0, width, height).data.buffer);
      buffer.width = buffer.height = 0;
      fixedImage = fixed;
    },
    render(pan: number, tilt: number, zoom: number, aspect: number, ptz: boolean) {
      if (!ptz) {
        if (!fixedImage) return;
        const w = Math.min(1280, Math.max(1, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.5))));
        const h = Math.max(1, Math.round(w / aspect));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        const imgAspect = fixedImage.naturalWidth / fixedImage.naturalHeight;
        let sw = fixedImage.naturalWidth, sh = fixedImage.naturalHeight;
        if (imgAspect > aspect) sw = sh * aspect;
        else sh = sw / aspect;
        sw /= zoom;
        sh /= zoom;
        screen.drawImage(
          fixedImage,
          (fixedImage.naturalWidth - sw) * .5,
          (fixedImage.naturalHeight - sh) * .5,
          sw,
          sh,
          0,
          0,
          w,
          h,
        );
        return;
      }
      if (!pixels) return;
      const lens = halfWidthAt(aspect, zoom);
      const w = Math.min(800, canvas.clientWidth, Math.floor(720 * aspect));
      const h = Math.round(w / aspect);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      const frame = screen.createImageData(w, h);
      const dest = new Uint32Array(frame.data.buffer);
      const pitch = tilt * rad;
      const sin = Math.sin(pitch), cos = Math.cos(pitch);
      const unit = width / (2 * Math.PI);
      const offset = ((Math.PI + pan * rad) % (2 * Math.PI)) * unit + 2 * width;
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
  if (renderer) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFShadowMap;
  }
  const fallback = renderer ? null : softwareView(canvas);
  const camera = new PerspectiveCamera(60, 1, .05, 120);
  const scenes = new Map<LocationName, Scene>();
  const model = renderer && modelCanvas.getContext('webgl2', { antialias: true, alpha: true })
    ? createCameraModel(modelCanvas) : null;
  const poster = new Image();
  if (!model) {
    poster.alt = '';
    modelCanvas.replaceWith(poster);
  }

  let generation = 0;
  let current: LocationName | null = null;
  let scene: Scene | null = null;

  async function load(name: LocationName) {
    const request = ++generation;
    current = name;
    if (renderer) {
      let cached = scenes.get(name);
      if (!cached) {
        cached = locations[name].create();
        scenes.set(name, cached);
      }
      if (request !== generation) return;
      scene = cached;
      return;
    }
    const [panorama, fixed] = await Promise.all([
      loadImage(source(name)),
      loadImage(source(name + '-fixed')),
    ]);
    if (request !== generation) return;
    fallback!.load(panorama, fixed);
  }

  function draw(pan: number, tilt: number, zoom: number, ptz: boolean) {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height || !current) return;
    const aspect = width / height;
    if (renderer) {
      if (!scene) return;
      const spec = locations[current];
      const lens = halfWidthAt(aspect, zoom, ptz ? 94 : spec.fixedFov);
      const scale = Math.min(devicePixelRatio, 1.75, 1920 / width, 1350 / height);
      const w = Math.round(width * scale), h = Math.round(height * scale);
      if (w !== canvas.width || h !== canvas.height) renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.fov = 2 * Math.atan(lens / aspect) / rad;
      camera.updateProjectionMatrix();
      if (ptz) {
        camera.position.set(...spec.ptz);
        camera.rotation.set(tilt * rad, -pan * rad, 0, 'YXZ');
      } else {
        camera.position.set(...spec.fixed);
        camera.lookAt(...spec.target);
      }
      renderer.render(scene, camera);
    } else {
      fallback!.render(pan, tilt, zoom, aspect, ptz);
    }
    if (model) model.update(pan, tilt, zoom, ptz);
    else {
      const url = source(ptz ? 'ptz' : 'fixed');
      if (poster.getAttribute('src') !== url) poster.src = url;
    }
  }
  return { load, draw };
}
