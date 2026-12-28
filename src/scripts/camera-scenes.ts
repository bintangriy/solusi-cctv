import { createWarehouse } from './warehouse';
import { createShop } from './shop';
import { createOffice } from './office';
import { createFactory } from './factory';
import type { Scene } from 'three';

type Position = [x: number, y: number, z: number];
export interface LocationView {
  create: () => Scene;
  ptz: Position;
  tilt: number;
  fixed: Position;
  target: Position;
  fixedFov: number;
}

// Y is height from the floor. PTZ faces -Z at pan zero. Each fixed mount
// is physically separate, high on the right and aimed across the activity.
export const locations = {
  gudang: {
    create: createWarehouse, ptz: [0, 5, 0], tilt: -22,
    fixed: [3.25, 7.15, 2.92], target: [.15, 1.65, -5.45], fixedFov: 90,
  },
  toko: {
    create: createShop, ptz: [0, 3.45, 0], tilt: -24,
    fixed: [5.72, 4.06, 5.9], target: [-.4, .33, -.97], fixedFov: 82,
  },
  kantor: {
    create: createOffice, ptz: [0, 3.35, 1.35], tilt: -21,
    fixed: [6.4, 3.72, 5.2], target: [-1.4, .55, -2.8], fixedFov: 86,
  },
  pabrik: {
    create: createFactory, ptz: [0, 5.4, 0], tilt: -24,
    fixed: [6.7, 7.28, -.4], target: [0, 1.42, -7.6], fixedFov: 88,
  },
} satisfies Record<string, LocationView>;

export type LocationName = keyof typeof locations;

// Matches half the vertical tangent when the monitor is in portrait mode.
export const portraitLens = 1.15;
