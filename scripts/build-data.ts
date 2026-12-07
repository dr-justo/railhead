// Builds the map the story is told on, out of two open sources:
//
//   - the line: the three OpenStreetMap relations for the metre-gauge railway
//     between Mombasa and Kisumu, joined into one path
//   - the ground: Terrain Tiles on AWS (Mapzen "terrarium" encoding), for the
//     shaded relief and for the height of the line above the sea
//
// Run with `npm run data`. Downloads are kept in .cache/ so a second run is
// offline; the results are committed, so a normal build never needs the network.

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";

import { PNG } from "pngjs";

import { type Bounds, haversineKm, type LonLat, project, worldX, worldY } from "../src/lib/geo.ts";
import { STATIONS } from "../src/content/stations.ts";

const BOUNDS: Bounds = { west: 33.9, east: 40.5, south: -4.85, north: 0.85 };
const RELATIONS = [1789208, 20511946, 1903732];
// Mombasa station and the lakeside terminus at Kisumu.
const START: LonLat = [39.6466, -4.0483];
const END: LonLat = [34.7484, -0.0995];
// The relations leave short breaks where one mapper's work stops and the next
// begins. A break shorter than this is joined with a straight piece.
const MAX_GAP_KM = 1.5;
const RELIEF_ZOOM = 9;
const PROFILE_ZOOM = 11;
const PROFILE_STEP_KM = 0.5;
// Vertices closer to the simplified line than this are dropped, in kilometres.
const TOLERANCE_KM = 0.12;
const USER_AGENT = "railhead-story/1.0 (+https://github.com/dr-justo/railhead)";
const OVERPASS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];

const CACHE = new URL("../.cache/", import.meta.url);
const DATA = new URL("../src/data/", import.meta.url);
const PUBLIC = new URL("../public/", import.meta.url);

async function cached(name: string, fetcher: () => Promise<Uint8Array>): Promise<Uint8Array> {
  const file = new URL(name, CACHE);
  if (existsSync(file)) return readFile(file);
  const bytes = await fetcher();
  await mkdir(new URL(".", file), { recursive: true });
  await writeFile(file, bytes);
  return bytes;
}

async function get(url: string, init?: RequestInit): Promise<Uint8Array> {
  const response = await fetch(url, { ...init, headers: { "User-Agent": USER_AGENT, ...init?.headers } });
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return new Uint8Array(await response.arrayBuffer());
}

async function overpass(name: string, query: string): Promise<unknown> {
  const bytes = await cached(name, async () => {
    for (const server of OVERPASS) {
      try {
        const body = await get(server, { method: "POST", body: new URLSearchParams({ data: query }) });
        if (body[0] === 0x7b) return body;
      } catch {
        // Try the next server.
      }
    }
    throw new Error("No Overpass server answered");
  });
  return JSON.parse(new TextDecoder().decode(bytes));
}

// --- the line ---------------------------------------------------------------

interface Member {
  type: string;
  geometry?: { lon: number; lat: number }[];
}

const key = (p: LonLat) => `${p[0].toFixed(7)},${p[1].toFixed(7)}`;

