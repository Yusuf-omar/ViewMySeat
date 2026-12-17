export type HallId = 'standard' | 'imax' | 'goldclass' | 'screenx' | 'starium' | 'fourdx';

export type RowSpec = {
  label: string;
  count: number;
  z: number;         // meters from screen (back positive)
  elevation: number; // meters above floor (stadium rise)
  tier: 'standard' | 'premium' | 'recliner';
};

export type Archetype = {
  id: HallId;
  hall: { width: number; depth: number; height: number };
  screen: { width: number; height: number; y: number; curvature: number };
  seatPitch: number;
  rows: RowSpec[];
  accent: string;
};

const rows = (count: number, cols: number, startZ: number, pitch: number, rise: number, tier: RowSpec['tier'] = 'standard'): RowSpec[] =>
  Array.from({ length: count }).map((_, i) => ({
    label: String.fromCharCode(65 + i),
    count: cols,
    z: startZ + i * pitch,
    elevation: Math.max(0, (i - 1) * rise),
    tier,
  }));

export const ARCHETYPES: Record<HallId, Archetype> = {
  // 8 rows (A–H) matches typical Paribu Cineverse standard halls (e.g. Marmara Park).
  standard: {
    id: 'standard',
    hall: { width: 16, depth: 22, height: 7 },
    screen: { width: 12, height: 5.2, y: 2.2, curvature: 0 },
    seatPitch: 0.9,
    rows: rows(8, 14, 6, 1.1, 0.18),
    accent: '#e8c267',
  },
  imax: {
    id: 'imax',
    hall: { width: 28, depth: 30, height: 14 },
    screen: { width: 22, height: 12, y: 3, curvature: 0.18 },
    seatPitch: 1.0,
    rows: rows(14, 20, 7, 1.15, 0.28),
    accent: '#5ec7ff',
  },
  goldclass: {
    id: 'goldclass',
    hall: { width: 12, depth: 16, height: 6 },
    screen: { width: 9, height: 4.1, y: 1.8, curvature: 0 },
    seatPitch: 1.2,
    rows: rows(5, 8, 7.5, 1.6, 0.35, 'recliner').map((r, i) => ({ ...r, elevation: i * 0.35 })),
    accent: '#d6a24a',
  },
  // ScreenX adds image onto the side walls — approximated as a wide, slightly curved front screen.
  screenx: {
    id: 'screenx',
    hall: { width: 22, depth: 24, height: 9 },
    screen: { width: 20, height: 7, y: 2.4, curvature: 0.05 },
    seatPitch: 0.95,
    rows: rows(10, 16, 7, 1.1, 0.22),
    accent: '#c285ff',
  },
  starium: {
    id: 'starium',
    hall: { width: 24, depth: 28, height: 11 },
    screen: { width: 20, height: 9, y: 2.6, curvature: 0 },
    seatPitch: 1.0,
    rows: rows(12, 18, 7, 1.15, 0.25),
    accent: '#ff9f6e',
  },
  // 4DX motion seats sit on flat platforms (no stadium rise).
  fourdx: {
    id: 'fourdx',
    hall: { width: 14, depth: 16, height: 6.5 },
    screen: { width: 10, height: 4.5, y: 2, curvature: 0 },
    seatPitch: 1.1,
    rows: rows(7, 12, 6, 1.2, 0),
    accent: '#ff5e7e',
  },
};

export const HALL_ORDER: HallId[] = ['standard', 'imax', 'goldclass', 'screenx', 'starium', 'fourdx'];
