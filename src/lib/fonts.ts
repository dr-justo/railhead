import { Barlow_Condensed, Newsreader } from "next/font/google";

/** Headings and reading text: a newspaper serif, for a story told from the record. */
export const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

/** Mileages, station names and labels: narrow capitals, like a station nameboard. */
export const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});
