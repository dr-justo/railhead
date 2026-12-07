"use client";

import { type Ref, useEffect, useImperativeHandle, useRef } from "react";

import { groundAt, RELIEF } from "@/lib/line";

import { createMapView, type MapPlace, type MapStation, type MapTarget, type MapView } from "./map-view";

export interface PanelStation extends MapStation {
  /** What the readout says once the railhead is past here, for the stations with a date on record. */
  status?: string;
}

export interface MapPanelHandle {
  set(target: MapTarget): void;
}

/** Miles as the builders counted them: read off the stations whose mileage is on record. */
function mileAt(km: number, anchors: [number, number][]): number {
  let i = 1;
  while (i < anchors.length - 1 && anchors[i][0] < km) i++;
  const [k0, m0] = anchors[i - 1];
  const [k1, m1] = anchors[i];
  return m0 + ((km - k0) / (k1 - k0)) * (m1 - m0);
}

export function MapPanel({
  ref,
  stations,
  places,
  miles,
  label,
}: {
  ref: Ref<MapPanelHandle>;
  stations: PanelStation[];
  places: MapPlace[];
  /** Pairs of distance along today's line in kilometres and the mileage on record there. */
  miles: [number, number][];
  label: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const mile = useRef<HTMLSpanElement>(null);
  const height = useRef<HTMLSpanElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  const view = useRef<MapView | null>(null);
  // Kept so that a map that is made again starts where the last one was.
  const shown = useRef<MapTarget | null>(null);

  useEffect(() => {
    const made = createMapView({
      canvas: canvas.current!,
      image: image.current!,
      stations,
      places,
      ends: [stations[0].label, stations[stations.length - 1].label],
    });
    view.current = made;
    if (shown.current) made.set(shown.current);
    return () => made.destroy();
  }, [stations, places]);

  useImperativeHandle(ref, () => ({
    set(target) {
      shown.current = target;
      view.current?.set(target);
      const km = target.km;
      mile.current!.textContent = String(Math.round(mileAt(km, miles)));
      height.current!.textContent = Math.round(groundAt(km)).toLocaleString("en-GB");
      let reached: PanelStation | undefined;
      for (const station of stations) if (station.status && station.km <= km + 0.05) reached = station;
      status.current!.textContent =
        km <= 0 ? "The line as surveyed, before a rail was laid" : (reached?.status ?? "");
    },
  }));

  return (
    <div className="map" role="img" aria-label={label}>
      <picture>
        <source media="(max-width: 700px)" srcSet="/relief-small.webp" />
        {/* A plain image: it is moved by a transform every frame, at its own pixel size. */}
        <img
          ref={image}
          className="map-relief"
          src="/relief.webp"
          alt=""
          width={RELIEF.width}
          height={RELIEF.height}
          style={{ width: RELIEF.width, height: RELIEF.height }}
          decoding="async"
        />
      </picture>
      <canvas ref={canvas} className="map-canvas" />
      <div className="hud" aria-hidden="true">
        <p className="hud-mile">
          <span className="hud-label">Mile</span>
          <span ref={mile} className="hud-number">
            0
          </span>
        </p>
        <p className="hud-height">
          <span ref={height}>0</span> m above the sea
        </p>
        <p ref={status} className="hud-status">
          The line as surveyed, before a rail was laid
        </p>
      </div>
    </div>
  );
}
