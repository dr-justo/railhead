import { CHAPTERS } from "@/content/chapters";
import { LEDGER } from "@/content/ledger";
import { PLACES } from "@/content/places";
import { SOURCES } from "@/content/sources";
import { STATIONS } from "@/content/stations";
import { GAPS_KM, PLACED, TOTAL_KM, toMiles } from "@/lib/line";
import { MILE_ANCHORS } from "@/lib/miles";
import { SITE } from "@/lib/site";

import { Explorer } from "./explorer";
import { Ref } from "./ref";
import { Story } from "./story";

const stations = STATIONS.map((station) => ({
  id: station.id,
  name: station.name,
  then: station.then,
  label: station.then ?? station.name,
  km: PLACED[station.id].km,
  ground: PLACED[station.id].ground,
  tier: (station.major ? 1 : 2) as 1 | 2,
  side: station.side,
  reached: station.reached,
  status: station.status,
}));

const km = (id: string) => PLACED[id].km;

export function Tale() {
  const spans = [
    { from: 0, to: 0, zoom: 1 },
    ...CHAPTERS.map((chapter) => ({ from: km(chapter.from), to: km(chapter.to), zoom: chapter.zoom })),
  ];
  return (
    <Story
      spans={spans}
      stations={stations}
      places={PLACES}
      miles={MILE_ANCHORS}
      label="Relief map of the country between Mombasa and Lake Victoria. As the story is read, the railway is drawn across it from the coast, as far as the story has reached."
    >
      <header className="masthead">
        <a className="masthead-name" href="#top">
          {SITE.name}
        </a>
        <nav aria-label="Sections">
          <a href="#ledger">Ledger</a>
          <a href="#line">The line</a>
          <a href="#sources">Sources</a>
        </nav>
      </header>
      <section id="top" data-chapter className="chapter chapter-opening">
        <p className="label" style={{ color: "var(--rail)" }}>
          The Uganda Railway, 1896 to 1901
        </p>
        <h1 style={{ marginTop: "1rem" }}>
          From the sea to the lake, <em>one rail at a time.</em>
        </h1>
        <p className="standfirst">
          Between May 1896 and December 1901 a railway was laid from Mombasa to Lake Victoria, 584 miles
          across what is now Kenya.
          <Ref to={["hensman", "memoranda-1902"]} /> Scroll, and the line is laid again across the country it
          crossed. Every date and figure here is taken from the record, and the sources are numbered.
        </p>
        <p className="cue label">Scroll to lay the line</p>
      </section>
      {CHAPTERS.map((chapter) => (
        <section key={chapter.id} id={chapter.id} data-chapter className="chapter">
          <p className="chapter-kicker label">
            <span>{chapter.kicker[0]}</span>
            <span>{chapter.kicker[1]}</span>
          </p>
          <h2>{chapter.title}</h2>
          {chapter.body}
        </section>
      ))}
    </Story>
  );
}

export function Ledger() {
  return (
    <section id="ledger" className="band band-dark">
      <div className="wrap">
        <div className="band-head">
          <p className="label">The ledger</p>
          <h2>The railway in figures</h2>
          <p>
            The numbers most often quoted about the line, each with where it comes from. Where the sources
            give different figures, both are here.
          </p>
        </div>
        <div className="ledger">
          {LEDGER.map((entry) => (
            <div key={entry.unit} className="entry">
              <p className="entry-number">{entry.number}</p>
              <p className="entry-unit label">{entry.unit}</p>
              <p>{entry.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Line() {
  return (
    <section id="line" className="band">
      <div className="wrap">
        <div className="band-head">
          <p className="label">The line</p>
          <h2>Station by station</h2>
          <p>
            Move the railhead yourself, or pick a station. Distances are along the track as it is mapped
            today; heights are read from open elevation data.
            <Ref to={["osm", "terrain"]} />
          </p>
        </div>
        <Explorer stations={stations} places={PLACES} miles={MILE_ANCHORS} />
        <p className="footnote">
          A date is given only where a source of the time, or the railway itself, records when the railhead
          arrived. The sources for each are in the story above.
        </p>
      </div>
    </section>
  );
}

export function Sources() {
  const longest = Math.max(...GAPS_KM);
  return (
    <section id="sources" className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="band-head">
          <p className="label">Sources</p>
          <h2>Where every figure comes from</h2>
        </div>
        <div className="sources">
          <ol className="source-list">
            {SOURCES.map((source, i) => (
              <li key={source.id} id={`source-${i + 1}`}>
                <span>
                  <a href={source.url} rel="noreferrer">
                    {source.text}
                  </a>
                  {source.note && <> {source.note}</>}
                </span>
              </li>
            ))}
          </ol>
          <div className="real prose">
            <h3>What is real here</h3>
            <p>
              The dates, mileages, heights and sums in the story are quoted from the sources listed, most of
              them written at the time: debates in Parliament, two parliamentary papers, and accounts by men
              who worked on the line. Where two sources disagree, the page gives both.
            </p>
            <p>
              The line on the map is the metre-gauge track as OpenStreetMap has it today,{" "}
              {Math.round(TOTAL_KM)} km ({Math.round(toMiles(TOTAL_KM))} miles) from Mombasa station to the
              lake at Kisumu. It is not everywhere the line of 1901: the distances between stations on
              today&rsquo;s track do not all match the 1909 table, so the track, the stations, or both have
              moved since. The mapped track had {GAPS_KM.length} short breaks, the longest{" "}
              {longest.toFixed(1)} km, which are joined here with straight pieces.
            </p>
            <p>
              The mile counter does not convert kilometres. It is fixed at each station whose mileage is on
              record and runs evenly between them, so between stations it is an estimate.
            </p>
            <p>
              Heights marked in metres on the profile and in the table are read from elevation data for the
              ground beside the track, smoothed over 2.5 km. They are not surveyed rail levels.
            </p>
            <p>
              The sources are British and official, or written by the builders. They record what the railway
              cost its makers far better than what it cost the people whose land it crossed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <p>{SITE.name}. The Uganda Railway, Mombasa to Lake Victoria, 1896 to 1901.</p>
        <p>Map data from OpenStreetMap contributors. Elevation from Terrain Tiles.</p>
      </div>
    </footer>
  );
}
