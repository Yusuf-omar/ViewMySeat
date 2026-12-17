import type { Archetype } from '../data/archetypes';
import type { Seat } from './geometry';
import { screenCenter } from './geometry';

export type Score = {
  distance: number;   // meters
  hAngle: number;     // degrees from screen normal (0 = center)
  vAngle: number;     // degrees of neck tilt (positive = looking up)
  quality: number;    // 0..100
  hint: 'sweet' | 'ok' | 'meh' | 'bad';
};

export function scoreSeat(seat: Seat, a: Archetype): Score {
  const c = screenCenter(a);
  const dx = seat.x - c.x;
  const dy = c.y - seat.y;      // screen center above eye => positive tilt
  const dz = seat.z - c.z;      // seat behind screen
  const distance = Math.hypot(dx, dy, dz);

  const hAngle = Math.abs((Math.atan2(dx, dz) * 180) / Math.PI);
  const vAngle = (Math.atan2(dy, dz) * 180) / Math.PI;

  // Penalties around ideal: ~1.5× screen width distance, 0° horizontal, 0–8° up.
  const idealDist = a.screen.width * 1.5;
  const distPenalty = Math.min(1, Math.abs(distance - idealDist) / (idealDist * 0.9));
  const hPenalty = Math.min(1, hAngle / 35);
  const vPenalty =
    vAngle < 0 ? 1 : vAngle > 25 ? 1 : vAngle > 15 ? (vAngle - 15) / 10 : 0;

  const raw = 1 - (distPenalty * 0.4 + hPenalty * 0.4 + vPenalty * 0.2);
  const quality = Math.round(Math.max(0, Math.min(1, raw)) * 100);

  const hint: Score['hint'] =
    quality >= 85 ? 'sweet' : quality >= 70 ? 'ok' : quality >= 50 ? 'meh' : 'bad';

  return { distance, hAngle, vAngle, quality, hint };
}

// Human-readable interpretations keyed to i18n. UI calls t(`interp.${key}`).
export type Interpretation = {
  distanceKey: 'distTooClose' | 'distClose' | 'distIdeal' | 'distFar' | 'distTooFar';
  tvInches: number;
  vKey: 'vLookUp' | 'vSlight' | 'vNone';
  hKey: 'hCenter' | 'hSlight' | 'hSide';
};

export function interpret(score: Score, screenWidth: number): Interpretation {
  // Angular screen width ≈ 2·atan(w/2 / distance), then compare to a 55" TV at ~2.5m which fills ~26°.
  const angWidth = (2 * Math.atan((screenWidth / 2) / Math.max(1, score.distance)) * 180) / Math.PI;
  const tvInches = Math.round(55 * (angWidth / 26));
  const r = score.distance / screenWidth;
  const distanceKey: Interpretation['distanceKey'] =
    r < 0.8 ? 'distTooClose' : r < 1.2 ? 'distClose' : r < 1.9 ? 'distIdeal' : r < 2.5 ? 'distFar' : 'distTooFar';
  const vKey: Interpretation['vKey'] =
    score.vAngle > 20 || score.vAngle < 0 ? 'vLookUp' : score.vAngle > 10 ? 'vSlight' : 'vNone';
  const hKey: Interpretation['hKey'] =
    score.hAngle < 8 ? 'hCenter' : score.hAngle < 20 ? 'hSlight' : 'hSide';
  return { distanceKey, tvInches, vKey, hKey };
}
