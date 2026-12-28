import * as T from 'three';
import { createKit } from './scene-kit';

export function createFactory(): T.Scene {
  const { scene, box, rod, shadow, label, group, finish } = createKit();
  const quarter = Math.PI / 2;
  const steel = 0x667d8c, dark = 0x233344, navy = 0x14476d, silver = 0xc3d1da;
  const white = 0xe8eef1, teal = 0x087b83, aqua = 0x13a6a8, yellow = 0xffbe0d, orange = 0xff710a;
  const glass = new T.MeshBasicMaterial({ color: 0xe0f6ff });
  const light = new T.MeshBasicMaterial({ color: 0xfffdf3 });
  const green = new T.MeshBasicMaterial({ color: 0x5ef69b });
  const sides = [-1, 1];

  // Floor plan in metres. Leave the transverse walkway and the right corner clear.
  const slab = document.createElement('canvas');
  slab.width = slab.height = 1536;
  const ctx = slab.getContext('2d')!;
  ctx.translate(768, 768);
  ctx.scale(48, 48);
  ctx.fillStyle = '#a0aeb6';
  ctx.fillRect(-16, -16, 32, 32);
  ctx.fillStyle = '#69838b';
  ctx.fillRect(-5, -13, 10, 10);
  ctx.fillRect(-5, 3, 10, 10);
  ctx.fillStyle = '#427a77';
  for (const x of [-7.4, 5.35]) ctx.fillRect(x, -16, 2.05, 32);
  ctx.fillStyle = '#f6cf4d';
  for (const x of [-7.5, -5.35, 5.25, 7.4]) ctx.fillRect(x, -16, .1, 32);
  for (const z of [-2.98, 2.86]) ctx.fillRect(-5, z, 10, .12);
  for (let i = -4; i <= 4; i++) {
    ctx.fillStyle = '#46556842';
    ctx.fillRect(-16, i * 4, 32, .025);
    ctx.fillRect(i * 4, -16, .025, 32);
  }
  ctx.fillStyle = '#f4f0e1';
  for (const x of [-6.38, 6.38]) {
    for (let z = -1.5; z < 2; z += .6) ctx.fillRect(x - .9, z, 1.8, .28);
    for (const z of [-11, -5, 5, 11]) {
      ctx.fillRect(x - .1, z - .2, .2, .9);
      ctx.beginPath();
      ctx.moveTo(x, z - .74);
      ctx.lineTo(x + .44, z - .17);
      ctx.lineTo(x - .44, z - .17);
      ctx.fill();
    }
  }
  for (const x of [-12, -5, 5, 12]) {
    for (const z of [-10, 0, 10]) {
      const lightPool = ctx.createRadialGradient(x, z, 0, x, z, 7.9);
      lightPool.addColorStop(0, '#fffffa45');
      lightPool.addColorStop(1, '#e0eaf500');
      ctx.fillStyle = lightPool;
      ctx.fillRect(x - 8, z - 8, 16, 16);
    }
  }
  // Subtle, repeatable stipple keeps the concrete from appearing flat on zoom.
  const pixels = ctx.getImageData(0, 0, slab.width, slab.height);
  let seed = 19;
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const grain = (seed >>> 28) - 7;
    for (let j = 0; j < 3; j++) pixels.data[i + j] += grain;
  }
  ctx.putImageData(pixels, 0, 0);
  const map = new T.CanvasTexture(slab);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const floor = new T.Mesh(new T.PlaneGeometry(32, 32), new T.MeshLambertMaterial({ map }));
  floor.rotation.x = -quarter;
  scene.add(floor);

  // Panelled exterior walls, high windows, cable trays and overhead bracing.
  const exit = label('KELUAR', 0x007756);
  const zone = [label('01   PERAKITAN', navy, 0xffffff, 6), label('02   PENGEMASAN', navy, 0xffffff, 6)];
  for (let i = 0; i < 4; i++) group(0, 0, 0, i * quarter, () => {
    box(0, 4.5, -16.1, 32, 9, .2, 0xbac8ce);
    box(0, 1.05, -15.94, 32, 2.1, .13, navy);
    box(0, 2.18, -15.93, 32, .14, .14, yellow);
    for (let x = -15; x < 16; x++) box(x, 4.6, -15.98, .025, 4.7, .05, 0x8597a0);
    for (let x = -12; x <= 12; x += 6) {
      box(x, 6.32, -15.89, 5.65, 1.68, .15, steel);
      box(x, 6.32, -15.78, 5.48, 1.52, .09, glass);
      box(x, 6.52, -15.71, 5.46, .044, .05, steel);
      for (let n = -2; n <= 2; n++) box(x + n * .92, 6.32, -15.73, .052, 1.58, .075, steel);
    }
    for (let x = -15; x <= 15; x += 6) {
      box(x, 4.5, -15.8, .28, 9, .36, steel);
      box(x, .78, -15.76, .35, 1.56, .44, yellow);
    }
    for (const h of [4.65, 5]) rod(0, h, -15.55, .105, 31.9, h < 5 ? 0xa73f31 : silver, 0, 0, quarter);
    if (i % 2 === 0) {
      box(0, 2, -15.66, 4.6, 4, .55, dark);
      box(0, 1.91, -15.34, 4.3, 3.82, .14, 0x9eabb5);
      for (let j = 1; j <= 15; j++) box(0, .25 * j, -15.26, 4.25, .018, .04, steel);
      box(0, 4.54, -15.16, 5.8, .97, .12, zone[i / 2]);
      for (const s of sides) box(s * 2.95, 4.54, -15.16, .1, .97, .12, yellow);
    } else {
      box(0, 1.58, -15.82, 3.2, 3.16, .56, dark);
      for (const s of sides) {
        box(s * .71, 1.49, -15.51, 1.39, 2.98, .12, teal);
        box(s * .71, 2.04, -15.42, .88, .67, .05, glass);
        box(s * .71, 1.32, -15.4, 1.11, .08, .1, silver);
      }
      box(0, 3.55, -15.46, 1.84, .61, .15, exit);
      for (const x of [-2, 2]) {
        rod(x, .51, -15.48, .109, 1.02, yellow);
        for (const y of [.53, .79]) rod(x, y, -15.48, .11, .13, dark);
      }
      if (i === 1) {
        box(4.49, 2.56, -15.82, 1.59, .55, .13, label('APAR', 0xbd3a23));
        for (const x of [4.17, 4.81]) {
          box(x, .87, -15.72, .56, 1.37, .48, 0xb73721);
          rod(x, .85, -15.43, .193, 1.12, 0xe33d22);
          rod(x, 1.47, -15.43, .19, .14, 0xe33d22, 0, 0, 0, .09);
          rod(x, .95, -15.43, .2, .4, white);
          box(x, 1.65, -15.43, .23, .22, .13, dark);
        }
      } else {
        box(-4.61, 1.4, -15.62, 1.29, 2.66, .64, silver);
        for (const x of [-4.91, -4.31]) {
          box(x, 1.41, -15.28, .56, 2.51, .065, white);
          box(x, 1.42, -15.226, .3, .11, .06, dark);
          for (let j = 0; j < 5; j++) box(x, .44 + j * .09, -15.228, .3, .03, .06, steel);
        }
        box(-4.61, 3.16, -15.82, 1.9, .55, .13, label('PANEL', yellow, dark));
      }
    }
  });
  box(0, 9.1, 0, 32, .2, 32, 0x9caeb6);
  for (const z of [-12, -6, 0, 6, 12]) {
    for (const h of [7.9, 8.84]) box(0, h, z, 32, .16, .21, dark);
    for (let i = -16; i < 16; i++) box(i + .5, 8.38, z, 1.37, .09, .12, steel, 0, 0, i % 2 ? .75 : -.75);
    for (let x = -12; x <= 12; x += 6) {
      box(x, 7.68, z, 2.7, .18, .6, steel);
      box(x, 7.55, z, 2.54, .12, .49, light);
    }
  }

  // Signal tower, local controls and accessible service bays along the outer aisles.
  function beacon(x: number, y: number, z: number) {
    rod(x, y + .23, z, .04, .46, dark);
    [0xc74a36, yellow, green].forEach((col, i) => rod(x, y + .51 + i * .13, z, .084, .12, col));
    rod(x, y + .85, z, .084, .06, dark);
  }
  function panel(x: number, y: number, z: number) {
    box(x, y, z, .59, .88, .2, 0xa3b5c0);
    box(x, y + .13, z + .104, .48, .36, .028, dark);
    box(x, y + .13, z + .128, .4, .29, .018, 0x1b6796);
    for (let i = 0; i < 3; i++) {
      box(x - .058 + .023 * i, y + .21 - i * .08, z + .145, .21 + .046 * i, .024, .01, light);
      rod(x + (i - 1) * .16, y - .22, z + .13, .057, .1, [green, dark, 0xe24020][i], 0, quarter);
    }
  }
  const machineId = label('CNC', navy, 0xffffff, 2);
  for (const s of sides) {
    for (const z of [-11.7, -6.7, 6.7, 11.7]) {
      if (s === 1 && z > 10) continue;
      group(10.7 * s, 0, z, -s * quarter, () => {
        shadow(0, 0, 0, 6.3, 5.4, .72);
        box(0, .29, 0, 3.88, .58, 3.19, dark);
        box(0, 1.94, 0, 4.15, 3, 3.47, white);
        box(0, 3.4, 0, 4.21, .38, 3.53, teal);
        box(0, 1.57, 1.76, 4.04, 2.09, .1, steel);
        for (const dx of [-1, 1]) {
          box(dx * .73 - .33, 1.86, 1.84, 1.4, 2.55, .14, teal);
          box(dx * .73 - .33, 2.02, 1.93, 1.1, 1.46, .09, dark);
          box(dx * .73 - .33, 2.02, 1.99, .94, 1.3, .05, 0x234e68);
          box(dx * .106 - .33, 1.5, 2, .062, .61, .25, silver);
          for (let i = 0; i < 6; i++) box(2.09 * dx, 1 + .11 * i, .67, .042, .05, 1.16, steel);
        }
        beacon(1.62, 3.59, 1.32);
        panel(1.6, 1.74, 1.9);
        box(1.59, 2.85, 1.8, .83, .4, .16, machineId);
      });
    }
  }

  // Main line. Hinges run along Z so both the joints and the moving links read in profile.
  function robot(x: number, z: number, reach: number, lift: number) {
    group(x, 0, z, 0, () => {
      const side = Math.sign(x);
      const elbow = side * (.44 + lift * .5);
      const wrist = -side * reach;

      function link(x0: number, y0: number, x1: number, y1: number, width: number) {
        const len = Math.hypot(x1 - x0, y1 - y0);
        const a = Math.atan2(y1 - y0, x1 - x0);
        group((x0 + x1) / 2, (y0 + y1) / 2, 0, 0, () => {
          box(0, 0, 0, len, width, .47, orange);
          box(0, .018, .244, len * .63, width * .38, .04, 0xff9419);
          box(0, .018, -.244, len * .63, width * .38, .04, 0xd95609);
          const off = -side * (width * .5 + .045);
          rod(0, off, -.1, .046, len * .95, dark, 0, 0, quarter);
          for (const end of sides) box(end * len * .3, off * .91, -.1, .072, .19, .145, silver);
          box(.11, -.015, .27, .21, .1, .03, white);
        }, 0, a);
      }
      function joint(jx: number, jy: number, r: number) {
        rod(jx, jy, 0, r, .56, orange, 0, quarter);
        for (const s of sides) {
          rod(jx, jy, s * .306, r * .75, .064, dark, 0, quarter);
          rod(jx, jy, s * .35, r * .54, .04, steel, 0, quarter);
          rod(jx, jy, s * .38, r * .27, .05, silver, 0, quarter);
        }
      }
      shadow(0, 0, 0, 2.74, 2.43, .86);
      box(0, .13, 0, 1.55, .26, 1.45, dark);
      for (const dx of [-.61, .61]) for (const dz of [-.56, .56]) rod(dx, .28, dz, .067, .08, silver);
      rod(0, .47, 0, .67, .43, orange, 0, 0, 0, .57);
      rod(0, .73, 0, .57, .15, dark);
      rod(0, .912, 0, .55, .22, orange);
      link(0, 1.04, elbow, 3.29 + lift, .65);
      link(elbow, 3.29 + lift, wrist, 2.26 + lift, .46);
      joint(0, 1.04, .45);
      joint(elbow, 3.29 + lift, .43);
      joint(wrist, 2.26 + lift, .31);
      rod(wrist, 1.94 + lift, 0, .185, .46, dark);
      rod(wrist, 1.83 + lift, 0, .23, .15, silver);
      box(wrist, 1.68 + lift, 0, .75, .12, .26, dark);
      for (const s of sides) box(wrist + s * .32, 1.52 + lift, 0, .09, .28, .24, steel);
    });
  }

  const safety = label('HATI-HATI', yellow, 0x182530, 3.6);
  for (const s of sides) {
    for (const start of [-12.8, 3.15]) {
      for (const y of [.54, 1.07]) box(s * 4.8, y, start + 4.8, .08, .085, 9.6, yellow);
      for (let i = 0; i <= 5; i++) {
        const z = start + i * 1.92;
        box(s * 4.8, .58, z, .11, 1.16, .11, yellow);
        box(s * 4.8, .12, z, .18, .24, .18, dark);
      }
    }
    box(3.08 * s, 1.05, -3.48, 3.21, .086, .09, yellow);
    box(3.08 * s, .56, -3.48, 3.21, .08, .08, yellow);
    for (const x of [1.5, 3.08, 4.66]) box(x * s, .54, -3.48, .1, 1.08, .1, yellow);
    box(3.08 * s, .82, -3.42, .96, .28, .035, safety);
  }
  function conveyor(start: number) {
    shadow(0, 0, start + 5, 3.8, 13.3, .76);
    box(0, .86, start + 5, 1.62, .28, 10.15, dark);
    box(0, 1.02, start + 5, 1.45, .06, 10.15, 0x485662);
    for (let i = 0; i < 50; i++) box(0, 1.054, start + i * .2, 1.42, .009, .016, steel);
    for (const s of sides) {
      box(s * .81, .96, start + 5, .13, .23, 10.25, silver);
      box(s * .878, .88, start + 5, .023, .075, 10.25, teal);
      for (let i = 0; i <= 5; i++) {
        box(s * .72, .41, start + i * 2, .117, .82, .115, steel);
        box(s * .72, .05, start + i * 2, .24, .1, .27, dark);
      }
    }
  }
  conveyor(-13);
  robot(-2.79, -5.92, 2.64, .09);
  robot(2.87, -7.46, 2.71, .34);
  robot(-2.79, -9.24, 2.59, .025);
  robot(2.87, -10.95, 2.84, .49);
  for (const z of [-4.01, -5.92, -7.46, -9.24, -10.95, -12.48]) {
    shadow(0, 1.055, z, 1.52, 1.62);
    box(0, 1.12, z, .77, .13, .79, silver);
    rod(0, 1.29, z, .254, .24, aqua);
    rod(0, 1.44, z, .21, .07, dark);
    rod(0, 1.51, z, .132, .1, silver);
    for (const s of sides) for (const j of sides) rod(s * .291, 1.19, z + j * .291, .037, .063, dark);
  }

  // Sealing gantry with boxed orders, a pair of inspection benches and control cabinets.
  conveyor(3);
  box(0, 2.88, 8, 3.6, .58, 2, teal);
  box(0, 2.88, 7, 1.86, .41, .052, label('PENYEGEL', navy, white, 4));
  box(0, 2.48, 8, 1.1, .31, 1.31, silver);
  for (const z of [3.76, 5.32, 6.94, 9.44, 11.27, 12.49]) {
    box(0, 1.44, z, .97, .77, .94, 0xca995f);
    box(0, 1.835, z, .151, .02, .94, 0xf1c78f);
    box(0, 1.62, z - .475, .151, .42, .01, 0xefd0a2);
    box(.232, 1.48, z - .483, .26, .23, .015, white);
    for (let i = 0; i < 9; i++) box(.14 + .023 * i, 1.52, z - .494, i % 2 ? .01 : .016, .09, .006, dark);
  }
  for (const s of sides) {
    box(s * 1.51, 1.32, 8, .58, 2.64, 1.66, teal);
    box(s * 1.54, 1.49, 7.14, .44, 2.11, .12, silver);
    group(s * 1.55, 1.57, 6.95, Math.PI, () => panel(0, 0, 0));
    beacon(s * 1.5, 3.18, 8);
    group(s * 3.38, 0, 5.35, 0, () => {
      shadow(0, 0, 0, 2.47, 3.92);
      for (const x of [-.51, .51]) for (const z of [-1.36, 1.36]) box(x, .5, z, .09, 1, .09, dark);
      box(0, .98, 0, 1.38, .12, 3.1, 0xb89b72);
      box(0, 1.15, .42, .94, .13, .49, dark);
      box(0, 1.52, .42, .09, .75, .09, steel);
      box(0, 1.92, .42, 1.16, .78, .12, dark);
      box(0, 1.92, .35, 1.04, .66, .04, 0x1f7891);
      for (let j = 0; j < 6; j++) box(-.37 + j * .15, 1.84 + .033 * j, .317, .085, .14 + .06 * j, .022, light);
      box(0, 1.07, -.26, .58, .057, .24, dark);
    });
    for (const z of [9.91, 11.62]) {
      shadow(s * 3.04, 0, z, 2.84, 2.65);
      box(s * 3.04, .13, z, 1.76, .26, 1.6, 0xb98556);
      for (const x of [-.37, .37]) for (const dz of [-.35, .35]) {
        for (const h of [.52, 1.13, 1.74]) {
          box(s * 3.04 + x, h, z + dz, .7, .55, .64, 0xc4915d);
          box(s * 3.04 + x, h + .28, z + dz, .09, .015, .64, 0xe1b277);
        }
      }
    }
  }
  return finish();
}