/** The shortest way through the mapped track from Mombasa to Kisumu, and the breaks joined on the way. */
async function buildLine(): Promise<{ path: LonLat[]; gaps: number[] }> {
  const answer = (await overpass(
    "line.json",
    `[out:json][timeout:180];relation(id:${RELATIONS.join(",")});out geom;`,
  )) as { elements: { members: Member[] }[] };

  const points = new Map<string, LonLat>();
  const edges = new Map<string, Map<string, number>>();
  const link = (a: LonLat, b: LonLat) => {
    const [ka, kb] = [key(a), key(b)];
    if (ka === kb) return;
    points.set(ka, a).set(kb, b);
    const km = haversineKm(a, b);
    if (!edges.has(ka)) edges.set(ka, new Map());
    if (!edges.has(kb)) edges.set(kb, new Map());
    edges.get(ka)!.set(kb, km);
    edges.get(kb)!.set(ka, km);
  };
  for (const relation of answer.elements) {
    for (const member of relation.members) {
      if (member.type !== "way" || !member.geometry) continue;
      const way = member.geometry.map((p): LonLat => [p.lon, p.lat]);
      for (let i = 1; i < way.length; i++) link(way[i - 1], way[i]);
    }
  }

  // Join the pieces: each piece is tied to the nearest other piece, shortest break first.
  const gaps: number[] = [];
  for (;;) {
    const piece = new Map<string, number>();
    let count = 0;
    for (const start of points.keys()) {
      if (piece.has(start)) continue;
      const stack = [start];
      piece.set(start, count);
      while (stack.length) {
        for (const next of edges.get(stack.pop()!)!.keys()) {
          if (!piece.has(next)) {
            piece.set(next, count);
            stack.push(next);
          }
        }
      }
      count++;
    }
    if (count === 1) break;
    // A break starts at the loose end of a way and is closed to the nearest
    // point of another piece, which may be part of the way along it (a junction).
    const ends = [...points.keys()].filter((k) => edges.get(k)!.size === 1);
    let best: [number, string, string] | null = null;
    for (const a of ends) {
      for (const [b, p] of points) {
        if (piece.get(a) === piece.get(b)) continue;
        const km = haversineKm(points.get(a)!, p);
        if (!best || km < best[0]) best = [km, a, b];
      }
    }
    if (!best || best[0] > MAX_GAP_KM) throw new Error(`The line has a break of ${best?.[0].toFixed(2)} km`);
    link(points.get(best[1])!, points.get(best[2])!);
    gaps.push(best[0]);
  }

  const nearest = (to: LonLat) => {
    let best = "";
    let bestKm = Infinity;
    for (const [k, p] of points) {
      const km = haversineKm(p, to);
      if (km < bestKm) [best, bestKm] = [k, km];
    }
    return best;
  };
  const from = nearest(START);
  const to = nearest(END);

  // Dijkstra with a plain array as the queue: the graph is a few thousand points.
  const dist = new Map<string, number>([[from, 0]]);
  const before = new Map<string, string>();
  const open = new Set([from]);
  while (open.size) {
    let here = "";
    let hereKm = Infinity;
    for (const k of open) if (dist.get(k)! < hereKm) [here, hereKm] = [k, dist.get(k)!];
    open.delete(here);
    if (here === to) break;
    for (const [next, km] of edges.get(here)!) {
      if (hereKm + km < (dist.get(next) ?? Infinity)) {
        dist.set(next, hereKm + km);
        before.set(next, here);
        open.add(next);
      }
    }
  }
  const path: LonLat[] = [];
  for (let k: string | undefined = to; k; k = before.get(k)) path.push(points.get(k)!);
  path.reverse();
  return { path, gaps };
}

function cumulative(path: LonLat[]): number[] {
  const km = [0];
  for (let i = 1; i < path.length; i++) km.push(km[i - 1] + haversineKm(path[i - 1], path[i]));
  return km;
}

