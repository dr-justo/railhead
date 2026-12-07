import { type LonLat, project } from "@/lib/geo";
import { BOUNDS } from "@/lib/line";

const at = (label: string, where: LonLat, kind: "water" | "land") => {
  const [x, y] = project(BOUNDS, where);
  return { label, x, y, kind };
};

/** The few names the map carries besides the stations, to say where in the country the line is. */
export const PLACES = [
  at("Indian Ocean", [39.98, -4.4], "water"),
  at("Lake Victoria", [34.42, -0.62], "water"),
  at("Mount Kenya", [37.31, -0.02], "land"),
  at("Kilimanjaro", [37.36, -2.9], "land"),
  at("Rift Valley", [36.3, -1.7], "land"),
  at("Mau", [35.55, -0.55], "land"),
  at("Taru", [39.05, -3.55], "land"),
];
