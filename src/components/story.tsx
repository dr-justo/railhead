"use client";

import { type ReactNode, useEffect, useRef } from "react";

import type { MapPlace } from "./map-view";
import { MapPanel, type MapPanelHandle, type PanelStation } from "./map-panel";

export interface ChapterSpan {
  /** Distance from Mombasa where the chapter starts and ends, in kilometres. */
  from: number;
  to: number;
  zoom: number;
}

/**
 * The story and its map. Each child marked data-chapter is one stretch of the
 * line; as it is read past a point of the window, the railhead moves from the
 * start of that stretch to its end.
 */
export function Story({
  spans,
  stations,
  places,
  miles,
  label,
  children,
}: {
  spans: ChapterSpan[];
  stations: PanelStation[];
  places: MapPlace[];
  miles: [number, number][];
  label: string;
  children: ReactNode;
}) {
  const text = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLDivElement>(null);
  const panel = useRef<MapPanelHandle>(null);

  useEffect(() => {
    const chapters = [...text.current!.querySelectorAll<HTMLElement>("[data-chapter]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!side.current) return;
      // On a wide window the map stands beside the text; on a narrow one it sits above it.
      const map = side.current!.getBoundingClientRect();
      const beside = map.height > window.innerHeight * 0.9;
      const line = beside ? window.innerHeight * 0.6 : map.bottom + (window.innerHeight - map.bottom) * 0.5;
      let active = 0;
      let through = 0;
      chapters.forEach((chapter, i) => {
        const box = chapter.getBoundingClientRect();
        if (box.top <= line) {
          active = i;
          through = Math.min(1, (line - box.top) / box.height);
        }
      });
      const span = spans[active];
      panel.current?.set({
        km: span.from + (span.to - span.from) * through,
        zoom: span.zoom,
        reveal: "passed",
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [spans]);

  return (
    <div className="story">
      <div ref={side} className="story-map">
        <MapPanel ref={panel} stations={stations} places={places} miles={miles} label={label} />
      </div>
      <div ref={text} className="story-text">
        {children}
      </div>
    </div>
  );
}
