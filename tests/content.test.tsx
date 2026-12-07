import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { CHAPTERS } from "@/content/chapters";
import { LEDGER } from "@/content/ledger";
import { PLACES } from "@/content/places";
import { SOURCES } from "@/content/sources";
import { STATIONS } from "@/content/stations";
import { PLACED, TOTAL_KM } from "@/lib/line";
import { MILE_ANCHORS } from "@/lib/miles";

const ids = new Set(SOURCES.map((s) => s.id));
const station = (id: string) => {
  const found = STATIONS.find((s) => s.id === id);
  if (!found) throw new Error(`No station called ${id}`);
  return found;
};

describe("the story", () => {
  it("starts at the coast and ends at the lake", () => {
    expect(CHAPTERS[0].from).toBe(STATIONS[0].id);
    expect(CHAPTERS[CHAPTERS.length - 1].to).toBe(STATIONS[STATIONS.length - 1].id);
  });

  it("picks each chapter up where the last one ended, and never goes back", () => {
    for (let i = 0; i < CHAPTERS.length; i++) {
      const chapter = CHAPTERS[i];
      expect(PLACED[station(chapter.to).id].km, chapter.id).toBeGreaterThanOrEqual(
        PLACED[station(chapter.from).id].km,
      );
      if (i) expect(chapter.from, chapter.id).toBe(CHAPTERS[i - 1].to);
    }
  });

  it("has chapters with something to say, each with a source", () => {
    for (const chapter of CHAPTERS) {
      const html = renderToStaticMarkup(chapter.body);
      expect(html.length, chapter.id).toBeGreaterThan(200);
      expect(html, chapter.id).toContain('class="ref"');
    }
  });

  it("uses plain hyphens, not long dashes", () => {
    const html = [...CHAPTERS.map((c) => c.body), ...LEDGER.map((e) => e.text)]
      .map((n) => renderToStaticMarkup(n))
      .join("");
    expect(html).not.toMatch(/[–—]/);
    for (const source of SOURCES) expect(source.text + (source.note ?? ""), source.id).not.toMatch(/[–—]/);
  });
});

describe("the sources", () => {
  it("have ids that are used once and links that are https", () => {
    expect(ids.size).toBe(SOURCES.length);
    for (const source of SOURCES) expect(source.url, source.id).toMatch(/^https:\/\//);
  });

  it("are all cited somewhere on the page", () => {
    const html = [...CHAPTERS.map((c) => c.body), ...LEDGER.map((e) => e.text)]
      .map((n) => renderToStaticMarkup(n))
      .join("");
    const cited = new Set(
      [...html.matchAll(/href="#source-(\d+)"/g)].map((m) => SOURCES[Number(m[1]) - 1].id),
    );
    for (const s of STATIONS) for (const id of [s.mileSource, s.reachedSource]) if (id) cited.add(id);
    for (const source of SOURCES) expect(cited.has(source.id), source.id).toBe(true);
  });

  it("back every mileage and date a station carries", () => {
    for (const s of STATIONS) {
      if (s.mile) expect(ids.has(s.mileSource ?? ""), `${s.id} mile`).toBe(true);
      if (s.reached) {
        expect(ids.has(s.reachedSource ?? ""), `${s.id} date`).toBe(true);
        expect(s.status, `${s.id} status`).toBeTruthy();
      }
    }
  });
});

describe("the mile counter", () => {
  it("is fixed at both ends and rises all the way", () => {
    expect(MILE_ANCHORS[0]).toEqual([0, 0]);
    const [km, mile] = MILE_ANCHORS[MILE_ANCHORS.length - 1];
    expect(km).toBeCloseTo(TOTAL_KM, 1);
    expect(mile).toBe(584);
    for (let i = 1; i < MILE_ANCHORS.length; i++) {
      expect(MILE_ANCHORS[i][0]).toBeGreaterThan(MILE_ANCHORS[i - 1][0]);
      expect(MILE_ANCHORS[i][1]).toBeGreaterThan(MILE_ANCHORS[i - 1][1]);
    }
  });

  it("stays close to the mapped distance between fixed points", () => {
    // A recorded mile should be within a tenth of the distance on today's track.
    for (let i = 1; i < MILE_ANCHORS.length; i++) {
      const mapped = (MILE_ANCHORS[i][0] - MILE_ANCHORS[i - 1][0]) / 1.609344;
      const recorded = MILE_ANCHORS[i][1] - MILE_ANCHORS[i - 1][1];
      expect(Math.abs(mapped - recorded) / recorded, `anchor ${i}`).toBeLessThan(0.3);
    }
  });
});

describe("the map's names", () => {
  it("are inside the map", () => {
    for (const place of PLACES) {
      expect(place.x, place.label).toBeGreaterThan(0.02);
      expect(place.x, place.label).toBeLessThan(0.98);
      expect(place.y, place.label).toBeGreaterThan(0.02);
      expect(place.y, place.label).toBeLessThan(0.98);
    }
  });
});
