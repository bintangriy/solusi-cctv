export interface LocationView {
  // Horizontal fraction [0..1] of the 360° panorama facing forward at pan zero.
  centre: number;
  // Default vertical tilt (degrees) in PTZ mode.
  tilt: number;
  // Fixed camera angle (pan offset from centre in degrees, downward tilt, wider horizontal FOV).
  fixedPan: number;
  fixedTilt: number;
  fixedFov: number;
}

export const locations = {
  gudang: {
    centre: .56, tilt: -10,
    fixedPan: -102, fixedTilt: -14, fixedFov: 100,
  },
  toko: {
    centre: .35, tilt: -12,
    fixedPan: 155, fixedTilt: -16, fixedFov: 100,
  },
  kantor: {
    centre: .32, tilt: -10,
    fixedPan: 135, fixedTilt: -14, fixedFov: 100,
  },
  pabrik: {
    centre: .22, tilt: -11,
    fixedPan: 175, fixedTilt: -14, fixedFov: 100,
  },
} satisfies Record<string, LocationView>;

export type LocationName = keyof typeof locations;

// Matches half the vertical tangent when the monitor is in portrait mode.
export const portraitLens = 1.15;
