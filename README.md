# Railhead

The Uganda Railway, laid again as you scroll. Between May 1896 and December 1901 a metre-gauge line was built from Mombasa to Lake Victoria, 584 miles across what is now Kenya. The page tells that in eleven chapters beside a relief map: the railhead moves up the line as the story does, a counter gives the mile it has reached, and a profile shows the height it has climbed. Every date and figure is quoted from a numbered source.

![The home page: the words From the sea to the lake, one rail at a time, beside a relief map of Kenya with the surveyed line dotted from Mombasa to Lake Victoria](docs/home.jpg)

## What is in it

- **The story.** Eleven chapters, from the vote in Parliament in 1896 to what the line cost and what it became: the island and the first miles, the Taru, nine months at the Tsavo, the plains, Nairobi, the escarpment, the Rift Valley, the Mau, the lake.
- **A map that follows it.** Shaded relief of the country between the coast and the lake, with the line drawn in two states: dotted where it is only surveyed, red where the rails are down. The view moves in on the railhead and out again at either end.
- **A mile counter and a profile.** The counter is fixed at the thirteen stations whose mileage is on record and runs between them. The profile is the ground along the whole line, filled as far as the railhead.
- **The ledger.** Eight figures, each with what it measures and where it comes from, including the three counts of the Tsavo dead.
- **Station by station.** A slider and a table of thirty stations to move the railhead by hand, with the date it arrived where a source gives one.
- **Sources.** Thirty-seven of them, numbered, and a note on what on the page is record and what is estimate.

![Part of the way through the story: the chapter on the Rift Valley escarpment, with the line laid in red from the coast to just past Kikuyu and the surveyed line dotted ahead of it](docs/story.jpg)

## How it is built

**The map is made once, by a script.** `scripts/build-data.ts` fetches the three OpenStreetMap relations for the metre-gauge line, joins their ways into one path from Mombasa station to the lake at Kisumu with a shortest-path search, and thins the result to about 650 points. It then reads Terrain Tiles for two things: the height of the ground every half kilometre along the line, and a hillshaded relief of the whole area, rendered pixel by pixel and saved as one WebP. What it writes is committed, so a normal build never needs the network.

**The mapped line has gaps, and the page says so.** The relations stop and start where one mapper's work meets another's. The script joins three breaks, the longest 1.4 km, with straight pieces, records them in the data, and the page prints the count. A test fails if a break is ever longer than 1.5 km.

**The drawing is one canvas over one image.** The relief is an `<img>` moved with a CSS transform; the line, the stations, the place names and the profile are redrawn on a canvas above it on each animation frame. `src/components/map-view.ts` holds all of it and knows nothing about React: it takes a target (how far the railhead has come, how close to look) and eases the camera towards it.

**Scrolling sets the target.** Each chapter runs between two stations. `src/components/story.tsx` finds which chapter is crossing a line on the screen and how far through it is, and turns that into a distance along the track. The numbers beside the map are written straight to the page, without a render.

**Miles are not converted from kilometres.** Today's track is not everywhere the line of 1901, so the counter is anchored at the stations whose mileage a source records and runs evenly between them (`src/lib/miles.ts`). The page says that between stations it is an estimate.

**The text is data too.** Chapters, ledger entries and stations cite sources by id, and the numbers on the page come from the order of `src/content/sources.ts`. Tests check that every chapter and ledger entry is cited, that every source is used, that every station mileage and date names its source, and that the chapters run from the coast to the lake without a gap.

**Motion** is switched off for visitors who ask for reduced motion: the map goes straight to where the story is instead of travelling there.

![Station by station: the whole line laid in red on the map at mile 584, beside the table of stations](docs/line.jpg)

## Running it

Requires Node 22.18 or later.

```bash
npm install
npm run dev
```

| Script              | What it does                                 |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Development server                           |
| `npm run build`     | Production build                             |
| `npm test`          | Unit tests (Vitest)                          |
| `npm run lint`      | ESLint                                       |
| `npm run typecheck` | Route types, then `tsc`                      |
| `npm run format`    | Prettier                                     |
| `npm run data`      | Rebuild the line, the heights and the relief |

`npm run data` needs the network the first time and `cwebp` on the path. Downloads are kept in `.cache/`, so a second run is offline.

## Layout