/** Douglas-Peucker on the projected line; returns the indices kept. */
function simplify(xy: [number, number][], tolerance: number): number[] {
  const keep = new Uint8Array(xy.length);
  keep[0] = keep[xy.length - 1] = 1;
  const stack: [number, number][] = [[0, xy.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    const [ax, ay] = xy[a];
    const [dx, dy] = [xy[b][0] - ax, xy[b][1] - ay];
    const length = Math.hypot(dx, dy) || 1e-12;
    let worst = -1;
    let worstDistance = tolerance;
    for (let i = a + 1; i < b; i++) {
      const distance = Math.abs((xy[i][0] - ax) * dy - (xy[i][1] - ay) * dx) / length;
      if (distance > worstDistance) [worst, worstDistance] = [i, distance];
    }
    if (worst > 0) {
      keep[worst] = 1;
      stack.push([a, worst], [worst, b]);
    }
  }
  return [...keep.keys()].filter((i) => keep[i]);
}

// --- the ground -------------------------------------------------------------

const tiles = new Map<string, PNG>();

async function tile(z: number, x: number, y: number): Promise<PNG> {
  const name = `${z}/${x}/${y}.png`;
  let png = tiles.get(name);
  if (!png) {
    const bytes = await cached(`terrain/${name}`, () =>
      get(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${name}`),
    );
    png = PNG.sync.read(Buffer.from(bytes));
    tiles.set(name, png);
  }
  return png;
}

/** Height in metres at a pixel of the world map at this zoom. */
async function heightAtPixel(z: number, px: number, py: number): Promise<number> {
  const png = await tile(z, Math.floor(px / 256), Math.floor(py / 256));
  const i = ((py % 256) * 256 + (px % 256)) * 4;
  return png.data[i] * 256 + png.data[i + 1] + png.data[i + 2] / 256 - 32768;
}

/** Height at a point, blended from the four pixels around it. */
async function heightAt(z: number, [lon, lat]: LonLat): Promise<number> {
  const size = 256 * 2 ** z;
  const fx = worldX(lon) * size - 0.5;
  const fy = worldY(lat) * size - 0.5;
  const [x0, y0] = [Math.floor(fx), Math.floor(fy)];
  const [tx, ty] = [fx - x0, fy - y0];
  const [a, b, c, d] = await Promise.all([
    heightAtPixel(z, x0, y0),
    heightAtPixel(z, x0 + 1, y0),
    heightAtPixel(z, x0, y0 + 1),
    heightAtPixel(z, x0 + 1, y0 + 1),
  ]);
  return a * (1 - tx) * (1 - ty) + b * tx * (1 - ty) + c * (1 - tx) * ty + d * tx * ty;
}

// Lakes are flat in the elevation data, so each is filled outward from one point on it.
const LAKES: LonLat[] = [
  [34.3, -0.6], // Victoria
  [34.6, -0.25], // Winam Gulf, the arm of Victoria that Kisumu stands on
  [36.35, -0.77], // Naivasha
  [36.09, -0.36], // Nakuru
  [36.24, -0.44], // Elmenteita
  [36.27, -1.9], // Magadi
  [36.02, -2.45], // Natron
  [37.6, -3.5], // Jipe
  [35.3, -3.6], // Eyasi
  [35.8, -3.6], // Manyara
  [36.07, 0.62], // Baringo
];

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const PAPER = [240, 232, 214];
const EDGE_FADE = 0.07;
const LAND_LOW = PAPER;
const LAND_HIGH = [214, 196, 160];
const WATER = [198, 211, 208];
const WATER_DEEP = [176, 194, 194];

async function buildRelief(): Promise<{ width: number; height: number }> {
  const size = 256 * 2 ** RELIEF_ZOOM;
  const x0 = Math.floor(worldX(BOUNDS.west) * size);
  const x1 = Math.ceil(worldX(BOUNDS.east) * size);
  const y0 = Math.floor(worldY(BOUNDS.north) * size);
  const y1 = Math.ceil(worldY(BOUNDS.south) * size);
  const [width, height] = [x1 - x0, y1 - y0];

  const ground = new Float32Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) ground[y * width + x] = await heightAtPixel(RELIEF_ZOOM, x0 + x, y0 + y);
  }

  const water = new Uint8Array(width * height);
  for (let i = 0; i < ground.length; i++) if (ground[i] <= 0) water[i] = 1;
  for (const lake of LAKES) {
    const [u, v] = project(BOUNDS, lake);
    const seed = Math.floor(v * height) * width + Math.floor(u * width);
    const level = ground[seed];
    const stack = [seed];
    water[seed] = 2;
    while (stack.length) {
      const i = stack.pop()!;
      const x = i % width;
      for (const j of [i - 1, i + 1, i - width, i + width]) {
        if (j < 0 || j >= ground.length || water[j] || Math.abs((j % width) - x) > 1) continue;
        if (Math.abs(ground[j] - level) > 1.2) continue;
        water[j] = 2;
        stack.push(j);
      }
    }
  }

  // Light from the north-west, the mapmaker's convention. A pixel at this zoom is about 305 m.
  const metresPerPixel = 40075016.7 / size;
  const exaggeration = 7;
  const png = new PNG({ width, height });
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const at = (dx: number, dy: number) =>
        ground[Math.min(height - 1, Math.max(0, y + dy)) * width + Math.min(width - 1, Math.max(0, x + dx))];
      let rgb: number[];
      if (water[i]) {
        rgb = water[i] === 1 ? mix(WATER, WATER_DEEP, Math.min(1, -ground[i] / 2500)) : WATER;
      } else {
        const gx = ((at(1, 0) - at(-1, 0)) / (2 * metresPerPixel)) * exaggeration;
        const gy = ((at(0, 1) - at(0, -1)) / (2 * metresPerPixel)) * exaggeration;
        // Normal (-gx, -gy, 1) against a light at azimuth 315 degrees, 45 degrees up.
        const shade = (0.5 * gx + 0.5 * gy + 0.7071) / Math.sqrt(gx * gx + gy * gy + 1);
        const tint = mix(LAND_LOW, LAND_HIGH, Math.min(1, Math.max(0, ground[i]) / 3200));
        const light = 0.62 + 0.54 * Math.min(1, Math.max(0, shade));
        rgb = tint.map((v) => Math.min(255, v * light));
        // A darker edge where land meets water, like the coast line on a printed chart.
        if (water[i - 1] || water[i + 1] || water[i - width] || water[i + width])
          rgb = mix(rgb, [120, 128, 124], 0.55);
      }
      // Towards its edges the map fades into the paper it is printed on.
      const edge = Math.min(x / width, 1 - x / width, y / height, 1 - y / height) / EDGE_FADE;
      if (edge < 1) rgb = mix(PAPER, rgb, edge * edge * (3 - 2 * edge));
      png.data.set([rgb[0], rgb[1], rgb[2], 255], i * 4);
    }
  }
  const file = new URL("relief.png", CACHE);
  await writeFile(file, PNG.sync.write(png));
  for (const [name, scale, quality] of [
    ["relief.webp", 1, 72],
    ["relief-small.webp", 0.5, 70],
  ] as const) {
    execFileSync("cwebp", [
      "-quiet",
      "-q",
      String(quality),
      "-resize",
      String(Math.round(width * scale)),
      "0",
      file.pathname,
      "-o",
      new URL(name, PUBLIC).pathname,
    ]);
  }
  return { width, height };
}

// --- together ---------------------------------------------------------------

const { path, gaps } = await buildLine();
const km = cumulative(path);
const total = km[km.length - 1];

const xy = path.map((p) => project(BOUNDS, p));
// The map is about 734 km across, so a tolerance in kilometres becomes a fraction of its width.
const mapKm = haversineKm([BOUNDS.west, -2], [BOUNDS.east, -2]);
const kept = simplify(xy, TOLERANCE_KM / mapKm);

// Heights every half kilometre, then smoothed over 2.5 km: the data sees the
// ground beside the track, not the cuttings and embankments the track runs on.
const raw: number[] = [];
const steps = Math.round(total / PROFILE_STEP_KM);
let seg = 1;
for (let s = 0; s <= steps; s++) {
  const at = (s / steps) * total;
  while (seg < km.length - 1 && km[seg] < at) seg++;
  const t = (at - km[seg - 1]) / (km[seg] - km[seg - 1] || 1);
  const [a, b] = [path[seg - 1], path[seg]];
  raw.push(await heightAt(PROFILE_ZOOM, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]));
}
const profile = raw.map((_, i) => {
  const window = raw.slice(Math.max(0, i - 2), i + 3);
  return Math.round(window.reduce((sum, v) => sum + v, 0) / window.length);
});

// Each station is put on the line at the nearest point to where OpenStreetMap has it.
const stations = STATIONS.map((station) => {
  let best = 0;
  let bestKm = Infinity;
  for (let i = 0; i < path.length; i++) {
    const d = haversineKm(path[i], station.at);
    if (d < bestKm) [best, bestKm] = [i, d];
  }
  if (bestKm > 1.5) throw new Error(`${station.id} is ${bestKm.toFixed(1)} km from the line`);
  return {
    id: station.id,
    km: +km[best].toFixed(2),
    ground: profile[Math.round(km[best] / (total / steps))],
  };
});
for (let i = 1; i < stations.length; i++) {
  if (stations[i].km <= stations[i - 1].km) throw new Error(`${stations[i].id} is out of order`);
}

const relief = await buildRelief();

await mkdir(DATA, { recursive: true });
await writeFile(
  new URL("line.json", DATA),
  JSON.stringify({
    bounds: BOUNDS,
    relief,
    totalKm: +total.toFixed(2),
    // Three numbers a point: x and y as fractions of the map times 100000, then the distance from Mombasa in units of 10 m.
    points: kept.flatMap((i) => [
      Math.round(xy[i][0] * 1e5),
      Math.round(xy[i][1] * 1e5),
      Math.round(km[i] * 100),
    ]),
    profileStepKm: +(total / steps).toFixed(5),
    profile,
    stations,
    gapsKm: gaps.map((g) => +g.toFixed(3)),
  }) + "\n",
);

console.log(
  `line: ${total.toFixed(1)} km, ${path.length} points, ${kept.length} kept, ${gaps.length} breaks joined`,
);
console.log(`breaks (km): ${gaps.map((g) => g.toFixed(3)).join(", ")}`);
console.log(`relief: ${relief.width} x ${relief.height}`);
console.log(
  `highest: ${Math.max(...profile)} m at km ${(profile.indexOf(Math.max(...profile)) * total) / steps}`,
);
for (const s of stations)
  console.log(
    `${s.km.toFixed(1).padStart(7)} km  ${(s.km / 1.609344).toFixed(1).padStart(6)} mi  ${String(s.ground).padStart(5)} m  ${s.id}`,
  );
