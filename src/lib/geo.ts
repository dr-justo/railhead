/** Longitude then latitude, in degrees. */
export type LonLat = [number, number];

export interface Bounds {
  west: number;
  east: number;
  south: number;
  north: number;
}

export const KM_PER_MILE = 1.609344;

const EARTH_RADIUS_KM = 6371.0088;
const RAD = Math.PI / 180;

/** Great-circle distance between two points, in kilometres. */
export function haversineKm(a: LonLat, b: LonLat): number {
  const dLat = (b[1] - a[1]) * RAD;
  const dLon = (b[0] - a[0]) * RAD;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * RAD) * Math.cos(b[1] * RAD) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

/** Web Mercator, as a fraction of the whole world: 0 at the west edge and at the top. */
export function worldX(lon: number): number {
  return (lon + 180) / 360;
}

export function worldY(lat: number): number {
  const s = Math.sin(lat * RAD);
  return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI);
}

/** A point as a fraction of the map: [0, 0] is its north-west corner, [1, 1] its south-east. */
export function project(bounds: Bounds, [lon, lat]: LonLat): [number, number] {
  const x0 = worldX(bounds.west);
  const y0 = worldY(bounds.north);
  return [(worldX(lon) - x0) / (worldX(bounds.east) - x0), (worldY(lat) - y0) / (worldY(bounds.south) - y0)];
}

/** Width of the map divided by its height, once projected. */
export function aspect(bounds: Bounds): number {
  return (worldX(bounds.east) - worldX(bounds.west)) / (worldY(bounds.south) - worldY(bounds.north));
}
