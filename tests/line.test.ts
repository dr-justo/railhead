import { describe, expect, it } from "vitest";

import { STATIONS } from "@/content/stations";
import { aspect } from "@/lib/geo";
import {
  BOUNDS,
  EXTENT,
  GAPS_KM,
  groundAt,
  HIGHEST_M,
  indexAt,
  KM,
  PLACED,
  pointAt,
  RELIEF,
  TOTAL_KM,
  X,
  Y,
} from "@/lib/line";

describe("the line", () => {
  it("runs from the coast to the lake without turning back", () => {
    expect(KM[0]).toBe(0);
    expect(KM[KM.length - 1]).toBeCloseTo(TOTAL_KM, 1);
    for (let i = 1; i < KM.length; i++) expect(KM[i]).toBeGreaterThan(KM[i - 1]);
    // Mombasa is in the south-east of the map and Kisumu in the north-west.
    expect(X[0]).toBeGreaterThan(X[X.length - 1]);
    expect(Y[0]).toBeGreaterThan(Y[Y.length - 1]);
  });

  it("is about as long as the railway was", () => {
    // 582 miles on record is 937 km; today's line has been shortened in places.
    expect(TOTAL_KM).toBeGreaterThan(915);
    expect(TOTAL_KM).toBeLessThan(945);
  });

  it("was joined across short breaks only", () => {
    for (const gap of GAPS_KM) expect(gap).toBeLessThan(1.5);
  });

  it("finds the point at a distance", () => {
    expect(pointAt(0)).toEqual([X[0], Y[0]]);
    expect(pointAt(TOTAL_KM + 5)).toEqual(pointAt(TOTAL_KM));
    const i = indexAt(400);
    expect(KM[i]).toBeLessThanOrEqual(400);
    expect(KM[i + 1]).toBeGreaterThan(400);
    const [x, y] = pointAt(400);
    expect(x).toBeGreaterThanOrEqual(Math.min(X[i], X[i + 1]));
    expect(x).toBeLessThanOrEqual(Math.max(X[i], X[i + 1]));
    expect(y).toBeGreaterThanOrEqual(Math.min(Y[i], Y[i + 1]));
    expect(y).toBeLessThanOrEqual(Math.max(Y[i], Y[i + 1]));
  });

  it("stays inside the map with room to spare", () => {
    expect(EXTENT.west).toBeGreaterThan(0.08);
    expect(EXTENT.east).toBeLessThan(0.92);
    expect(EXTENT.north).toBeGreaterThan(0.08);
    expect(EXTENT.south).toBeLessThan(0.92);
  });

  it("has a relief image the shape of the map", () => {
    expect(RELIEF.width / RELIEF.height).toBeCloseTo(aspect(BOUNDS), 2);
  });

  it("climbs from the sea to the Mau and comes down to the lake", () => {
    expect(groundAt(0)).toBeLessThan(40);
    expect(HIGHEST_M).toBeGreaterThan(2400);
    expect(HIGHEST_M).toBeLessThan(2650);
    expect(groundAt(TOTAL_KM)).toBeGreaterThan(1100);
    expect(groundAt(TOTAL_KM)).toBeLessThan(1200);
  });
});

describe("the stations", () => {
  it("are all on the line, in order from the coast", () => {
    let last = -1;
    for (const station of STATIONS) {
      const placed = PLACED[station.id];
      expect(placed, station.id).toBeDefined();
      expect(placed.km, station.id).toBeGreaterThan(last);
      last = placed.km;
    }
    expect(PLACED[STATIONS[0].id].km).toBe(0);
    expect(PLACED[STATIONS[STATIONS.length - 1].id].km).toBeCloseTo(TOTAL_KM, 1);
  });

  it("have ids that are used once", () => {
    expect(new Set(STATIONS.map((s) => s.id)).size).toBe(STATIONS.length);
  });
});
