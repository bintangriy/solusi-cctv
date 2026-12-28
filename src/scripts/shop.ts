import * as T from 'three';
import { createKit } from './scene-kit';

// A 13.2 × 14.4 m neighbourhood shop. The glazed storefront faces -Z.
export function createShop(): T.Scene {
  const { scene, box, rod, ball, shadow, label, group, finish } = createKit();
  const navy = 0x16466b,
    blue = 0x266598,
    orange = 0xfe852d,
    yellow = 0xffcb4b;
  const graphite = 0x293944,
    milk = 0xfff6e5,
    steel = 0xc7d1da,
    red = 0xd94a3f;
  const wood = 0xcb8a4d,
    leaf = 0x518353,
    mint = 0x77c4b0;
  const sky = new T.MeshBasicMaterial({ color: 0xe7f6ff });
  const glass = new T.MeshBasicMaterial({ color: 0x88d2f5, transparent: true, opacity: 0.14, depthWrite: false });
  const turn = Math.PI / 2;
  let seed = 275;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Porcelain tiles with softly baked light pools and cabinet contact shadows.
  const floor = document.createElement('canvas');
  floor.width = 1056;
  floor.height = 1152;
  const ctx = floor.getContext('2d')!;
  ctx.fillStyle = '#b9bdc1';
  ctx.fillRect(0, 0, floor.width, floor.height);
  for (let x = 0; x < 22; x++)
    for (let z = 0; z < 24; z++) {
      ctx.fillStyle = ['#ceccc8', '#cbcbc7', '#d8d6cf', '#d5d2cb'][Math.floor(random() * 4)];
      ctx.fillRect(x * 48, z * 48, 47, 47);
    }
  ctx.translate(528, 576);
  ctx.scale(80, 80);
  for (const x of [-4, 0, 4])
    for (const z of [-4, 0, 4]) {
      const pool = ctx.createRadialGradient(x, z, 0, x, z, 3);
      pool.addColorStop(0, '#fffef8c0');
      pool.addColorStop(1, '#fffffe00');
      ctx.fillStyle = pool;
      ctx.fillRect(x - 3, z - 3, 6, 6);
    }
  function contact(x: number, z: number, w: number, d: number) {
    ctx.fillStyle = '#2c3541';
    ctx.shadowColor = '#172437cd';
    for (const blur of [54, 28, 9]) {
      ctx.shadowBlur = blur;
      ctx.fillRect(x - w / 2, z - d / 2, w, d);
    }
  }
  for (const side of [-1, 1]) {
    contact(side * 6.3, 0, 0.5, 14.4);
    for (const center of [-1.84, 2.18]) contact(side * 2.05, center, 0.92, 2.84);
  }
  contact(0, 6.87, 13, 0.68);
  contact(-2.49, -4.92, 2.65, 0.83);
  contact(3.36, -5.06, 2.24, 1.34);
  const map = new T.CanvasTexture(floor);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const tiles = new T.Mesh(new T.PlaneGeometry(13.2, 14.4), new T.MeshLambertMaterial({ map }));
  tiles.rotation.x = -turn;
  scene.add(tiles);
  box(0, 4.55, 0, 13.4, 0.16, 14.6, milk);
  for (let x = -6; x <= 6; x += 1.2) box(x, 4.45, 0, 0.03, 0.035, 14.4, steel);
  for (let z = -6; z <= 6; z += 1.2) box(0, 4.45, z, 13.2, 0.035, 0.03, steel);
  for (const x of [-4, 0, 4])
    for (const z of [-4.8, -2.4, 0, 2.4, 4.8]) {
      box(x, 4.38, z, 2.06, 0.14, 0.56, steel);
      box(x, 4.29, z, 1.96, 0.055, 0.46, sky);
    }
  for (let wall = 0; wall < 4; wall++) {
    const width = wall % 2 ? 14.4 : 13.2;
    group(0, 0, 0, wall * turn, () => {
      const z = -(wall % 2 ? 6.6 : 7.2);
      if (wall) box(0, 1.45, z - 0.05, width, 2.9, 0.1, milk);
      box(0, 3.68, z - 0.04, width, 1.58, 0.12, milk);
      box(0, 3.67, z + 0.06, width, 0.68, 0.09, navy);
      box(0, 3.27, z + 0.07, width, 0.11, 0.1, orange);
      box(0, 3.13, z + 0.07, width, 0.09, 0.1, yellow);
    });
  }

  // Exterior remains visible through the entrance and on close zoom.
  box(0, -0.09, -14.2, 32, 0.16, 14, 0xbbc4c6);
  box(0, -0.015, -12.8, 32, 0.04, 4.8, 0x68717a);
  for (let x = -14; x <= 14; x += 3) box(x, 0.01, -12.8, 1.4, 0.02, 0.12, milk);
  for (let i = -3; i <= 3; i++) {
    const x = i * 5;
    box(x, 3, -19, 4.95, 6, 4.4, i % 2 ? 0xd8c29e : 0xc4d5dc);
    box(x, 1.3, -16.77, 4, 2.6, 0.18, 0x668497);
    box(x, 2.83, -16.4, 4.9, 0.3, 1.2, i % 2 ? 0xd16f4c : 0x398e95);
    for (const dx of [-1, 1]) box(x + dx, 4.6, -16.77, 1.64, 1.68, 0.24, 0x5c849b);
  }
  for (const x of [-6, -2.8, 3.24, 8]) {
    box(x, 0.31, -9.22, 1.8, 0.62, 0.73, 0x907368);
    rod(x, 1.36, -9.22, 0.12, 2.26, 0x7a5236);
    ball(x, 2.57, -9.22, 2.3, 2.34, 2.3, leaf);
    ball(x - 0.64, 2.3, -9.05, 1.75, 1.86, 1.75, 0x78a14d);
    for (let i = -3; i <= 3; i++) ball(x + i * 0.2, 0.77, -9.2, 0.6, 0.76, 0.57, i % 2 ? 0x6d9643 : leaf);
  }
  for (let i = -3; i <= 3; i++) box(0, 0.013, -12.8 + i * 0.6, 2.78, 0.024, 0.29, milk);
  for (const x of [-1.58, 1.58]) {
    rod(x, 0.42, -8.69, 0.09, 0.84, graphite);
    rod(x, 0.72, -8.69, 0.096, 0.078, yellow);
  }
  for (const x of [-6.6, -5.3, -4, -2.7, -1.4, 1.4, 2.7, 4, 5.3, 6.6]) {
    box(x, 1.56, -7.1, 0.085, 3.12, 0.1, graphite);
  }
  for (const side of [-1, 1]) {
    const x = side * 4;
    box(x, 1.52, -7.18, 5.2, 3.04, 0.04, glass);
    box(x, 0.11, -7.11, 5.2, 0.22, 0.13, navy);
    box(x, 1.15, -7.045, 5.2, 0.145, 0.025, orange);
    box(x, 1.01, -7.045, 5.2, 0.08, 0.025, yellow);
    box(side * 0.69, 1.33, -7.08, 1.36, 2.66, 0.05, glass);
    box(side * 0.04, 1.33, -7.045, 0.08, 2.66, 0.07, graphite);
    box(side * 0.22, 1.26, -6.999, 0.045, 0.63, 0.07, milk);
  }
  box(0, 2.89, -7.07, 2.8, 0.5, 0.14, navy);
  box(0, 2.9, -6.99, 1.57, 0.35, 0.018, label('PINTU MASUK', navy, milk, 4.5));
  box(0, 0.012, -6.32, 2.5, 0.024, 1.14, graphite);
  for (let i = -12; i <= 12; i++) box(i * 0.092, 0.026, -6.32, 0.033, 0.006, 1.01, 0x424f59);

  // Cash desk with display, keypad, scanner, shopping bags and stackable baskets.
  group(-2.49, 0, -4.92, 0, () => {
    box(0, 0.47, 0, 2.65, 0.94, 0.83, navy);
    box(0, 0.98, 0, 2.78, 0.105, 0.98, milk);
    box(0, 0.19, 0.42, 2.65, 0.19, 0.04, orange);
    box(0, 0.59, 0.42, 1.29, 0.38, 0.018, label('KASIR', navy, milk, 3.4));
    box(-0.3, 1.06, 0.03, 0.43, 0.06, 0.23, graphite);
    box(-0.3, 1.21, 0.03, 0.095, 0.31, 0.08, graphite);
    box(-0.3, 1.46, 0.03, 0.66, 0.4, 0.09, graphite);
    box(-0.3, 1.46, 0.079, 0.59, 0.33, 0.011, label('Rp 25.000', 0x122632, mint, 2.5));
    box(0.62, 1.048, 0.04, 0.46, 0.034, 0.42, graphite);
    box(0.62, 1.07, 0.04, 0.33, 0.015, 0.3, steel);
    box(0.62, 1.081, 0.04, 0.26, 0.009, 0.013, red);
    box(0.12, 1.09, 0.26, 0.21, 0.106, 0.27, graphite);
    box(0.12, 1.15, 0.18, 0.16, 0.01, 0.078, mint);
    for (let i = -1; i <= 1; i++)
      for (let j = 0; j < 3; j++)
        box(0.12 + i * 0.058, 1.15, 0.25 + j * 0.046, 0.044, 0.014, 0.035, j === 2 ? mint : steel);
    for (let i = 0; i < 2; i++) {
      box(-1.12 + i * 0.29, 1.22, 0, 0.26, 0.39, 0.24, 0xdeaf75);
      for (const x of [-0.055, 0.055]) box(-1.12 + x + i * 0.29, 1.46, 0, 0.014, 0.12, 0.015, wood);
      box(-1.12 + i * 0.29, 1.52, 0, 0.125, 0.015, 0.015, wood);
    }
    for (const x of [-0.5, 0.5]) box(x, 3.87, 0, 0.021, 1.1, 0.021, graphite);
    box(0, 3.15, 0, 1.62, 0.49, 0.08, label('KASIR', orange, graphite, 3.3));
  });
  shadow(1.76, 0, -6.13, 1.26, 1.24);
  for (let i = 0; i < 8; i++) {
    box(1.76, 0.17 + i * 0.068, -6.13, 0.46, 0.28, 0.57, orange);
    box(1.76, 0.32 + i * 0.068, -6.13, 0.51, 0.04, 0.62, navy);
  }
  box(1.76, 0.816, -6.13, 0.402, 0.014, 0.5, 0x9b4818);

  // A shopping trolley in the queue gives the two cameras a clear common subject.
  group(-0.68, 0, -3.65, -0.46, () => {
    shadow(0, 0, 0, 1.42, 1.84, 0.55);
    for (const x of [-0.26, 0.26]) {
      for (const z of [-0.39, 0.39]) {
        rod(x, 0.079, z, 0.078, 0.068, graphite, 0, 0, turn);
        box(x, 0.16, z, 0.055, 0.14, 0.045, steel);
      }
      box(x, 0.22, 0, 0.044, 0.048, 0.9, steel);
      box(x, 0.62, 0.428, 0.041, 0.88, 0.043, steel);
      box(x, 0.72, -0.407, 0.043, 0.39, 0.045, steel);
      box(x, 0.9, 0.011, 0.041, 0.053, 0.92, orange);
      for (let i = -4; i <= 4; i++) box(x, 0.696, i * 0.094, 0.019, 0.362, 0.024, steel);
      for (const y of [0.53, 0.735]) box(x, y, 0, 0.029, 0.032, 0.844, steel);
    }
    box(0, 0.533, 0, 0.541, 0.049, 0.85, steel);
    box(0, 1.064, 0.428, 0.65, 0.069, 0.073, orange);
    for (const z of [-0.407, 0.428]) {
      box(0, 0.9, z, 0.54, 0.053, 0.04, orange);
      box(0, 0.736, z, 0.52, 0.03, 0.025, steel);
      for (let i = -2; i <= 2; i++) box(i * 0.098, 0.695, z, 0.024, 0.374, 0.02, steel);
    }
    for (const x of [-0.12, 0.12]) {
      box(x, 0.67, 0.18, 0.2, 0.23, 0.28, x < 0 ? mint : yellow);
      box(x, 0.753, -0.1, 0.2, 0.387, 0.205, x < 0 ? red : milk);
      box(x, 0.892, -0.1, 0.206, 0.061, 0.21, x < 0 ? milk : blue);
    }
  });

  // Produce island. Each crate has handholds and a removable price tab.
  group(3.36, 0, -5.06, 0, () => {
    box(0, 0.35, 0, 2.24, 0.7, 1.34, navy);
    box(0, 0.68, 0, 2.37, 0.1, 1.46, orange);
    box(0, 0.4, 0.68, 1.91, 0.3, 0.009, label('BUAH SEGAR', navy, milk, 6));
    for (let i = 0; i < 6; i++) {
      const x = ((i % 3) - 1) * 0.78,
        z = i < 3 ? 0.36 : -0.36;
      const fruit = [0xff8c14, 0x9dc535, red, 0xffce38, 0x619a40, 0xeb6340][i];
      const y = i < 3 ? 0.77 : 0.94;
      box(x, y - 0.08, z, 0.75, 0.15, 0.69, wood);
      for (const side of [-1, 1]) {
        box(x, y + 0.083, z + side * 0.33, 0.745, 0.17, 0.03, wood);
        box(x + side * 0.35, y + 0.083, z, 0.035, 0.17, 0.66, 0xb17137);
      }
      for (let a = 0; a < 4; a++)
        for (let b = 0; b < 4; b++) {
          ball(x + (a - 1.5) * 0.16, y + 0.12 + 0.035 * random(), z + (b - 1.5) * 0.15, 0.167, 0.18, 0.155, fruit);
        }
      box(x, y + 0.085, z + 0.345, 0.22, 0.11, 0.013, milk);
    }
    box(1.05, 1.54, -0.4, 0.036, 1.36, 0.035, graphite);
    box(1.05, 2.18, -0.4, 0.92, 0.54, 0.03, label('PROMO', orange, milk, 1.7));
  });

  const packs = [red, orange, 0x649437, yellow, mint, 0x3779b4, 0xd07958, 0x974d6b];
  const promo = label('PROMO', red, milk, 3);
  const drinks = [0xe77d26, 0x359978, 0x53b9d2, 0xe24b42, 0x76412a];
  function bottle(x: number, y: number, z: number, color: number) {
    rod(x, y + 0.1, z, 0.055, 0.2, color);
    box(x, y + 0.107, z + 0.049, 0.085, 0.072, 0.018, milk);
    rod(x, y + 0.23, z, 0.055, 0.06, color, 0, 0, 0, 0.027);
    rod(x, y + 0.273, z, 0.03, 0.026, navy);
  }

  function stock(x: number, z: number, yaw: number, width: number, levels: number, side: number) {
    group(x, 0, z, yaw, () => {
      box(0, 0.19 * levels + 0.05, -0.22, width, 0.38 * levels, 0.06, 0xb1c0c9);
      for (const end of [-1, 1])
        box(end * (width / 2 - 0.018), 0.19 * levels + 0.05, 0, 0.048, 0.38 * levels, 0.46, navy);
      for (let row = 0; row < levels; row++) {
        const y = 0.12 + row * 0.38;
        box(0, y - 0.05, 0, width, 0.1, 0.53, milk);
        box(0, y - 0.04, 0.264, width, 0.075, 0.02, row % 2 ? navy : orange);
        const asDrink = row === levels - 1 && levels === 4 && side > 0;
        const count = Math.floor(width / (asDrink ? 0.147 : 0.204));
        const step = (width - 0.11) / count;
        const band = Math.floor(random() * packs.length);
        for (let j = 0; j < count; j++) {
          const p = (j - (count - 1) / 2) * step,
            index = Math.floor(j / 3) + band + side;
          if (j % 3 === 0) {
            if (index % 7 === 2 && row > 0) box(p, y - 0.062, 0.28, 0.285, 0.109, 0.013, promo);
            else box(p, y - 0.04, 0.28, 0.11, 0.047, 0.012, milk);
          }
          if (random() < 0.055) continue;
          if (asDrink) {
            bottle(p, y, 0.084, drinks[index % drinks.length]);
          } else {
            const color = packs[index % packs.length];
            const h = [0.265, 0.313, 0.202][index % 3];
            const d = random() * 0.05;
            box(p, y + h / 2, -d, step * 0.92, h, 0.35, color);
            if (index % 2) {
              box(p, y + 0.76 * h, 0.177 - d, step * 0.88, h * 0.21, 0.008, milk);
              box(p, y + 0.25 * h, 0.177 - d, step * 0.63, 0.017, 0.008, yellow);
            } else {
              box(p, y + 0.57 * h, 0.177 - d, step * 0.79, h * 0.41, 0.008, milk);
              box(p, y + 0.59 * h, 0.183 - d, step * 0.52, 0.028, 0.008, navy);
            }
          }
        }
      }
    });
  }

  // Double-sided shelves along the central aisle. Wall units face the same aisle.
  for (const side of [-1, 1]) {
    for (const z of [-1.84, 2.18]) {
      const x = side * 2.05;
      for (const dir of [-1, 1]) stock(x + dir * 0.238, z, dir * turn, 2.84, 4, side + dir + (z > 0 ? 2 : 0) + 2);
      for (const dir of [-1, 1]) {
        box(x, 0.79, z + dir * 1.43, 1.02, 1.52, 0.07, navy);
        box(x, 0.89, z + dir * 1.48, 0.89, 0.96, 0.038, side > 0 ? orange : mint);
        box(x, 0.96, z + dir * 1.505, 0.89, 0.27, 0.009, label('HEMAT', side > 0 ? orange : mint, navy, 3.3));
        box(x, 0.68, z + dir * 1.505, 0.56, 0.08, 0.009, milk);
      }
    }
    for (const z of [-4.6, -1.53, 1.53, 4.6]) stock(side * 6.3, z, -side * turn, 3.06, 6, side + (z > 0 ? 1 : 3));
    box(side * 6.31, 2.46, 0, 0.57, 0.19, 12.4, navy);
    box(side * 6, 2.42, 0, 0.07, 0.07, 12.4, orange);
    box(
      side * 6.42,
      2.8,
      0,
      3.34,
      0.45,
      0.02,
      label(side > 0 ? 'MAKANAN RINGAN' : 'KEBUTUHAN RUMAH', navy, milk, 7.5),
      -side * turn,
    );
  }

  // Chilled drinks behind glass, with a lit canopy and a side stockroom.
  group(0, 0, 6.76, Math.PI, () => {
    box(-0.4, 1.21, 0, 7, 2.42, 0.8, graphite);
    box(-0.4, 2.6, 0, 7.15, 0.47, 0.88, blue);
    box(-0.4, 2.61, 0.45, 3.34, 0.4, 0.01, label('MINUMAN DINGIN', blue, milk, 8));
    for (let i = 0; i < 7; i++) {
      const x = i - 3.4;
      box(x, 1.26, 0.412, 0.94, 2.07, 0.024, 0x9fbccc);
      box(x - 0.46, 1.26, 0.43, 0.035, 2.05, 0.026, sky);
      for (let row = 0; row < 5; row++) {
        const y = 0.28 + row * 0.402;
        box(x, y - 0.033, 0.531, 0.94, 0.06, 0.234, milk);
        for (let j = 0; j < 6; j++)
          bottle(x + (j - 2.5) * 0.135, y, 0.53, drinks[(row + i + (j < 3 ? 1 : 0)) % drinks.length]);
      }
      box(x, 1.27, 0.65, 0.965, 2.13, 0.01, glass);
      box(x - 0.479, 1.27, 0.659, 0.053, 2.13, 0.09, navy);
      box(x + 0.4, 1.19, 0.71, 0.046, 0.52, 0.045, graphite);
    }
    box(4.68, 1.25, -0.32, 1.57, 2.5, 0.15, graphite);
    box(4.68, 1.2, -0.238, 1.42, 2.4, 0.065, 0x94a8b5);
    box(4.68, 1.92, -0.196, 0.9, 0.26, 0.023, label('STAF', navy, milk));
    box(5.2, 1.04, -0.16, 0.2, 0.034, 0.12, graphite);
    box(-5, 1.48, -0.32, 1.27, 1.65, 0.12, wood);
    box(-5, 1.48, -0.25, 1.13, 1.51, 0.045, milk);
    box(-5, 1.95, -0.21, 1.02, 0.33, 0.021, label('BELANJA', orange, milk));
    box(-5, 1.58, -0.21, 1.02, 0.4, 0.021, label('HEMAT', navy, milk));
    for (let i = 0; i < 4; i++) box(-5, 1.24 - i * 0.096, -0.205, 0.78, 0.038, 0.02, steel);
  });
  return finish();
}
