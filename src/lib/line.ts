import raw from "@/data/line.json";

import { KM_PER_MILE } from "./geo";

/** The size of the relief image, in its own pixels. */
export const RELIEF = raw.relief;
export const BOUNDS = raw.bounds;
export const TOTAL_KM = raw.totalKm;
/** The breaks in the mapped line that were joined with straight pieces, in kilometres. */
export const GAPS_KM = raw.gapsKm;

const COUNT = raw.points.length / 3;
/** The line as fractions of the map, with the distance from Mombasa at each point. */
export const X = new Float64Array(COUNT);
export const Y = new Float64Array(COUNT);
export const KM = new Float64Array(COUNT);
for (let i = 0; i < COUNT; i++) {
  X[i] = raw.points[i * 3] / 1e5;
  Y[i] = raw.points[i * 3 + 1] / 1e5;
  KM[i] = raw.points[i * 3 + 2] / 100;
}

export const clampKm = (km: number) => Math.min(TOTAL_KM, Math.max(0, km));

/** The last point of the line at or before this distance. */
export function indexAt(km: number): number {
  let low = 0;
  let high = COUNT - 1;
  while (high - low > 1) {
    const mid = (low + high) >> 1;
    if (KM[mid] <= km) low = mid;
    else high = mid;
  }
  return low;
}

/** Where on the map the line is, this far from Mombasa. */
export function pointAt(km: number): [number, number] {
  const at = clampKm(km);
  const i = indexAt(at);
  const t = (at - KM[i]) / (KM[i + 1] - KM[i] || 1);
  return [X[i] + (X[i + 1] - X[i]) * t, Y[i] + (Y[i + 1] - Y[i]) * t];
}

/** The box the whole line fits in, as fractions of the map. */
export const EXTENT = {
  west: Math.min(...X),
  east: Math.max(...X),
  north: Math.min(...Y),
  south: Math.max(...Y),
};

export const PROFILE = raw.profile;

/** Height of the ground beside the track, in metres above the sea. */
export function groundAt(km: number): number {
  const f = clampKm(km) / raw.profileStepKm;
  const i = Math.min(PROFILE.length - 2, Math.floor(f));
  return PROFILE[i] + (PROFILE[i + 1] - PROFILE[i]) * (f - i);
}

export const HIGHEST_M = Math.max(...PROFILE);
export const HIGHEST_KM = PROFILE.indexOf(HIGHEST_M) * raw.profileStepKm;

/** Where the build put each station on the line. */
export const PLACED: Record<string, { km: number; ground: number }> = Object.fromEntries(
  raw.stations.map((s) => [s.id, { km: s.km, ground: s.ground }]),
);

export const toMiles = (km: number) => km / KM_PER_MILE;
