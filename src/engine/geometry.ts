import type { Archetype } from '../data/archetypes';

export type Seat = {
  id: string;        // e.g. "H12"
  row: string;
  col: number;
  x: number;         // meters, 0 = screen center
  y: number;         // meters, eye height
  z: number;         // meters from screen
  tier: 'standard' | 'premium' | 'recliner';
};

const EYE_HEIGHT_ABOVE_SEAT = 1.1;

export function buildSeats(a: Archetype): Seat[] {
  const seats: Seat[] = [];
  for (const row of a.rows) {
    const rowWidth = (row.count - 1) * a.seatPitch;
    for (let c = 0; c < row.count; c++) {
      const x = -rowWidth / 2 + c * a.seatPitch;
      seats.push({
        id: `${row.label}${c + 1}`,
        row: row.label,
        col: c + 1,
        x,
        y: row.elevation + EYE_HEIGHT_ABOVE_SEAT,
        z: row.z,
        tier: row.tier,
      });
    }
  }
  return seats;
}

export function screenCenter(a: Archetype) {
  return { x: 0, y: a.screen.y + a.screen.height / 2, z: 0 };
}
