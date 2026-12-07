import { STATIONS } from "@/content/stations";

import { PLACED } from "./line";

/**
 * Today's track is not the length the railway was, so miles are not worked out
 * from kilometres. Each station with a mileage on record is a fixed point, and
 * the readout runs evenly between one fixed point and the next.
 */
export const MILE_ANCHORS: [number, number][] = STATIONS.filter((s) => s.mile !== undefined).map((s) => [
  PLACED[s.id].km,
  s.mile!,
]);
