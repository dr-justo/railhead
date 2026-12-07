"use client";

import { useEffect, useRef, useState } from "react";

import { TOTAL_KM } from "@/lib/line";

import type { MapPlace } from "./map-view";
import { MapPanel, type MapPanelHandle, type PanelStation } from "./map-panel";

export interface ExplorerStation extends PanelStation {
  id: string;
  name: string;
  /** The name in 1901, where it has changed. */
  then?: string;
  /** When the railhead got here, where a source says. */
  reached?: string;
  ground: number;
}

/** The whole line to move along by hand: a slider, and a table of the stations to jump between. */
export function Explorer({
  stations,
  places,
  miles,
}: {
  stations: ExplorerStation[];
  places: MapPlace[];
  miles: [number, number][];
}) {
  const panel = useRef<MapPanelHandle>(null);
  const [km, setKm] = useState(TOTAL_KM);
  const [close, setClose] = useState(false);

  useEffect(() => {
    panel.current?.set({ km, zoom: close ? 2.4 : 1, reveal: "all" });
  }, [km, close]);

  const current = stations.findLast((s) => s.km <= km + 0.05);

  return (
    <div className="explorer">
      <div>
        <div className="explorer-map">
          <MapPanel
            ref={panel}
            stations={stations}
            places={places}
            miles={miles}
            label="Relief map of the line from Mombasa to Lake Victoria, with the rails drawn as far as the slider below is set"
          />
        </div>
        <label className="label" htmlFor="along" style={{ display: "block", marginTop: "1.25rem" }}>
          Move the railhead
        </label>
        <input
          id="along"
          className="slider"
          type="range"
          min={0}
          max={TOTAL_KM}
          step={0.5}
          value={km}
          aria-valuetext={`${Math.round(km)} kilometres from Mombasa${current ? `, past ${current.label}` : ""}`}
          onChange={(event) => {
            setKm(Number(event.target.value));
            setClose(true);
          }}
        />
        <div className="slider-row label">
          <span>Mombasa</span>
          <button type="button" className="label" onClick={() => setClose((v) => !v)} aria-pressed={!close}>
            {close ? "Show the whole line" : "Move in on the railhead"}
          </button>
          <span>The lake</span>
        </div>
      </div>
      <table className="stations">
        <caption className="label">Stations, coast to lake</caption>
        <thead>
          <tr>
            <th scope="col">Station</th>
            <th scope="col" className="num">
              Km
            </th>
            <th scope="col">Railhead arrived</th>
            <th scope="col" className="num">
              Height
            </th>
          </tr>
        </thead>
        <tbody>
          {stations.map((station) => (
            <tr key={station.id} aria-current={current?.id === station.id ? "true" : undefined}>
              <td>
                <button
                  type="button"
                  className="station-button"
                  onClick={() => {
                    setKm(station.km);
                    setClose(true);
                  }}
                >
                  {station.name}
                  {station.then && <span className="station-then"> then {station.then}</span>}
                </button>
              </td>
              <td className="num">{Math.round(station.km)}</td>
              <td>{station.reached ?? ""}</td>
              <td className="num">{station.ground.toLocaleString("en-GB")} m</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
