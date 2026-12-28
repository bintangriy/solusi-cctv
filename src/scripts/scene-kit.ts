import * as T from 'three';

type Paint = number | T.Material;
type Batch = { geometry: T.BufferGeometry; material: T.Material; matrices: T.Matrix4[]; colors: T.Color[] };

// All dimensions are metres. The four locations share the same daylight palette.
export function litScene(outdoors = false) {
  const scene = new T.Scene();
  scene.background = new T.Color(outdoors ? 0x99d4f5 : 0xd4e2ea);
  scene.fog = new T.FogExp2(outdoors ? 0xc7e5f8 : 0xd8e3ed, outdoors ? .016 : .012);
  const day = new T.DirectionalLight(outdoors ? 0xfff2de : 0xf0f7ff, outdoors ? 2.42 : 2);
  day.position.set(7, 11, 5);
  if (outdoors) {
    day.castShadow = true;
    day.shadow.mapSize.set(1536, 1536);
    day.shadow.camera = new T.OrthographicCamera(-15, 15, 15, -15, .05, 43);
    day.shadow.normalBias = .025;
    day.shadow.bias = -.0003;
    day.shadow.intensity = .58;
    day.shadow.radius = 2;
    day.shadow.autoUpdate = false;
    day.shadow.needsUpdate = true;
  }
  const fill = new T.DirectionalLight(0xffefe1, .65);
  fill.position.set(-4, 5, -7);
  scene.add(day, fill, new T.HemisphereLight(0xfff9ed, 0xb4c6e1, 1.65));
  return scene;
}

function painted(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const surface = document.createElement('canvas');
  surface.width = width;
  surface.height = height;
  draw(surface.getContext('2d')!);
  const map = new T.CanvasTexture(surface);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// Batch each geometry/material pair so hundreds of shelf items stay cheap to pan past.
export function createKit(outdoors = false) {
  const scene = litScene(outdoors);
  const flat = new T.MeshLambertMaterial();
  const cube = new T.BoxGeometry();
  const sphere = new T.SphereGeometry(.5, 12, 8);
  const cylinders = new Map<string, T.CylinderGeometry>();
  const batches = new Map<string, Batch>();
  const labels = new Map<string, T.MeshBasicMaterial>();
  const shades = new Map<number, T.MeshBasicMaterial>();
  const shadowMap = painted(64, 64, ctx => {
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, '#111e30');
    gradient.addColorStop(.45, '#111e30ad');
    gradient.addColorStop(1, '#111e3000');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  });

  const temp = new T.Object3D();
  let basis = new T.Matrix4();

  function transform(x: number, y: number, z: number, w: number, h: number, d: number,
                     ry: number, rx: number, rz: number) {
    temp.position.set(x, y, z);
    temp.rotation.set(rx, ry, rz, 'YXZ');
    temp.scale.set(w, h, d);
    temp.updateMatrix();
    return temp.matrix.clone().premultiply(basis);
  }

  function group(x: number, y: number, z: number, ry: number, build: () => void, rx = 0, rz = 0) {
    const parent = basis;
    basis = transform(x, y, z, 1, 1, 1, ry, rx, rz);
    build();
    basis = parent;
  }

  function place(geometry: T.BufferGeometry, color: Paint, matrix: T.Matrix4) {
    const material = typeof color === 'number' ? flat : color;
    const key = geometry.id + ':' + material.id;
    let batch = batches.get(key);
    if (!batch) {
      batch = { geometry, material, matrices: [], colors: [] };
      batches.set(key, batch);
    }
    batch.matrices.push(matrix);
    batch.colors.push(new T.Color(typeof color === 'number' ? color : 0xffffff));
  }

  function box(x: number, y: number, z: number, w: number, h: number, d: number,
               color: Paint, ry = 0, rx = 0, rz = 0) {
    place(cube, color, transform(x, y, z, w, h, d, ry, rx, rz));
  }

  function ball(x: number, y: number, z: number, w: number, h: number, d: number,
                color: Paint, ry = 0, rx = 0, rz = 0) {
    place(sphere, color, transform(x, y, z, w, h, d, ry, rx, rz));
  }

  function rod(x: number, y: number, z: number, radius: number, height: number,
               color: Paint, ry = 0, rx = 0, rz = 0, topRadius = radius) {
    const ratio = topRadius / radius;
    const sides = radius < .1 ? 12 : 20;
    const key = ratio + ':' + sides;
    let shape = cylinders.get(key);
    if (!shape) {
      shape = new T.CylinderGeometry(ratio, 1, 1, sides);
      cylinders.set(key, shape);
    }
    place(shape, color, transform(x, y, z, radius, height, radius, ry, rx, rz));
  }

  function shadow(x: number, y: number, z: number, w: number, d: number, opacity = .45, ry = 0) {
    let shade = shades.get(opacity);
    if (!shade) {
      shade = new T.MeshBasicMaterial({ map: shadowMap, transparent: true, opacity, depthWrite: false });
      shades.set(opacity, shade);
    }
    box(x, y + .006, z, w, .004, d, shade, ry);
  }

  function label(text: string, background = 0x14374b, foreground = 0xffffff, aspect = 3) {
    const key = [text, background, foreground, aspect].join('/');
    const cached = labels.get(key);
    if (cached) return cached;
    const w = Math.min(1024, Math.round(128 * aspect));
    const map = painted(w, 128, ctx => {
      ctx.fillStyle = new T.Color(background).getStyle();
      ctx.fillRect(0, 0, w, 128);
      ctx.fillStyle = new T.Color(foreground).getStyle();
      ctx.font = 'bold 86px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, w / 2, 68, w * .88);
    });
    const material = new T.MeshBasicMaterial({ map });
    labels.set(key, material);
    return material;
  }

  function finish() {
    for (const { geometry, material, matrices, colors } of batches.values()) {
      const mesh = new T.InstancedMesh(geometry, material, matrices.length);
      matrices.forEach((matrix, i) => {
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, colors[i]);
      });
      mesh.castShadow = mesh.receiveShadow = outdoors && !material.transparent && !(material instanceof T.MeshBasicMaterial);
      scene.add(mesh);
    }
    return scene;
  }

  return { scene, group, box, ball, rod, shadow, label, finish };
}
