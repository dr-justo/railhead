import { describe, expect, it } from "vitest";

import { aspect, haversineKm, project } from "@/lib/geo";

describe("geo", () => {
  it("measures a degree of longitude on the equator", () => {
    expect(haversineKm([36, 0], [37, 0])).toBeCloseTo(111.195, 2);
  });

  it("measures Mombasa to Nairobi as the crow flies", () => {
    const km = haversineKm([39.6466, -4.0483], [36.8286, -1.2916]);
    expect(km).toBeGreaterThan(435);
    expect(km).toBeLessThan(445);
  });

  it("puts the corners of the map at the corners", () => {
    const bounds = { west: 33.9, east: 40.5, south: -4.85, north: 0.85 };
    expect(project(bounds, [33.9, 0.85])).toEqual([0, 0]);
    const [x, y] = project(bounds, [40.5, -4.85]);
    expect(x).toBeCloseTo(1, 10);
    expect(y).toBeCloseTo(1, 10);
  });

  it("puts the equator below the middle of a map that reaches further south than north", () => {
    const bounds = { west: 33.9, east: 40.5, south: -4.85, north: 0.85 };
    const [, y] = project(bounds, [36, 0]);
    expect(y).toBeGreaterThan(0.14);
    expect(y).toBeLessThan(0.16);
    expect(aspect(bounds)).toBeGreaterThan(1.1);
  });
});
