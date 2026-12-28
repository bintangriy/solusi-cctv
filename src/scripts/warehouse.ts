import * as T from 'three';
import { litScene } from './scene-kit';

// Dimensions in metres. The ceiling mount places the observer 5 m above the concrete.
export function createWarehouse(): T.Scene {
  const scene = litScene();
  const root = new T.Group();
  scene.add(root);

  let seed = 18;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }

  function texture(size: number, paint: (ctx: CanvasRenderingContext2D) => void) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    paint(canvas.getContext('2d')!);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
  }

  // Batch the repetitive rack and carton geometry by material.
  const steel = new T.MeshLambertMaterial();
  const bright = new T.MeshBasicMaterial();
  const cube = new T.BoxGeometry();
  const drum = new T.CylinderGeometry(0.5, 0.5, 1, 20);
  const groups = new Map<T.Material, { geo: T.BufferGeometry; transforms: T.Matrix4[]; colors: T.Color[] }>();
  const temp = new T.Object3D();
  const basis = new T.Matrix4();
  const wheel = new T.MeshLambertMaterial();
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: number,
    mat: T.Material = steel,
    rz = 0,
    ry = 0,
  ) {
    let batch = groups.get(mat);
    if (!batch) {
      batch = { geo: mat === wheel ? drum : cube, transforms: [], colors: [] };
      groups.set(mat, batch);
    }
    temp.position.set(x, y, z);
    temp.rotation.set(0, ry, rz, 'YXZ');
    temp.scale.set(w, h, d);
    temp.updateMatrix();
    batch.transforms.push(temp.matrix.clone().premultiply(basis));
    batch.colors.push(new T.Color(color));
  }
  const navy = 0x123f73,
    orange = 0xef681d,
    yellow = 0xffbd17,
    dark = 0x242d32;
  const white = 0xffffff,
    light = 0xe5f7ff;
  const ground = texture(1536, (c) => {
    c.scale(0.75, 0.75);
    c.fillStyle = '#a4a9ab';
    c.fillRect(0, 0, 2048, 2048);
    for (let i = 0; i < 1100; i++) {
      const r = rand() * 92 + 2;
      const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, i % 2 ? '#ffffff16' : '#302d2515');
      g.addColorStop(1, '#92929200');
      const x = rand() * 2048,
        y = rand() * 2048;
      c.save();
      c.translate(x, y);
      c.fillStyle = g;
      c.fillRect(-r, -r, 2 * r, 2 * r);
      c.restore();
    }
    c.translate(1024, 1024);
    c.scale(51.2, 51.2);
    c.lineWidth = 0.024;
    c.strokeStyle = '#4554658c';
    for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) c.strokeRect(i * 5, j * 5, 5, 5);
    for (let i = 0; i < 24; i++) {
      c.strokeStyle = '#212b3422';
      c.lineWidth = 0.075;
      const x = rand() * 5 - 2.5,
        z = rand() * 15 - 8;
      for (const offset of [0, 1]) {
        c.beginPath();
        c.arc(x, z, 3 + offset, 0, rand() * Math.PI);
        c.stroke();
      }
    }
    for (const x of [-13.9, -9.9, -6.6, -2.6, 2.6, 6.6, 9.9, 13.9]) {
      c.fillStyle = '#eed059';
      for (const z of [-16, 3]) c.fillRect(x, z, 0.1, 13);
    }
    c.font = 'bold 1.1px Arial';
    c.textAlign = 'center';
    c.fillStyle = '#e3e2dd';
    for (const [x, code] of [
      [-8.25, 'A1'],
      [0, 'A2'],
      [8.25, 'A3'],
    ] as const) {
      c.fillText(code, x, -3.1);
      c.beginPath();
      c.moveTo(x, -12);
      c.lineTo(x + 0.7, -11.2);
      c.lineTo(x + 0.2, -11.2);
      c.lineTo(x + 0.2, -10);
      c.lineTo(x - 0.2, -10);
      c.lineTo(x - 0.2, -11.2);
      c.lineTo(x - 0.7, -11.2);
      c.fill();
    }
    c.fillStyle = '#b99a25';
    c.fillRect(-18, 1, 36, 0.12);
    c.fillRect(-18, -1, 36, 0.12);
    for (const x of [-11.9, -4.6, 4.6, 11.9])
      for (const z of [-16, 3]) {
        c.shadowColor = '#081524b0';
        c.shadowBlur = 50;
        c.fillStyle = '#27313b';
        c.fillRect(x - 1.5, z, 3, 13);
        c.shadowBlur = 12;
        c.fillRect(x - 1.5, z, 3, 13);
      }
    for (const x of [-18.8, 18.8]) {
      c.fillStyle = '#27313b';
      c.fillRect(x - 1, -2.3, 2, 4.6);
    }
    c.shadowBlur = 0;
    // Skylight spill near the perimeter and pooled light down the centre aisles.
    for (const x of [-16, -8, 0, 8, 16])
      for (const z of [-16, -7, 0, 7, 16]) {
        const light = c.createRadialGradient(x, z, 0, x, z, 5.3);
        light.addColorStop(0, '#e5f5ff6b');
        light.addColorStop(1, '#d7e9ff00');
        c.fillStyle = light;
        c.fillRect(x - 5.3, z - 5.3, 10.6, 10.6);
      }
    const border = c.createLinearGradient(0, -20, 0, 20);
    for (const [point, color] of [
      [0, '#22334588'],
      [0.06, '#22334500'],
      [0.94, '#22334500'],
      [1, '#22334588'],
    ] as const)
      border.addColorStop(point, color);
    c.fillStyle = border;
    c.fillRect(-20, -20, 40, 40);
    c.rotate(Math.PI / 2);
    c.fillRect(-20, -20, 40, 40);
    c.resetTransform();
    const pixels = c.getImageData(0, 0, 1536, 1536);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const noise = (rand() - 0.5) * 19;
      for (let j = 0; j < 3; j++) pixels.data[i + j] += noise;
    }
    c.putImageData(pixels, 0, 0);
  });
  const floor = new T.Mesh(new T.PlaneGeometry(40, 40), new T.MeshLambertMaterial({ map: ground }));
  floor.rotation.x = -Math.PI / 2;
  root.add(floor);
  const shade = new T.MeshBasicMaterial({
    map: texture(64, (c) => {
      const g = c.createRadialGradient(32, 32, 1, 32, 32, 32);
      g.addColorStop(0, '#08111ee6');
      g.addColorStop(0.55, '#08111e93');
      g.addColorStop(1, '#08111e00');
      c.fillStyle = g;
      c.fillRect(0, 0, 64, 64);
    }),
    transparent: true,
    depthWrite: false,
  });

  // Insulated wall panels, loading bays and skylights.
  function sign(text: string) {
    return new T.MeshBasicMaterial({
      map: texture(128, (c) => {
        c.fillStyle = '#103957';
        c.fillRect(0, 0, 128, 128);
        c.strokeStyle = '#e8f5fa';
        c.lineWidth = 3;
        c.strokeRect(4, 4, 120, 120);
        c.textAlign = 'center';
        c.fillStyle = '#fff';
        c.font = 'bold 17px Arial';
        c.fillText('ZONA', 64, 31);
        c.font = 'bold 72px Arial';
        c.fillText(text, 64, 102);
      }),
    });
  }
  const stripe = new T.MeshLambertMaterial({
    map: texture(128, (c) => {
      c.fillStyle = '#f2be09';
      c.fillRect(0, 0, 128, 128);
      c.fillStyle = '#2a2a2a';
      for (let x = -8; x < 128; x += 8) {
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x + 4, 0);
        c.lineTo(x + 12, 128);
        c.lineTo(x + 8, 128);
        c.fill();
      }
    }),
  });
  const wall = new T.MeshLambertMaterial({
    map: texture(128, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 128);
      g.addColorStop(0, '#656e7b');
      g.addColorStop(0.24, '#eaf0f4');
      g.addColorStop(0.8, '#b9bdc1');
      g.addColorStop(1, '#566067');
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    }),
  });
  const zones = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3'].map(sign);
  box(0, 9.1, 0, 40, 0.2, 40, 0xa2a7a9);
  for (let face = 0; face < 4; face++) {
    basis.makeRotationY((Math.PI / 2) * face);
    box(0, 4.5, -20.1, 40, 9, 0.2, white, wall);
    box(0, 0.64, -19.95, 40, 1.28, 0.1, 0x576475);
    box(0, 1.33, -19.91, 40, 0.1, 0.1, orange);
    for (let i = -19; i <= 19; i++) box(i, 5, -19.99, 0.03, 8, 0.07, 0x80888f);
    for (let i = -18; i <= 18; i += 6) {
      box(i, 4.5, -19.8, 0.33, 9, 0.38, 0x536273);
      box(i, 0.75, -19.8, 0.38, 1.5, 0.43, yellow);
      box(i, 7, -19.9, 5.5, 1.4, 0.2, light, bright);
      for (let j = -2; j <= 2; j++) box(i + j, 7, -19.76, 0.052, 1.4, 0.05, 0x697481);
    }
    if (face === 1) {
      // Emergency exit with a lit transom, push bars and two fire extinguishers.
      box(0, 1.5, -19.25, 3.95, 3, 0.54, dark);
      for (const x of [-0.9, 0.9]) {
        box(x, 1.4, -18.96, 1.78, 2.8, 0.18, 0x207057);
        box(x, 1.9, -18.84, 1.2, 0.63, 0.12, light, bright);
        box(x, 1.32, -18.76, 1.46, 0.08, 0.08, 0xbcc4c7);
      }
      const exit = new T.MeshBasicMaterial({
        map: texture(128, (c) => {
          c.fillStyle = '#00704d';
          c.fillRect(0, 0, 128, 128);
          c.fillStyle = '#edfff2';
          c.font = 'bold 29px Arial';
          c.textAlign = 'center';
          c.save();
          c.scale(1, 2.25);
          c.fillText('KELUAR', 64, 40, 110);
          c.restore();
        }),
      });
      box(0, 3.42, -19.3, 2.5, 0.76, 0.47, white, exit);
      for (const x of [2.6, 3.1]) {
        box(x, 1, -19.4, 0.42, 1.6, 0.47, 0x9e2022);
        box(x, 1, -19.1, 0.3, 0.86, 0.3, 0xdb3024, wheel);
        box(x, 1.5, -19.1, 0.25, 0.1, 0.16, dark);
        box(x, 1.15, -19.1, 0.31, 0.2, 0.31, white, wheel);
      }
    }
    if (face === 3) {
      // Glazed dispatch office with workstations.
      box(0, 3.66, -17.98, 10, 0.32, 4.6, navy);
      for (const x of [-4.9, 4.9]) box(x, 1.78, -17.97, 0.15, 3.56, 4.09, 0x76899c);
      for (const x of [-3.9, 3.9]) {
        box(x, 0.48, -15.31, 1.94, 0.14, 0.13, yellow);
        box(x, 0.88, -15.31, 1.94, 0.14, 0.13, yellow);
        for (const shift of [-0.94, 0.94]) box(x + shift, 0.47, -15.31, 0.14, 0.95, 0.14, yellow);
      }
      box(0, 3.13, -15.9, 9.92, 0.8, 0.2, 0xd2d8dc);
      box(0, 0.56, -15.9, 9.92, 1.12, 0.2, 0x315a81);
      box(0, 1.84, -19, 9.92, 3.4, 0.15, 0xeeeeea);
      for (const x of [-4.8, -3.2, -1.6, 0, 1.6, 3.2, 4.8]) box(x, 1.81, -15.77, 0.1, 3.45, 0.16, 0xb8c9d4);
      for (const x of [-3.2, 0, 3.2]) {
        box(x, 1.03, -16.98, 2.8, 0.11, 0.93, 0x986943);
        box(x, 1.37, -17, 0.21, 0.66, 0.18, dark);
        box(x, 1.65, -17, 1.27, 0.75, 0.14, dark);
        box(x, 1.65, -16.92, 1.17, 0.66, 0.04, 0x447491, bright);
        box(x, 3.01, -17, 2, 0.1, 0.28, white, bright);
      }
      box(0, 1.95, -15.8, 9.68, 1.75, 0.08, 0x6fd0f6, new T.MeshBasicMaterial({ transparent: true, opacity: 0.22 }));
    }
    if (face % 2 === 0)
      for (let i = -1; i <= 1; i++) {
        const x = i * 8.25,
          zone = zones[i + 1 + (face === 0 ? 0 : 3)];
        box(x, 2.3, -19.5, 5, 4.6, 0.5, dark);
        box(x, 2.2, -19.2, 4.45, 4.4, 0.1, 0xa1aab0);
        for (let h = 0.2; h < 4.3; h += 0.26) box(x, h, -19.14, 4.45, 0.018, 0.025, 0x56606b);
        box(x, 5.3, -19.38, 1.35, 1.35, 0.1, white, zone);
        box(x, 0.15, -19.06, 4.45, 0.3, 0.08, white, stripe);
        for (const dx of [-1, 1]) {
          box(x + dx, 2.45, -19.1, 1.25, 0.53, 0.1, dark);
          box(x + dx, 2.45, -19.04, 1.1, 0.38, 0.03, light, bright);
          box(x + dx * 2.67, 0.65, -18.6, 0.23, 1.3, 0.23, yellow);
          for (const h of [0.6, 1]) box(x + dx * 2.67, h, -18.6, 0.24, 0.15, 0.24, dark);
        }
      }
  }
  basis.identity();
  for (let i = -18; i < 20; i += 4) {
    box(0, 8.48, i, 40, 0.82, 0.14, 0x6a7784);
    box(0, 8.07, i, 40, 0.08, 0.32, 0x4d5864);
    box(i, 7.89, 0, 0.07, 0.08, 40, 0xae3920);
    for (const x of [-16, -8, 0, 8, 16]) {
      box(x, 7.56, i, 0.52, 0.13, 3, 0x94999b);
      box(x, 7.46, i, 0.43, 0.075, 2.87, white, bright);
    }
  }

  // Corrugated carton with a taped seam, shipping label and a barcode.
  const carton = new T.MeshLambertMaterial({
    map: texture(128, (c) => {
      c.fillStyle = '#e0ab70';
      c.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 128; i++) {
        c.fillStyle = i % 2 ? '#9e663011' : '#ffeebb11';
        c.fillRect(i, 0, 1, 128);
      }
      c.fillStyle = '#c89156';
      c.fillRect(55, 0, 18, 128);
      c.fillStyle = '#a36936';
      c.fillRect(63, 0, 1, 128);
      c.fillStyle = '#f9f7ee';
      c.fillRect(10, 16, 37, 40);
      c.fillStyle = '#3e3934';
      c.font = 'bold 10px Arial';
      c.fillText('SC-7', 15, 30);
      for (let i = 14; i < 44; i += 1 + rand() * 3) c.fillRect(i, 34, rand() * 2, 15);
      c.font = 'bold 20px Arial';
      c.fillText('↑↑', 92, 106);
      const g = c.createLinearGradient(0, 0, 0, 128);
      g.addColorStop(0, '#54260648');
      g.addColorStop(0.17, '#54260600');
      g.addColorStop(0.84, '#54260600');
      g.addColorStop(1, '#54260677');
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
      c.strokeStyle = '#784517';
      c.lineWidth = 3;
      c.strokeRect(0, 0, 128, 128);
    }),
  });
  function pallet(x: number, y: number, z: number, lit: number) {
    box(x, y + 0.095, z, 1.21, 0.06, 1.1, 0xc5a581);
    for (const off of [-0.49, 0, 0.49]) box(x, y + 0.04, z + off, 1.17, 0.08, 0.09, 0x977346);
    const tall = rand() > 0.45;
    const color = new T.Color().setRGB(lit, lit * (0.85 + 0.22 * rand()), lit * (0.7 + 0.44 * rand())).getHex();
    if (tall && lit < 0.5) {
      // Stacked reusable totes among the cardboard freight.
      for (let layer = 0; layer < 2; layer++) {
        const h = y + 0.38 + layer * 0.51;
        box(x, h, z, 1.1, 0.5, 0.97, 0x2d6386);
        box(x, h + 0.2, z, 1.15, 0.08, 1.02, 0x4788ac);
        box(x, h + 0.04, z, 1.114, 0.078, 0.29, 0x153248);
        box(x, h - 0.08, z + 0.26, 1.119, 0.13, 0.2, 0xe5e5d9);
      }
    } else if (tall) {
      box(x, y + 0.62, z, 1.12, 0.98, 1.04, color, carton);
    } else {
      const layers = rand() > 0.5 ? 2 : 3;
      for (let j = 0; j < layers; j++)
        for (const shift of [-0.27, 0.27]) {
          box(x, y + 0.335 + j * 0.414, z + shift, 1.1, 0.41, 0.53, color, carton);
        }
    }
  }
  for (const x of [-11.9, -4.6, 4.6, 11.9])
    for (const start of [-16, 3]) {
      for (let k = 0; k <= 5; k++) {
        const z = start + 2.6 * k;
        for (const side of [-1, 1]) {
          const sx = x + side * 1.47;
          box(sx, 3.45, z, 0.115, 6.9, 0.135, navy);
          box(sx, 0.31, z, 0.23, 0.62, 0.24, yellow);
          for (const h of [1.45, 3.2, 4.95]) box(sx, h, z, 0.12, 0.02, 0.145, 0x7492ab);
          if (k < 5)
            for (let level = 0; level < 4; level++) {
              const y = level * 1.7;
              if (level > 0) {
                box(sx, y - 0.08, z + 1.3, 0.107, 0.16, 2.6, orange);
                box(x + side * 0.72, y - 0.05, z + 1.3, 1.38, 0.1, 2.6, 0x626973);
                box(sx + side * 0.06, y - 0.07, z + 0.29, 0.02, 0.085, 0.27, white);
              }
              const lit = level === 3 ? 0.93 : 0.35 + rand() * 0.35;
              for (const off of [0.68, 1.94]) if (rand() > 0.13) pallet(x + side * 0.82, y, z + off, lit);
            }
        }
        box(x, 6.8, z, 3, 0.1, 0.1, navy);
        if (k === 0 || k === 5) {
          for (let j = 0; j < 4; j++) box(x, 0.85 + 1.7 * j, z, 3.26, 0.067, 0.07, navy, steel, (j % 2 ? 1 : -1) * 0.52);
          if (Math.abs(z) === 3) {
            const index = x === -11.9 ? 0 : x < 0 ? 1 : 2;
            box(x, 5.12, z - Math.sign(z) * 0.15, 0.97, 0.97, 0.008, white, zones[index + (z > 0 ? 3 : 0)]);
          }
        }
      }
    }

  // Receiving area with staged pallets and a manual pallet jack.
  for (const [x, z] of [
    [-1.68, 9],
    [-1.68, 10.4],
    [-0.25, 10.4],
    [1.75, 14],
    [-1.64, 14],
    [17, -6],
    [-17, 3],
  ]) {
    box(x, 0.009, z, 2.6, 0.005, 2.2, white, shade);
    pallet(x, 0, z, 0.86);
  }
  basis.makeRotationY(2.48).setPosition(0.84, 0, 6.9);
  box(0, 0.009, 0, 1.6, 0.005, 2.5, white, shade);
  for (const s of [-1, 1]) {
    box(s * 0.23, 0.096, 0.25, 0.17, 0.09, 1.27, yellow);
    box(s * 0.11, 0.14, -0.59, 0.23, 0.13, 0.23, dark, wheel, Math.PI / 2);
    box(s * 0.18, 0.07, 0.8, 0.13, 0.11, 0.13, dark, wheel, Math.PI / 2);
    box(s * 0.18, 1.27, -0.65, 0.053, 0.29, 0.05, dark);
  }
  box(0, 0.22, -0.38, 0.6, 0.29, 0.27, yellow);
  box(0, 0.64, -0.65, 0.084, 1.01, 0.09, dark);
  for (const h of [1.126, 1.413]) box(0, h, -0.65, 0.406, 0.054, 0.06, dark);

  // Lift truck parked diagonally in the main aisle.
  basis.makeRotationY(-0.59).setPosition(1.18, 0, -7.3);
  const amber = 0xffac0b;
  box(0, 0.009, 0, 2.7, 0.004, 5, white, shade);
  for (const s of [-1, 1]) box(s * 0.32, 0.008, 1.9, 0.46, 0.004, 1.67, white, shade);
  box(0, 0.28, 0, 1.25, 0.31, 2.45, dark);
  box(0, 0.63, -0.2, 1.32, 0.58, 2.11, amber);
  box(0, 0.83, -1.21, 1.2, 0.42, 0.36, amber);
  box(0, 1.03, -0.91, 1.27, 0.17, 0.79, 0x454b50);
  box(0, 0.93, 0, 1.09, 0.13, 1.09, dark);
  box(0, 1.23, -0.11, 0.63, 0.17, 0.55, 0x262829);
  box(0, 1.51, -0.35, 0.63, 0.65, 0.15, 0x262829);
  box(0, 1.32, 0.54, 0.11, 0.65, 0.11, dark);
  box(0, 1.64, 0.54, 0.42, 0.06, 0.38, dark, wheel);
  for (const s of [-1, 1]) {
    for (const z of [-0.89, 0.88]) {
      box(s * 0.595, 0.345, z, 0.687, 0.27, 0.687, 0x202225, wheel, Math.PI / 2);
      box(s * 0.73, 0.345, z, 0.375, 0.06, 0.375, 0x58636a, wheel, Math.PI / 2);
      box(s * 0.77, 0.345, z, 0.17, 0.065, 0.17, 0xa1abb0, wheel, Math.PI / 2);
    }
    for (const z of [-0.72, 0.77]) box(s * 0.56, 1.62, z, 0.075, 1.48, 0.083, dark);
    box(s * 0.56, 2.39, 0, 0.09, 0.1, 1.62, dark);
    box(s * 0.42, 1.45, 1.29, 0.13, 2.6, 0.18, dark);
    box(s * 0.42, 1.4, 1.39, 0.065, 2.49, 0.04, 0xa1a6a8);
    box(s * 0.32, 0.12, 1.97, 0.14, 0.066, 1.08, 0x484d54);
    box(s * 0.48, 1, -1.417, 0.17, 0.1, 0.05, 0xb22e11);
    box(s * 0.46, 2.34, 0.84, 0.16, 0.105, 0.07, white, bright);
  }
  for (let i = -4; i <= 4; i++) box(0, 2.39, i * 0.19, 1.12, 0.08, 0.078, dark);
  box(0, 2.7, 1.29, 0.88, 0.12, 0.2, dark);
  box(0, 0.69, 1.33, 0.88, 0.17, 0.18, dark);
  box(0, 0.16, 1.38, 0.96, 0.13, 0.14, dark);
  box(0, 1.11, 1.23, 0.12, 1.54, 0.12, 0x48545b, wheel);
  box(0, 2.31, 1.23, 0.078, 0.92, 0.078, 0xd4dae1, wheel);
  for (const side of [-1, 1]) {
    box(side * 0.28, 1.45, 1.33, 0.034, 2.49, 0.064, 0x40474f);
    box(side * 0.28, 0.25, 1.44, 0.14, 0.32, 0.09, dark);
  }
  box(0.45, 2.54, -0.67, 0.17, 0.25, 0.17, 0xff8400, wheel);
  basis.identity();

  for (const [material, { geo, transforms, colors }] of groups) {
    const mesh = new T.InstancedMesh(geo, material, transforms.length);
    transforms.forEach((matrix, i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, colors[i]);
    });
    root.add(mesh);
  }
  return scene;
}
