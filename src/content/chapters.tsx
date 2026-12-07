import type { ReactNode } from "react";

import { Ref } from "@/components/ref";

export interface Chapter {
  id: string;
  /** The stations the railhead moves between while the chapter is read. */
  from: string;
  to: string;
  /** 1 shows the whole line; larger moves the map in on the railhead. */
  zoom: number;
  /** Where and when, printed above the title. */
  kicker: [string, string];
  title: string;
  body: ReactNode;
}

/**
 * The story, coast to lake. Each chapter covers a stretch of the line, and the
 * next begins where the last one ended.
 */
export const CHAPTERS: Chapter[] = [
  {
    id: "vote",
    from: "mombasa",
    to: "mombasa",
    zoom: 2.2,
    kicker: ["London", "1891 to 1896"],
    title: "Three million pounds, to begin with",
    body: (
      <>
        <p>
          In 1891 and 1892 four officers of the Royal Engineers surveyed a route from the coast to the lake
          for the British government. Their estimate for the line was £2,240,000.
          <Ref to="seely-1909" />
        </p>
        <p>
          The case made for it in Parliament had two parts. The Prime Minister, Lord Salisbury, told the Lords
          in August 1896 that such a railway &ldquo;would be the most fatal blow to the slave trade which
          could possibly be delivered&rdquo;. He also set out what it meant to hold Uganda without one: it lay
          600 miles from the coast, &ldquo;and of that 600 miles the first hundred are almost entirely
          waterless&rdquo;.
          <Ref to="salisbury-1896" />
        </p>
        <p>
          On 3 July 1896 the Commons resolved to pay for &ldquo;a railway in Africa from Mombasa to Victoria
          Nyanza&rdquo;, up to £3,000,000.
          <Ref to="commons-1896" /> The Bill received the Royal Assent on 14 August.
          <Ref to="assent-1896" /> A Foreign Office memorandum of 1902 says the three millions were asked for
          as a beginning, in the knowledge that more would be needed.
          <Ref to="memoranda-1902" />
        </p>
        <p>
          Not everyone was persuaded. On 30 July 1896 the weekly Truth printed eight lines of verse on the
          railway. They are unsigned.
          <Ref to="truth-1896" /> They gave the line a name that stuck, and the National Railway Museum
          credits it to the MP Henry Labouchere.
          <Ref to="nrm" />
        </p>
        <blockquote className="verse">
          <p>What is the use of it none can conjecture,</p>
          <p>What it will carry there&rsquo;s none can define;</p>
          <p>And, in spite of George Curzon&rsquo;s superior lecture,</p>
          <p>It clearly is naught but a lunatic line.</p>
          <footer>Truth, 30 July 1896</footer>
        </blockquote>
        <p>
          Four years on, Labouchere told the Commons he had been opposed to the railway from the very
          commencement &ldquo;because it is a gigantic folly&rdquo;.
          <Ref to="brodrick-1900" />
        </p>
      </>
    ),
  },
  {
    id: "island",
    from: "mombasa",
    to: "mazeras",
    zoom: 3,
    kicker: ["Mile 0 to 16", "December 1895 to August 1896"],
    title: "Off the island",
    body: (
      <>
        <p>
          The Chief Engineer, George Whitehouse, landed at Mombasa with his staff on 11 December 1895 and
          began work on the island at once. By the end of February, 1,100 labourers had been engaged in India
          and sent out.
          <Ref to="curzon-1896" />
        </p>
        <p>
          Kenya Railways dates the beginning of construction to 30 May 1896.
          <Ref to="krc" /> When Patterson landed two years later, the railway&rsquo;s headquarters were at
          Kilindini, some three miles from the harbour of Mombasa, on the other side of the island.
          <Ref to="patterson" />
        </p>
        <p>
          Mombasa is an island, and the line had to leave it. The strait was crossed first by a temporary
          wooden bridge,
          <Ref to="lords-1898" /> and then by the permanent Salisbury Bridge, which cost £54,890.
          <Ref to="memoranda-1902" /> Plate-laying on the mainland began on 5 August 1896.
          <Ref to="whitehouse-1902" />
        </p>
        <p>
          From the strait the line climbs straight away. Mazeras, the station at mile 16,
          <Ref to="whitehouse-1902" /> is about 160 metres above the sea in the elevation data this map is
          drawn from.
          <Ref to="terrain" />
        </p>
      </>
    ),
  },
  {
    id: "hundred",
    from: "mazeras",
    to: "voi",
    zoom: 2.6,
    kicker: ["Mile 16 to 103", "1896 to 1897"],
    title: "The first hundred miles",
    body: (
      <>
        <p>
          This is the stretch Salisbury had called almost entirely waterless.
          <Ref to="salisbury-1896" /> The railhead reached Voi, 103 miles from the coast,
          <Ref to="hensman" /> in 1897.
          <Ref to="brode" />
        </p>
        <p>
          The line was being built heavier than first planned. Salisbury told the Lords that 50 lb rails had
          been substituted for 35 lb rails.
          <Ref to="lords-1896" /> The gauge is one metre.
          <Ref to="gauge-1899" /> The committee that planned the railway in 1895 had noted that India had
          thousands of miles of metre-gauge line, from which rolling stock could be had at short notice.
          <Ref to="committee-1895" />
        </p>
        <p>
          It was slow work. At the end of March 1898, almost two years after construction began, Lord
          Stanmore, pressing the government for papers, told the Lords that only 132 miles had been laid.
          <Ref to="lords-1898" />
        </p>
        <p>
          Patterson, who crossed it in 1898, called the Taru Desert &ldquo;a wilderness covered with poor
          scrub and stunted trees&rdquo;.
          <Ref to="patterson" />
        </p>
        <p>
          The men building the line were falling ill. Asked in the Commons about 1898, the Secretary of State
          for India said that at the most unhealthy season nearly ten per cent of the labourers were in
          hospital, and that deaths ran at about 16 per 1,000 a year on an average force of 12,800. He quoted
          a medical report: the prevailing diseases were &ldquo;malarial fever, diarrh&oelig;a, dysentery,
          liver complaint, scurvy, and ulcers&rdquo;.
          <Ref to="hamilton-1899" /> By February 1899, 14,283 labourers had been brought from India. Of them
          480 had died on the works and 1,015 had been invalided.
          <Ref to="commons-1899" />
        </p>
      </>
    ),
  },
  {
    id: "tsavo",
    from: "voi",
    to: "tsavo",
    zoom: 3,
    kicker: ["Mile 103 to 133", "March to December 1898"],
    title: "Nine months at the Tsavo",
    body: (
      <>
        <p>
          John Henry Patterson, an engineer, reached Mombasa on 1 March 1898. After nearly a week there he was
          sent up the line to Tsavo, about 132 miles from the coast, which the railhead had just then reached.
          The river had been crossed by a temporary bridge, and his principal work was to build the permanent
          one.
          <Ref to="patterson" />
        </p>
        <p>
          Then the lions came. The first victim Patterson names is Ungan Singh, a Sikh jemadar, &ldquo;seized
          in his tent during the night&rdquo;. Two lions, he wrote, &ldquo;for over nine months waged an
          intermittent warfare against the railway&rdquo;, and in December 1898 brought the works &ldquo;to a
          complete standstill for about three weeks&rdquo;.
          <Ref to="patterson" />
        </p>
        <p>
          Patterson shot the first lion on 9 December 1898 and the second on 29 December.
          <Ref to="yeakel-2009" />
        </p>
        <p>
          How many people they killed is not settled. In his book of 1907 Patterson counted &ldquo;no less
          than twenty-eight Indian coolies, in addition to scores of unfortunate African natives of whom no
          official record was kept&rdquo;.
          <Ref to="patterson" /> In a leaflet for the Field Museum in 1925 he put the figure at one hundred
          and thirty-five Indian and African workers.
          <Ref to="patterson-1925" /> An isotope study of the lions&rsquo; remains in 2009 estimated that the
          two had eaten about 35 people between them, and allowed that it could have been as few as 4 or as
          many as 72.
          <Ref to="yeakel-2009" />
        </p>
        <p>
          The lions are in Chicago. After Patterson lectured at the Field Museum in 1924 their skins were
          bought and presented to it,
          <Ref to="patterson-1925" /> and they are on display there.
          <Ref to="field-museum" />
        </p>
      </>
    ),
  },
  {
    id: "plains",
    from: "tsavo",
    to: "athi-river",
    zoom: 2.4,
    kicker: ["Mile 133 to the Athi", "March 1898 to May 1899"],
    title: "Across the plains",
    body: (
      <>
        <p>
          Past the Tsavo the country opens and the line climbs steadily. Kibwezi is at mile 195,
          <Ref to="whitehouse-1902" /> Makindu at mile 209.
          <Ref to="hensman" />
        </p>
        <p>
          The pace picked up. On 21 February 1899 the Commons heard that 260 miles were laid.
          <Ref to="gauge-1899" /> By the end of March it was 279, with 303 still to build.
          <Ref to="commons-1900" />
        </p>
        <p>
          Patterson, moving with the railhead, recorded it at Machakos Road, 276 miles from Mombasa, late that
          March; at the Stony Athi River on 24 April; and at the Athi River on 12 May 1899.
          <Ref to="patterson" />
        </p>
        <p>
          The railway crossed the country of the Kamba in a bad year. Patterson records &ldquo;a severe
          famine&rdquo; there, &ldquo;when hundreds of them died of starvation&rdquo;, and says that in those
          months they several times fell on isolated maintenance gangs for the food stored in their camps.
          <Ref to="patterson" />
        </p>
        <p>
          Lions stayed part of the line&rsquo;s story. On 6 June 1900, a year after the railhead had passed,
          Mr Ryall, the Superintendent of the Police, was killed by a lion that got into his inspection
          carriage at Kima, about 250 miles from Mombasa. His remains were found the next morning, a quarter
          of a mile away.
          <Ref to="patterson" />
        </p>
      </>
    ),
  },
  {
    id: "nairobi",
    from: "athi-river",
    to: "nairobi",
    zoom: 3,
    kicker: ["Mile 327", "30 May 1899"],
    title: "A depot on a bare plain",
    body: (
      <>
        <p>
          The railhead reached Nairobi on 30 May 1899, three years to the day after construction began.
          <Ref to={["hensman", "krc"]} /> Patterson&rsquo;s own account puts it a few days later, about 5
          June.
          <Ref to="patterson" />
        </p>
        <p>
          There was no town. Patterson called the place &ldquo;an absolutely bare plain&rdquo;.
          <Ref to="patterson" /> The railway&rsquo;s surveyor wrote that nobody was there until the railway
          arrived.
          <Ref to="whitehouse-1902" />
        </p>
        <p>
          It was chosen as the headquarters of the railway and the site of its workshops, as the nearest level
          plain to the middle of the line.
          <Ref to="hensman" /> It stands 327 miles from Mombasa and 5,450 feet (1,661 m) above the sea.
          <Ref to="britannica-nairobi" />
        </p>
        <p>
          The first buildings went up in 1899.
          <Ref to="britannica-nairobi" /> The works were finished by the end of May 1901.
          <Ref to="memoranda-1902" /> In 1907 Nairobi was chosen as the administrative capital of the
          protectorate.
          <Ref to="britannica-bea" />
        </p>
      </>
    ),
  },
  {
    id: "escarpment",
    from: "nairobi",
    to: "kijabe",
    zoom: 3,
    kicker: ["Mile 327 to the Rift", "1899 to 1900"],
    title: "Two thousand feet down",
    body: (
      <>
        <p>
          Beyond Nairobi the line climbs through Kikuyu, at mile 342, to the edge of the Rift Valley. The
          summit of the escarpment is 7,830 feet (2,387 m) above the sea, and the valley floor lies some 2,000
          feet below it.
          <Ref to="hensman" />
        </p>
        <p>
          So that the railhead could go on along the valley while a permanent way down was built, material was
          lowered on rope inclines. They were not in working order until May 1900.
          <Ref to="memoranda-1902" /> Lord Cranborne later described the place to the Commons as &ldquo;a
          formidable drop of 1,500 feet&rdquo;.
          <Ref to="cranborne-1902" />
        </p>
        <p>
          By 30 April 1900, 362 miles had been built and were open for traffic.
          <Ref to="brodrick-1900" />
        </p>
      </>
    ),
  },
  {
    id: "valley",
    from: "kijabe",
    to: "nakuru",
    zoom: 2.6,
    kicker: ["Mile 391 to 449", "1900"],
    title: "Along the valley floor",
    body: (
      <>
        <p>
          On the floor of the Rift the line runs north-west past the lakes. Naivasha, at mile 391,
          <Ref to="hensman" /> is 6,230 feet (1,899 m) above the sea.
          <Ref to="britannica-bea" /> The line reached Nakuru, at mile 449,
          <Ref to="hensman" /> in 1900.
          <Ref to="krc" />
        </p>
        <p>
          By now the railway was the work of a very large labour force, most of it from India. St John
          Brodrick told the Commons in April 1900 that of 16,000 men employed, 14,000 had had to be obtained
          from India.
          <Ref to="brodrick-1900" /> Lord Cranborne said later that all were Punjabi but for 350 from
          Kathiawar and Gujarat.
          <Ref to="cranborne-1902-labour" />
        </p>
        <p>
          A count on 31 March 1901 found 19,742 Indians and 2,606 Africans at work.
          <Ref to="kuczynski" /> African labourers, Cranborne said, were &ldquo;paid according to the amount
          of work done&rdquo;.
          <Ref to="cranborne-1902-pay" />
        </p>
      </>
    ),
  },
  {
    id: "mau",
    from: "nakuru",
    to: "fort-ternan",
    zoom: 2.6,
    kicker: ["Mile 449 to 536", "1900 to 1901"],
    title: "The highest rail",
    body: (
      <>
        <p>
          From Nakuru the line climbs again, on to the Mau. The summit is the highest point on the railway:
          8,321 feet (2,536 m) by the 1911 Britannica,
          <Ref to="britannica-bea" /> 8,320 feet at mile 490 by the railway&rsquo;s surveyor.
          <Ref to="whitehouse-1902" /> The elevation data behind this map reads 2,529 m for the ground there.
          <Ref to="terrain" />
        </p>
        <p>
          The way down to the lake is the harder side. On the map, the line gains about 680 m in the 70 km
          from Nakuru to the summit, and loses about 970 m in the next 72 km to Fort Ternan.
          <Ref to={["osm", "terrain"]} /> The Britannica calls it &ldquo;essentially a mountain line, with
          gradients of one in fifty and one in sixty&rdquo;.
          <Ref to="britannica-bea" />
        </p>
        <p>
          In his estimate of December 1899 the Chief Engineer allowed for twelve viaducts on the east side of
          the Mau and nineteen on the west.
          <Ref to="memoranda-1902" />
        </p>
        <p>
          The line did not cross empty country. The official handbook of 1906 speaks of &ldquo;punitive
          expeditions against turbulent tribes, notably against the people of Nandi and Kikuyu&rdquo;, and
          notes that during the Nandi expedition of 1900 some forty miles of telegraph wire were carried away
          and never recovered.
          <Ref to="handbook-1906" />
        </p>
        <p>
          The Nandi were led in these years by the orkoiyot Koitalel arap Samoei. On the morning of 19 October
          1905 he met a British officer, Richard Meinertzhagen, face to face.
          <Ref to="anderson-johnson" /> By the account of the National Museums of Kenya, the meeting had been
          called as a truce, Meinertzhagen came to it with eighty armed men, and Koitalel was shot as he went
          to shake hands.
          <Ref to="nmk-koitalel" />
        </p>
      </>
    ),
  },
  {
    id: "lake",
    from: "fort-ternan",
    to: "kisumu",
    zoom: 2.8,
    kicker: ["Mile 536 to 584", "20 December 1901"],
    title: "Port Florence",
    body: (
      <>
        <p>
          The rails were laid through to Lake Victoria on 20 December 1901, though for some distance on
          temporary deviations.
          <Ref to="memoranda-1902" /> The railway&rsquo;s surveyor puts the first locomotive at the lake a day
          earlier, on the 19th,
          <Ref to="whitehouse-1902" /> and the 1911 Britannica puts it on the 26th.
          <Ref to="britannica-bea" />
        </p>
        <p>
          The terminus was named Port Florence. It is Kisumu today. It stands 3,726 feet (1,136 m) above the
          sea, 582 miles from Mombasa by the surveyor&rsquo;s count,
          <Ref to="whitehouse-1902" /> 584 by the table of stations printed in 1909.
          <Ref to="hensman" />
        </p>
        <p>
          A steamer was waiting. The William Mackinnon had been carried up from the coast in some three
          thousand loads and put together on the shore.
          <Ref to="whitehouse-1902" />
        </p>
        <p>
          The line was not finished. Late in 1902 the rails were on their permanent formation only as far as
          mile 495,
          <Ref to="memoranda-1902" /> and the permanent way was practically complete by March 1903.
          <Ref to="britannica-bea" />
        </p>
      </>
    ),
  },
  {
    id: "after",
    from: "kisumu",
    to: "kisumu",
    zoom: 1,
    kicker: ["The whole line", "After 1901"],
    title: "What it cost, and what it became",
    body: (
      <>
        <p>
          The railway that was estimated at £2,240,000
          <Ref to="seely-1909" /> and voted £3,000,000
          <Ref to="commons-1896" /> cost about five and a half million. In December 1902 Cranborne told the
          Commons that &ldquo;it will have cost, in order to complete it, £5,550,000&rdquo;.
          <Ref to="cranborne-1902" />
        </p>
        <p>
          Winston Churchill rode the line in 1907. &ldquo;Projected solely as a political railway to reach
          Uganda, and to secure British predominance upon the Upper Nile,&rdquo; he wrote, &ldquo;it has
          already achieved a commercial value.&rdquo;
          <Ref to="churchill" />
        </p>
        <p>
          In 1926 its name was changed to Kenya and Uganda Railways, and in 1931 the line through to Kampala
          was opened. In 2017 passenger trains began running between Mombasa and Nairobi on a new
          standard-gauge railway.
          <Ref to="krc" />
        </p>
        <p>
          For the men who built it, the account is this. Of 31,983 labourers brought from India between 1896
          and 1901,
          <Ref to="kuczynski" /> 2,493 died, 6,454 were severely injured and about 6,724 stayed in East
          Africa.
          <Ref to="nrm" />
        </p>
        <p>
          For the country it crossed, the railway was the start of something else. From 1903 the protectorate
          promoted European settlement of the highlands, to make the railway pay.
          <Ref to="sorrenson" />
        </p>
      </>
    ),
  },
];
