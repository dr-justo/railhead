import type { LonLat } from "../lib/geo.ts";

/**
 * The places the story stops at, coast to lake. `at` is where OpenStreetMap
 * has the station today; the build script puts each one on the line from it.
 */
export interface Station {
  id: string;
  name: string;
  /** The name in 1901, where it has changed since. */
  then?: string;
  at: LonLat;
  /** Miles from Mombasa as a source of the time gives them, and which source. */
  mile?: number;
  mileSource?: string;
  /** When the railhead got here, as the table prints it, and which source says so. */
  reached?: string;
  reachedSource?: string;
  /** The same as a sentence, for the readout on the map. */
  status?: string;
  /** Named on the map from the start, not only once the map has moved in. */
  major?: boolean;
  /** Which side of its dot the name is drawn on; right unless said. */
  side?: "left" | "above" | "below";
}

export const STATIONS: Station[] = [
  {
    id: "mombasa",
    name: "Mombasa",
    at: [39.6466, -4.0483],
    mile: 0,
    reached: "30 May 1896, work begins",
    status: "Construction began, 30 May 1896",
    reachedSource: "krc",
    major: true,
    side: "below",
  },
  {
    id: "mazeras",
    name: "Mazeras",
    at: [39.5483, -3.9658],
    mile: 16,
    mileSource: "whitehouse-1902",
    side: "above",
  },
  { id: "mariakani", name: "Mariakani", at: [39.4606, -3.8602], side: "above" },
  { id: "samburu", name: "Samburu", at: [39.2742, -3.7791], side: "above" },
  { id: "maungu", name: "Maungu", at: [38.7515, -3.5565], side: "above" },
  {
    id: "voi",
    name: "Voi",
    at: [38.5667, -3.3945],
    mile: 103,
    mileSource: "hensman",
    reached: "1897",
    status: "Railhead reached Voi in 1897",
    reachedSource: "brode",
    major: true,
  },
  {
    id: "tsavo",
    name: "Tsavo",
    at: [38.4716, -3.0076],
    mile: 133,
    mileSource: "whitehouse-1902",
    reached: "by March 1898",
    status: "Railhead at the Tsavo River by March 1898",
    reachedSource: "patterson",
    major: true,
  },
  { id: "mtito-andei", name: "Mtito Andei", at: [38.171, -2.6887] },
  { id: "kibwezi", name: "Kibwezi", at: [37.9613, -2.4109], mile: 195, mileSource: "whitehouse-1902" },
  { id: "makindu", name: "Makindu", at: [37.8279, -2.2831], mile: 209, mileSource: "hensman", side: "above" },
  { id: "simba", name: "Simba", at: [37.5961, -2.156], side: "above" },
  { id: "sultan-hamud", name: "Sultan Hamud", at: [37.371, -2.0187], side: "below" },
  { id: "kima", name: "Kima", at: [37.2591, -1.9597], side: "above" },
  {
    id: "athi-river",
    name: "Athi River",
    at: [36.9755, -1.449],
    reached: "12 May 1899",
    status: "Railhead reached the Athi River, 12 May 1899",
    reachedSource: "patterson",
  },
  {
    id: "nairobi",
    name: "Nairobi",
    at: [36.8286, -1.2916],
    mile: 327,
    mileSource: "britannica-nairobi",
    reached: "30 May 1899",
    status: "Railhead reached Nairobi, 30 May 1899",
    reachedSource: "hensman",
    major: true,
    side: "below",
  },
  { id: "kikuyu", name: "Kikuyu", at: [36.6609, -1.2462], mile: 342, mileSource: "hensman", side: "left" },
  { id: "limuru", name: "Limuru", at: [36.6429, -1.1152] },
  { id: "kijabe", name: "Kijabe", at: [36.6022, -0.9477] },
  {
    id: "naivasha",
    name: "Naivasha",
    at: [36.4308, -0.7168],
    mile: 391,
    mileSource: "hensman",
    major: true,
  },
  { id: "gilgil", name: "Gilgil", at: [36.3258, -0.498] },
  {
    id: "nakuru",
    name: "Nakuru",
    at: [36.0775, -0.2835],
    mile: 449,
    mileSource: "hensman",
    reached: "1900",
    status: "The line reached Nakuru in 1900",
    reachedSource: "krc",
    major: true,
    side: "below",
  },
  { id: "njoro", name: "Njoro", at: [35.9413, -0.3304], side: "below" },
  { id: "molo", name: "Molo", at: [35.7322, -0.2455], side: "below" },
  {
    id: "mau-summit",
    name: "Mau Summit",
    at: [35.6798, -0.1716],
    mile: 490,
    mileSource: "whitehouse-1902",
  },
  {
    id: "londiani",
    name: "Londiani",
    at: [35.594, -0.1667],
    mile: 500,
    mileSource: "hensman",
    side: "above",
  },
  { id: "lumbwa", name: "Kipkelion", then: "Lumbwa", at: [35.4711, -0.1984], side: "above" },
  {
    id: "fort-ternan",
    name: "Fort Ternan",
    at: [35.3447, -0.2052],
    mile: 536,
    mileSource: "hensman",
    side: "below",
  },
  { id: "muhoroni", name: "Muhoroni", at: [35.2015, -0.1546], side: "above" },
  { id: "kibos", name: "Kibos", at: [34.8118, -0.0701], side: "above" },
  {
    id: "kisumu",
    name: "Kisumu",
    then: "Port Florence",
    at: [34.7484, -0.0995],
    mile: 584,
    mileSource: "hensman",
    reached: "20 December 1901",
    status: "Rails laid through to the lake, 20 December 1901",
    reachedSource: "memoranda-1902",
    major: true,
    side: "above",
  },
];
