import type { ReactNode } from "react";

import { Ref } from "@/components/ref";

export interface Entry {
  number: string;
  unit: string;
  text: ReactNode;
}

/** The railway in figures. Where the sources disagree, the entry says so. */
export const LEDGER: Entry[] = [
  {
    number: "£5,550,000",
    unit: "to complete the line",
    text: (
      <>
        What the Commons was told in December 1902 the railway would have cost when finished.
        <Ref to="cranborne-1902" /> The first vote, in 1896, was for £3,000,000,
        <Ref to="commons-1896" /> and the survey estimate had been £2,240,000.
        <Ref to="seely-1909" /> The 1911 Britannica gives a final figure of £5,331,000.
        <Ref to="britannica-bea" />
      </>
    ),
  },
  {
    number: "584",
    unit: "miles, Mombasa to the lake",
    text: (
      <>
        By the table of stations printed in 1909, which lists thirty-nine of them.
        <Ref to="hensman" /> The railway&rsquo;s own surveyor gives 582.
        <Ref to="whitehouse-1902" /> The track mapped today measures 929 km, which is 577 miles.
        <Ref to="osm" />
      </>
    ),
  },
  {
    number: "2,029",
    unit: "days from the start to the lake",
    text: (
      <>
        From the beginning of construction on 30 May 1896
        <Ref to="krc" /> to the day the rails were laid through to Lake Victoria, 20 December 1901.
        <Ref to="memoranda-1902" /> That is five years, six months and twenty days.
      </>
    ),
  },
  {
    number: "8,321",
    unit: "feet above the sea at the summit",
    text: (
      <>
        The highest point on the line, on the Mau, by the 1911 Britannica.
        <Ref to="britannica-bea" /> The surveyor gives 8,320 feet at mile 490.
        <Ref to="whitehouse-1902" /> Either figure is 2,536 m.
      </>
    ),
  },
  {
    number: "31,983",
    unit: "labourers brought from India",
    text: (
      <>
        Between 1896 and 1901, by the railway committee&rsquo;s final report.
        <Ref to="kuczynski" /> In May 1902 the Commons was told 35,700, all of them Punjabi but for 350.
        <Ref to="cranborne-1902-labour" />
      </>
    ),
  },
  {
    number: "2,493",
    unit: "of them died",
    text: (
      <>
        Another 6,454 were severely injured, and about 6,724 stayed in East Africa.
        <Ref to="nrm" /> In 1898, deaths had run at about 16 in every 1,000 men a year.
        <Ref to="hamilton-1899" />
      </>
    ),
  },
  {
    number: "2,606",
    unit: "African workers, on one day",
    text: (
      <>
        Counted on 31 March 1901, beside 19,742 Indians.
        <Ref to="kuczynski" /> These sources give no total for the Africans who worked on the line over the
        whole of its building. They were paid by the amount of work done.
        <Ref to="cranborne-1902-pay" />
      </>
    ),
  },
  {
    number: "28, 135 or 35",
    unit: "people killed by the Tsavo lions",
    text: (
      <>
        Twenty-eight Indian workers and an unrecorded number of Africans, by Patterson in 1907.
        <Ref to="patterson" /> One hundred and thirty-five, by Patterson in 1925.
        <Ref to="patterson-1925" /> About 35, somewhere between 4 and 72, by a study of the lions themselves
        in 2009.
        <Ref to="yeakel-2009" />
      </>
    ),
  },
];