```
scripts/          the script that builds the line, the heights and the relief
src/data/         what the script writes
src/lib/          the projection, the line and its heights, the mile counter
src/content/      the chapters, the ledger, the stations, the places, the sources
src/components/   the map, the story, the station explorer, the page sections
src/app/          the page
tests/            unit tests
public/           the relief image
```

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Vitest.

## Sources

1. [House of Commons, 3 July 1896, "Uganda Railway [Consolidated Fund]". Hansard.](https://api.parliament.uk/historic-hansard/commons/1896/jul/03/uganda-railway-consolidated-fund)
2. [House of Lords, 14 August 1896, "Commission" (Royal Assent to the Uganda Railway Bill). Hansard.](https://api.parliament.uk/historic-hansard/lords/1896/aug/14/commission)
3. [House of Lords, 10 August 1896, "Uganda Railway Bill" (the Marquess of Salisbury). Hansard.](https://api.parliament.uk/historic-hansard/lords/1896/aug/10/uganda-railway-bill)
4. [House of Lords, 13 August 1896, "Uganda Railway Bill" (the Marquess of Salisbury). Hansard.](https://api.parliament.uk/historic-hansard/lords/1896/aug/13/uganda-railway-bill)
5. [House of Commons, 27 February 1896, "Uganda Railway" (George Curzon). Hansard.](https://api.parliament.uk/historic-hansard/commons/1896/feb/27/uganda-railway)
6. [House of Lords, 31 March 1898, "Uganda Protectorate" (Lord Stanmore). Hansard.](https://api.parliament.uk/historic-hansard/lords/1898/mar/31/uganda-protectorate)
7. [House of Commons, 21 February 1899, "Uganda Railway Gauge". Hansard.](https://api.parliament.uk/historic-hansard/commons/1899/feb/21/uganda-railway-gauge)
8. [House of Commons, 9 April 1900, "Uganda Railway". Hansard.](https://api.parliament.uk/historic-hansard/commons/1900/apr/09/uganda-railway)
9. [House of Commons, 30 April 1900, "Uganda Railway [Consolidated Fund]" (St John Brodrick; Henry Labouchere). Hansard.](https://api.parliament.uk/historic-hansard/commons/1900/apr/30/uganda-railway-consolidated-fund)
10. [House of Commons, 9 December 1902, "Uganda Railway [Grant]" (Viscount Cranborne). Hansard.](https://api.parliament.uk/historic-hansard/commons/1902/dec/09/uganda-railway-grant)
11. [House of Commons, 19 October 1909, "Uganda Railway (Cost of Construction)" (J. E. B. Seely). Hansard.](https://api.parliament.uk/historic-hansard/commons/1909/oct/19/uganda-railway-cost-of-construction)
12. [Memoranda relating to the Uganda Railway, 1902. Africa No. 5 (1902), Cd. 1389. London: HMSO.](https://archive.org/details/india.history.resource.106630) A parliamentary paper: the Foreign Office's and the Chief Engineer's own account.
13. [Report of the Committee appointed to consider the question of Railway Communication with Uganda. Africa No. 8 (1895), C. 7833. London: HMSO.](https://archive.org/details/reportofcommitte00ande)
14. [Commander B. Whitehouse, R.N., "To the Victoria Nyanza by the Uganda Railway". Scottish Geographical Magazine 18 (1902), pp. 169-180.](https://archive.org/details/scottishgeograph18scotuoft) Written by a member of the railway's survey staff.
15. [Lt-Col J. H. Patterson, The Man-Eaters of Tsavo and Other East African Adventures. London: Macmillan, 1907.](https://www.gutenberg.org/ebooks/3810) The bridge engineer's own account, written nine years after the events.
16. [Howard Hensman, "The Uganda Railway", in Engineering Wonders of the World, vol. 2 (1909), pp. 50-64.](https://archive.org/details/engineeringwonde02willuoft) Revised by Sir F. O'Callaghan, Managing Member of the Uganda Railway Committee. The mileages on this page are from its table of stations.
17. ["British East Africa", Encyclopaedia Britannica, 11th edition (1911).](https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/British_East_Africa)
18. ["Nairobi", Encyclopaedia Britannica, 11th edition (1911).](https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Nairobi)
19. [Winston Churchill, My African Journey. London: Hodder and Stoughton, 1908.](https://www.gutenberg.org/ebooks/43035)
20. [Heinrich Brode, British and German East Africa. London: Edward Arnold, 1911, p. 38.](https://archive.org/details/britishgermaneas00broduoft)
21. [Kenya Railways, "Important Dates In the Railway History".](https://krc.co.ke/?p=2890) The present operator's own timeline.
22. [House of Commons, 21 February 1899, "Uganda" (St John Brodrick). Hansard.](https://api.parliament.uk/historic-hansard/commons/1899/feb/21/uganda)
23. [House of Commons, 23 February 1899, "Indian Coolies on the Uganda Railway" (Lord George Hamilton). Hansard.](https://api.parliament.uk/historic-hansard/commons/1899/feb/23/indian-coolies-on-the-uganda-railway)
24. [House of Commons, 6 May 1902, "Indian Labourers in East Africa" (Viscount Cranborne). Hansard.](https://api.parliament.uk/historic-hansard/commons/1902/may/06/indian-labourers-in-east-africa)
25. [House of Commons, 18 December 1902, "Uganda Railway: Coolie and Native Labour" (Viscount Cranborne). Hansard.](https://api.parliament.uk/historic-hansard/commons/1902/dec/18/uganda-railway-coolie-and-native-labour)
26. ["The Uganda Railway", Truth, vol. XL, 30 July 1896.](https://archive.org/details/truth40unse) The verse as first printed.
27. [Handbook for East Africa, Uganda and Zanzibar, 1906. Mombasa, 1906.](https://archive.org/details/handbook-east-africa-uganda-zanzibar-1906) An official handbook of the protectorate.
28. [Lt-Col J. H. Patterson, The Man-Eating Lions of Tsavo. Zoology Leaflet 7. Chicago: Field Museum of Natural History, 1925.](https://archive.org/details/maneatinglionsof07patt)
29. [Justin D. Yeakel and others, "Cooperation and individuality among man-eating lions". Proceedings of the National Academy of Sciences, 10 November 2009.](https://pmc.ncbi.nlm.nih.gov/articles/PMC2776458/)
30. [Field Museum, "Tsavo Lions", 10 February 2018.](https://www.fieldmuseum.org/blog/tsavo-lions)
31. [R. R. Kuczynski, Demographic Survey of the British Colonial Empire, vol. II.](https://archive.org/details/in.ernet.dli.2015.275004) Takes its figures from the Final Report of the Uganda Railway Committee (Cd. 2164, 1904), which is not online.
32. [Sophie Vohra and William Law, "Beyond the ‘Lunatic Line’: Ugandan Asians and British Railways". National Railway Museum, York, 4 August 2022.](https://blog.railwaymuseum.org.uk/beyond-the-lunatic-line/)
33. [David M. Anderson and Douglas H. Johnson, eds, Revealing Prophets: Prophecy in Eastern African History. London: James Currey, 1995.](https://archive.org/details/revealingprophet0000unse) On loan from the Internet Archive; a free account is needed to read it.
34. [National Museums of Kenya, "Koitalel arap Samoei: the Mighty Prophet (Nandi community)". Shujaa Stories, 2019.](https://artsandculture.google.com/asset/koitalel-arap-samoei-the-mighty-prophet-nandi-community-shujaa-stories/JgFvVWQEpsYAfA)
35. [M. P. K. Sorrenson, Origins of European Settlement in Kenya. Nairobi: Oxford University Press, 1968.](https://archive.org/details/originsofeuropea0000sorr) On loan from the Internet Archive; a free account is needed to read it.
36. [OpenStreetMap contributors. The metre-gauge line as mapped: relations 1789208 (Mombasa to Nairobi), 20511946 (Nairobi to Nakuru) and 1903732 (Nakuru to Kisumu), and the stations along them. Open Database Licence.](https://www.openstreetmap.org/copyright) Where the line and the stations on the map come from.
37. [Terrain Tiles. Mapzen, hosted by the Registry of Open Data on AWS. SRTM data courtesy of the U.S. Geological Survey.](https://registry.opendata.aws/terrain-tiles/) Where the shaded relief and the heights along the line come from.

## Licence

The code is under the [MIT Licence](LICENSE). The line and the stations are from OpenStreetMap, © OpenStreetMap contributors, under the [Open Database Licence](https://www.openstreetmap.org/copyright). The relief and the heights are from [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/).
