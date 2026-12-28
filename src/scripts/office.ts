import * as T from 'three';
import { createKit } from './scene-kit';

// A 16 × 16 m modern open-plan office. Entrance and reception face -Z.
export function createOffice(): T.Scene {
  const { scene, box, rod, ball, shadow, label, group, finish } = createKit();
  const navy = 0x164468,
    teal = 0x197f87,
    aqua = 0x3ba6ad,
    orange = 0xf07d2b,
    amber = 0xffc64b;
  const slate = 0x263542,
    charcoal = 0x384958,
    steel = 0xa7b7c4,
    cream = 0xf4f1ea,
    white = 0xffffff;
  const wood = 0xc5925d,
    oak = 0xd9b382,
    leaf = 0x4b874f,
    leafLt = 0x6ba65c;
  const ceilingLight = new T.MeshBasicMaterial({ color: 0xfffef7 });
  const screenGlow = new T.MeshBasicMaterial({ color: 0x2278a8 });
  const screenAlt = new T.MeshBasicMaterial({ color: 0x1d8a84 });
  const glass = new T.MeshBasicMaterial({ color: 0x8fd7f7, transparent: true, opacity: 0.22, depthWrite: false });
  const frosted = new T.MeshBasicMaterial({ color: 0xe6f3fa, transparent: true, opacity: 0.48, depthWrite: false });
  const ledGreen = new T.MeshBasicMaterial({ color: 0x4df596 });
  const ledCyan = new T.MeshBasicMaterial({ color: 0x5be3ff });
  const quarter = Math.PI / 2;

  let seed = 412;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Floor map: warm light-wood lobby & walkways with woven blue-slate carpet zones.
  const floor = document.createElement('canvas');
  floor.width = floor.height = 1536;
  const ctx = floor.getContext('2d')!;
  ctx.fillStyle = '#d7cbb9';
  ctx.fillRect(0, 0, 1536, 1536);

  // Subtle wood planks across the full floor base.
  for (let row = 0; row < 48; row++) {
    const y = row * 32;
    const offset = (row % 2) * 96;
    for (let col = -1; col < 9; col++) {
      ctx.fillStyle = ['#dfd3c1', '#d9cbb7', '#e3d8c7', '#d5c6b0'][Math.floor(rand() * 4)];
      ctx.fillRect(col * 192 + offset, y, 190, 30);
    }
  }

  ctx.save();
  ctx.translate(768, 768);
  ctx.scale(96, 96);

  // Carpet tile helper in metres.
  function carpet(x0: number, z0: number, w: number, d: number, palette: string[]) {
    ctx.fillStyle = '#334857';
    ctx.fillRect(x0 - 0.04, z0 - 0.04, w + 0.08, d + 0.08);
    const step = 0.5;
    for (let x = x0; x < x0 + w - 0.01; x += step) {
      for (let z = z0; z < z0 + d - 0.01; z += step) {
        ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
        ctx.fillRect(x, z, step - 0.015, step - 0.015);
      }
    }
  }

  // Workstation carpet islands (left & right), meeting room carpet, and lounge rug.
  carpet(-4.9, -2.55, 3.5, 5.0, ['#496378', '#445e72', '#506a7f', '#41596d']);
  carpet(1.4, -2.55, 3.5, 5.0, ['#496378', '#445e72', '#506a7f', '#41596d']);
  carpet(-7.8, -3.5, 2.5, 7.0, ['#3d5c66', '#43646f', '#395660', '#486a75']);
  carpet(1.6, -6.6, 3.5, 2.5, ['#c5cfd5', '#bcc7ce', '#cbd4da']);

  // Soft overhead daylight pools.
  for (const x of [-4.5, 0, 4.5]) {
    for (const z of [-4.5, 0, 4.5]) {
      const pool = ctx.createRadialGradient(x, z, 0, x, z, 4.2);
      pool.addColorStop(0, '#fffef858');
      pool.addColorStop(1, '#ffffff00');
      ctx.fillStyle = pool;
      ctx.fillRect(x - 4.2, z - 4.2, 8.4, 8.4);
    }
  }

  // Baked wall and large furniture ambient occlusion.
  function occlude(x: number, z: number, w: number, d: number, blur = 36) {
    ctx.fillStyle = '#18283862';
    ctx.shadowColor = '#14233388';
    ctx.shadowBlur = blur;
    ctx.fillRect(x - w / 2, z - d / 2, w, d);
  }
  occlude(-2.7, -5.2, 2.8, 0.9, 32);
  occlude(-3.15, -0.5, 2.6, 3.4, 38);
  occlude(3.15, -0.5, 2.6, 3.4, 38);
  occlude(-6.6, 0, 1.3, 4.0, 32);
  ctx.shadowBlur = 0;
  ctx.restore();

  const floorTex = new T.CanvasTexture(floor);
  floorTex.colorSpace = T.SRGBColorSpace;
  floorTex.anisotropy = 4;
  const floorMesh = new T.Mesh(new T.PlaneGeometry(16, 16), new T.MeshLambertMaterial({ map: floorTex }));
  floorMesh.rotation.x = -quarter;
  scene.add(floorMesh);

  // Ceiling with acoustic grid, recessed LED panels, and warm wood central baffle slats.
  box(0, 4.28, 0, 16.4, 0.16, 16.4, cream);
  for (let i = -6; i <= 6; i += 2) {
    box(i, 4.18, 0, 0.04, 0.04, 16, steel);
    box(0, 4.18, i, 16, 0.04, 0.04, steel);
  }
  for (const x of [-4.6, 0, 4.6]) {
    for (const z of [-4.8, -1.6, 1.6, 4.8]) {
      box(x, 4.13, z, 1.5, 0.1, 0.62, steel);
      box(x, 4.07, z, 1.4, 0.04, 0.52, ceilingLight);
    }
  }
  for (let z = -6.4; z <= 6.4; z += 0.52) {
    box(0, 4.12, z, 2.1, 0.12, 0.07, oak);
  }

  // Exterior hallway & stylized city skyline visible through front entrance & right windows.
  box(0, -0.08, -12, 34, 0.16, 8, 0xc3ccd1);
  box(13, -0.08, 0, 10, 0.16, 24, 0x9cb4c2);
  // Stylized distant city towers outside right panoramic window (+X) & front (-Z).
  const buildings: [number, number, number, number, number, number][] = [
    [14.5, -5, 3.2, 10, 3.4, 0xa8c3d6],
    [15.2, 0.5, 3.4, 13, 4.0, 0x95b6ce],
    [14.6, 6.2, 3.0, 9.5, 3.6, 0xb2cbd9],
    [-6, -16, 4.2, 11, 3.5, 0xa6c1d3],
    [0, -17, 4.8, 14, 3.8, 0x95b5cc],
    [6.5, -16, 4.0, 10.5, 3.4, 0xb0cad9],
  ];
  for (const [bx, bz, bw, bh, bd, col] of buildings) {
    box(bx, bh / 2 - 1, bz, bw, bh, bd, col);
    for (let wy = 0.8; wy < bh - 1.5; wy += 1.2) {
      box(bx - bw / 2 - 0.04, wy, bz, 0.06, 0.45, bd * 0.72, 0xd8eef9);
      box(bx, wy, bz + bd / 2 + 0.04, bw * 0.72, 0.45, 0.06, 0xd8eef9);
    }
  }

  // Perimeter walls:
  // Front wall (-Z, z = -8): full-height glass lobby facade with centered double entrance doors.
  box(0, 3.72, -8, 16.2, 1.0, 0.2, navy);
  box(0, 3.2, -7.92, 16.2, 0.1, 0.12, orange);
  for (const x of [-8, -5.6, -3.4, -1.3, 1.3, 3.4, 5.6, 8]) {
    box(x, 1.65, -7.95, 0.14, 3.3, 0.18, slate);
  }
  box(-4.65, 1.65, -7.96, 6.6, 3.1, 0.04, glass);
  box(4.65, 1.65, -7.96, 6.6, 3.1, 0.04, glass);
  // Entrance double glass doors + header sign.
  box(0, 2.75, -7.9, 2.66, 0.56, 0.18, navy);
  box(0, 2.75, -7.79, 2.35, 0.42, 0.04, label('PINTU UTAMA', navy, white, 5));
  for (const s of [-1, 1]) {
    box(s * 0.62, 1.25, -7.92, 1.18, 2.46, 0.06, glass);
    box(s * 0.14, 1.12, -7.85, 0.05, 0.62, 0.08, steel);
    box(s * 0.62, 1.22, -7.88, 1.16, 0.22, 0.02, frosted);
  }
  box(0, 0.02, -7.25, 2.5, 0.025, 1.05, slate); // Entrance floor mat

  // Left wall (-X, x = -8) & Back wall (+Z, z = 8): clean architectural plaster with navy header & wood wainscot.
  box(-8.08, 2.1, 0, 0.18, 4.25, 16.2, cream);
  box(-7.96, 3.72, 0, 0.1, 0.96, 16.2, navy);
  box(-7.94, 3.2, 0, 0.1, 0.09, 16.2, teal);

  box(0, 2.1, 8.08, 16.2, 4.25, 0.18, cream);
  box(0, 3.72, 7.96, 16.2, 0.96, 0.1, navy);
  box(0, 3.2, 7.94, 16.2, 0.09, 0.1, teal);

  // Right wall (+X, x = 8): panoramic daylight windows above a low sill.
  box(8.08, 0.45, 0, 0.2, 0.9, 16.2, cream);
  box(8.02, 0.92, 0, 0.28, 0.08, 16.2, oak);
  box(8.08, 3.72, 0, 0.2, 0.96, 16.2, navy);
  for (let z = -8; z <= 8; z += 2.66) {
    box(8.0, 2.1, z, 0.14, 2.7, 0.14, slate);
  }
  box(8.02, 2.1, 0, 0.04, 2.35, 15.8, glass);

  // Helper: potted office plant.
  function plant(x: number, z: number, height = 1.25, potColor = cream) {
    shadow(x, 0, z, 0.8, 0.8, 0.4);
    rod(x, 0.24, z, 0.21, 0.48, potColor, 0, 0, 0, 0.25);
    rod(x, 0.46, z, 0.22, 0.05, 0x5c4635);
    rod(x, 0.46 + height * 0.28, z, 0.045, height * 0.56, 0x7a563a);
    const top = 0.46 + height * 0.58;
    ball(x, top, z, 0.56, 0.54, 0.56, leaf);
    ball(x + 0.16, top + 0.12, z - 0.12, 0.38, 0.36, 0.38, leafLt);
    ball(x - 0.15, top - 0.06, z + 0.14, 0.36, 0.34, 0.36, 0x3f7545);
  }

  // Helper: rolling ergonomic office chair facing +Z in local coordinates.
  function chair(x: number, z: number, ry: number, fabric = teal) {
    group(x, 0, z, ry, () => {
      shadow(0, 0, 0, 0.72, 0.72, 0.35);
      rod(0, 0.24, 0, 0.036, 0.4, slate);
      for (let i = 0; i < 5; i++) {
        const a = (i * 2 * Math.PI) / 5;
        box(Math.sin(a) * 0.16, 0.07, Math.cos(a) * 0.16, 0.045, 0.04, 0.3, slate, a);
        rod(Math.sin(a) * 0.28, 0.03, Math.cos(a) * 0.28, 0.03, 0.04, 0x1a232b);
      }
      box(0, 0.46, 0, 0.48, 0.08, 0.46, fabric);
      box(0, 0.74, -0.21, 0.44, 0.5, 0.07, fabric, 0, -0.08);
      for (const s of [-1, 1]) {
        box(s * 0.25, 0.56, -0.04, 0.045, 0.18, 0.05, slate);
        box(s * 0.25, 0.65, 0.02, 0.06, 0.04, 0.28, slate);
      }
    });
  }

  // Helper: desktop monitor + keyboard + mug on desk surface y.
  function workstationRig(x: number, y: number, z: number, ry: number, alt = false) {
    group(x, y, z, ry, () => {
      box(0, 0.02, -0.14, 0.24, 0.025, 0.18, slate);
      box(0, 0.15, -0.17, 0.055, 0.24, 0.045, slate);
      box(0, 0.31, -0.14, 0.64, 0.38, 0.04, slate);
      box(0, 0.31, -0.115, 0.58, 0.32, 0.015, alt ? screenAlt : screenGlow);
      // UI bars on monitor screen for zoom detail.
      box(-0.16, 0.37, -0.104, 0.18, 0.04, 0.008, white);
      box(0.1, 0.33, -0.104, 0.24, 0.12, 0.008, 0x9ce2f8);
      box(-0.08, 0.23, -0.104, 0.32, 0.05, 0.008, amber);
      // Keyboard & mouse.
      box(-0.04, 0.015, 0.14, 0.38, 0.02, 0.13, charcoal);
      box(0.24, 0.015, 0.15, 0.06, 0.025, 0.1, charcoal);
      // Coffee mug or notebook.
      if (alt) {
        box(-0.34, 0.015, 0.12, 0.16, 0.022, 0.21, orange);
      } else {
        rod(0.35, 0.05, 0.06, 0.042, 0.09, orange);
      }
    });
  }

  // --- 1. FRONT LOBBY: RESEPSIONIS DESK (front-left) & WAITING LOUNGE (front-right) ---
  group(-2.9, 0, -5.2, 0, () => {
    shadow(0, 0, 0, 3.2, 1.35, 0.45);
    // Main white counter + warm vertical wooden slats on front face.
    box(0, 0.52, 0, 2.7, 1.04, 0.82, white);
    box(0, 1.06, 0, 2.8, 0.07, 0.9, oak);
    box(0, 0.74, -0.15, 2.58, 0.05, 0.55, cream);
    for (let x = -1.2; x <= 1.2; x += 0.16) {
      box(x, 0.5, 0.42, 0.08, 0.96, 0.04, wood);
    }
    box(0, 0.08, 0.43, 2.66, 0.14, 0.05, navy);
    // Suspended sign above reception.
    box(0, 2.72, 0.1, 2.1, 0.52, 0.1, label('RESEPSIONIS', navy, white, 4));
    for (const dx of [-0.75, 0.75]) rod(dx, 3.55, 0.1, 0.02, 1.25, slate);
    workstationRig(-0.45, 0.77, -0.1, Math.PI, false);
    // Visitor tablet & brochure stand.
    box(0.75, 1.15, 0.15, 0.24, 0.16, 0.05, slate, 0, -0.4);
    box(0.75, 1.16, 0.18, 0.2, 0.12, 0.02, screenAlt, 0, -0.4);
    chair(-0.45, -0.78, 0, navy);
  });

  // Waiting lounge on front-right (x = 3.2, z = -5.4).
  group(3.35, 0, -5.5, 0, () => {
    // Modern teal 3-seat sofa facing +Z (towards the office) / angled nicely.
    group(0, 0, -0.55, 0, () => {
      shadow(0, 0, 0, 2.5, 1.15, 0.42);
      box(0, 0.26, 0, 2.25, 0.24, 0.85, teal);
      box(0, 0.56, -0.34, 2.25, 0.52, 0.18, teal);
      for (const s of [-1, 1]) {
        box(s * 1.05, 0.46, 0, 0.16, 0.36, 0.85, teal);
        for (const dz of [-0.32, 0.32]) rod(s * 0.96, 0.08, dz, 0.035, 0.16, oak);
      }
      // Accent throw pillows.
      box(-0.72, 0.52, -0.18, 0.34, 0.3, 0.12, orange, 0.12, -0.15);
      box(0.72, 0.52, -0.18, 0.34, 0.3, 0.12, amber, -0.14, -0.15);
    });
    // Low oak coffee table in front of sofa.
    shadow(0, 0, 0.55, 1.5, 0.9, 0.32);
    box(0, 0.38, 0.55, 1.26, 0.07, 0.66, oak);
    for (const dx of [-0.54, 0.54]) for (const dz of [0.28, 0.82]) rod(dx, 0.18, dz, 0.03, 0.36, slate);
    box(-0.22, 0.43, 0.52, 0.28, 0.025, 0.2, white, 0.18);
    box(0.24, 0.43, 0.58, 0.24, 0.025, 0.18, navy, -0.2);
  });

  plant(-5.2, -6.7, 1.45, white);
  plant(5.7, -6.7, 1.45, white);
  plant(6.7, -3.2, 1.2, cream);

  // --- 2. TWO OPEN-PLAN WORKSTATION ISLANDS (Left x=-3.15, Right x=+3.15) ---
  function deskIsland(cx: number, cz: number) {
    group(cx, 0, cz, 0, () => {
      // 4 desks arranged 2x2 facing inward toward a shared central acoustic divider.
      box(0, 0.75, 0, 1.66, 0.07, 3.24, oak);
      // Central acoustic screen along Z + cross divider along X.
      box(0, 0.98, 0, 0.06, 0.42, 3.2, teal);
      box(0, 1.19, 0, 0.07, 0.035, 3.22, navy);
      box(0, 0.96, 0, 1.64, 0.38, 0.05, steel);
      // Steel frame legs & under-desk rolling pedestals.
      for (const z of [-1.52, 0, 1.52]) {
        for (const x of [-0.74, 0.74]) box(x, 0.36, z, 0.065, 0.72, 0.065, slate);
        box(0, 0.68, z, 1.52, 0.06, 0.06, slate);
      }
      for (const s of [-1, 1]) {
        for (const dz of [-0.82, 0.82]) {
          // Pedestal drawer unit.
          box(s * 0.46, 0.3, dz + (dz < 0 ? -0.45 : 0.45), 0.44, 0.56, 0.48, white);
          box(s * 0.69, 0.42, dz + (dz < 0 ? -0.45 : 0.45), 0.02, 0.04, 0.18, steel);
          box(s * 0.69, 0.22, dz + (dz < 0 ? -0.45 : 0.45), 0.02, 0.04, 0.18, steel);
          // Computer setup facing outward toward the chair on side s.
          workstationRig(s * 0.42, 0.785, dz, s * quarter, (s > 0) !== (dz > 0));
          // Ergonomic chair.
          chair(s * 1.18, dz, -s * quarter, dz < 0 ? navy : teal);
        }
      }
    });
  }

  deskIsland(-3.15, -0.3);
  deskIsland(3.15, -0.3);

  // --- 3. LEFT WALL (-X): GLASS-WALLED MEETING ROOM ("RUANG RAPAT") ---
  group(-6.6, 0, 0, 0, () => {
    // Glass partition facing the main office at local x = +1.3 (world x = -5.3).
    for (const z of [-3.5, -1.75, 0, 1.75, 3.5]) {
      box(1.3, 1.65, z, 0.1, 3.3, 0.1, slate);
    }
    box(1.3, 3.24, 0, 0.12, 0.14, 7.1, slate);
    box(1.3, 0.06, 0, 0.12, 0.12, 7.1, slate);
    box(1.3, 1.65, 0, 0.03, 3.1, 7.0, glass);
    box(1.3, 1.25, 0, 0.04, 0.52, 7.0, frosted);
    // Partition end walls at z = -3.5 and z = +3.5.
    for (const s of [-1, 1]) {
      box(0, 1.65, s * 3.5, 2.7, 3.3, 0.12, cream);
      box(0, 3.24, s * 3.5, 2.7, 0.14, 0.14, slate);
    }
    // Overhead room sign on the glass facade.
    box(1.38, 2.86, 0, 0.08, 0.42, 2.2, label('RUANG RAPAT', navy, white, 5));

    // Conference table & 6 chairs inside.
    shadow(0, 0, 0, 1.5, 4.3, 0.45);
    box(0, 0.74, 0, 1.18, 0.08, 3.9, wood);
    for (const dz of [-1.3, 1.3]) {
      box(0, 0.36, dz, 0.65, 0.72, 0.14, slate);
      box(0, 0.04, dz, 0.82, 0.06, 0.42, slate);
    }
    for (const dz of [-1.25, 0, 1.25]) {
      chair(-0.78, dz, quarter, orange);
      chair(0.78, dz, -quarter, orange);
    }
    // Wall-mounted presentation TV on back wall (-X) showing analytics chart.
    box(-1.26, 1.95, 0, 0.1, 1.15, 2.1, slate);
    box(-1.2, 1.95, 0, 0.03, 1.0, 1.94, screenGlow);
    for (let i = 0; i < 5; i++) {
      const h = 0.22 + ((i * 37) % 5) * 0.12;
      box(-1.17, 1.56 + h / 2, -0.56 + i * 0.28, 0.02, h, 0.16, i % 2 ? amber : white);
    }
    // Laptop on table.
    box(0.05, 0.79, 0.6, 0.28, 0.02, 0.34, steel);
    box(-0.08, 0.9, 0.6, 0.02, 0.22, 0.34, slate, 0, 0, 0.25);
  });

  // --- 4. RIGHT SIDE (+X): PANTRY / COFFEE CORNER (x = 6.9, z = 1.6) ---
  group(7.1, 0, 1.2, 0, () => {
    shadow(0, 0, 0, 1.1, 2.9, 0.38);
    box(0, 0.45, 0, 0.72, 0.9, 2.6, white);
    box(0, 0.92, 0, 0.78, 0.06, 2.68, oak);
    // Coffee machine & water dispenser.
    box(-0.06, 1.16, -0.65, 0.36, 0.42, 0.36, slate);
    box(-0.25, 1.16, -0.65, 0.03, 0.26, 0.2, steel);
    rod(-0.18, 1.01, -0.65, 0.045, 0.09, orange);
    // Water dispenser next to counter.
    box(0, 0.56, 1.72, 0.44, 1.12, 0.44, white);
    box(-0.22, 0.72, 1.72, 0.04, 0.28, 0.28, slate);
    rod(0, 1.38, 1.72, 0.16, 0.46, 0x8ad6f5);
    // Cups & snacks tray.
    for (const dz of [0.1, 0.28, 0.46]) rod(-0.05, 1.0, dz, 0.045, 0.1, dz > 0.3 ? teal : orange);
    box(0, 2.75, 0, 0.08, 0.36, 1.35, label('PANTRI', teal, white, 3.6));
    for (const dz of [-0.46, 0.46]) rod(0, 3.5, dz, 0.02, 1.2, slate);
  });

  // --- 5. BACK WALL (+Z, z = 7.2): SERVER ROOM, FILING CABINETS, EXIT & APAR ---
  // Left-back: Glass-front Server Rack enclosure ("RUANG SERVER").
  group(-4.4, 0, 6.9, 0, () => {
    box(0, 2.95, -1.06, 2.8, 0.46, 0.1, label('RUANG SERVER', navy, white, 5.5));
    box(-1.65, 1.65, -0.05, 0.12, 3.3, 1.9, cream);
    box(1.65, 1.65, -0.05, 0.12, 3.3, 1.9, cream);
    box(0, 1.65, -0.98, 3.2, 3.3, 0.04, glass);
    for (const x of [-1.6, 0, 1.6]) box(x, 1.65, -0.98, 0.1, 3.3, 0.1, slate);
    // Two dark 42U IT racks with glowing status indicators.
    for (const rx of [-0.68, 0.68]) {
      box(rx, 1.18, 0.1, 0.88, 2.36, 0.92, slate);
      for (let u = 0; u < 10; u++) {
        const y = 0.26 + u * 0.2;
        box(rx, y, -0.37, 0.74, 0.13, 0.03, charcoal);
        box(rx - 0.24, y, -0.39, 0.06, 0.035, 0.015, u % 3 ? ledGreen : ledCyan);
        box(rx - 0.14, y, -0.39, 0.06, 0.035, 0.015, ledGreen);
        box(rx + 0.16, y, -0.39, 0.26, 0.03, 0.015, steel);
      }
    }
  });

  // Center-back: Access-controlled exit door ("KELUAR").
  group(0, 0, 7.82, 0, () => {
    box(0, 1.26, 0.02, 2.1, 2.52, 0.18, slate);
    for (const s of [-1, 1]) {
      box(s * 0.48, 1.24, -0.06, 0.9, 2.36, 0.08, teal);
      box(s * 0.48, 1.65, -0.11, 0.56, 0.62, 0.03, glass);
      box(s * 0.12, 1.08, -0.12, 0.05, 0.34, 0.08, steel);
    }
    box(0, 2.86, -0.06, 1.56, 0.44, 0.12, label('KELUAR', 0x0b7d59, white, 3.5));
    // Keycard reader beside door.
    box(1.26, 1.32, -0.04, 0.14, 0.22, 0.06, slate);
    box(1.26, 1.38, -0.08, 0.06, 0.025, 0.015, ledGreen);
  });

  // Back-right: low storage credenzas & APAR (keep upper-right corner clear for fixed camera!).
  group(3.3, 0, 7.35, 0, () => {
    shadow(0, 0, 0, 3.6, 0.9, 0.35);
    box(0, 0.52, 0, 3.2, 1.04, 0.62, white);
    box(0, 1.06, 0, 3.26, 0.06, 0.66, oak);
    for (const x of [-1.05, 0, 1.05]) {
      box(x, 0.52, -0.32, 0.98, 0.92, 0.03, cream);
      box(x, 0.72, -0.35, 0.22, 0.035, 0.04, slate);
    }
    // Multifunction office printer on the credenza.
    box(-0.75, 1.32, 0, 0.72, 0.48, 0.56, steel);
    box(-0.75, 1.58, 0.04, 0.68, 0.06, 0.5, slate);
    box(-0.75, 1.36, -0.29, 0.54, 0.14, 0.06, white);
    // Colorful binders stacked neatly.
    const binders = [navy, teal, orange, navy, aqua, amber];
    binders.forEach((col, idx) => {
      box(0.55 + idx * 0.11, 1.24, 0.04, 0.085, 0.32, 0.28, col);
    });
  });

  // Wall-mounted APAR on back wall.
  box(5.65, 1.85, 7.9, 0.96, 0.34, 0.08, label('APAR', 0xc23c24, white, 2.8));
  rod(5.65, 0.68, 7.62, 0.14, 0.78, 0xe03d22);
  rod(5.65, 0.76, 7.62, 0.146, 0.26, white);
  box(5.65, 1.18, 7.62, 0.16, 0.16, 0.1, slate);

  plant(-6.9, 6.7, 1.3, cream);

  return finish();
}
