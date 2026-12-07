export interface Source {
  id: string;
  /** The citation as it is printed in the list. */
  text: string;
  url: string;
  /** What kind of witness this is, printed after the citation where it matters. */
  note?: string;
}

/** Everything the page states is taken from one of these. The order here is the numbering on the page. */
export const SOURCES: Source[] = [
  {
    id: "commons-1896",
    text: 'House of Commons, 3 July 1896, "Uganda Railway [Consolidated Fund]". Hansard.',
    url: "https://api.parliament.uk/historic-hansard/commons/1896/jul/03/uganda-railway-consolidated-fund",
  },
  {
    id: "assent-1896",
    text: 'House of Lords, 14 August 1896, "Commission" (Royal Assent to the Uganda Railway Bill). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/lords/1896/aug/14/commission",
  },
  {
    id: "salisbury-1896",
    text: 'House of Lords, 10 August 1896, "Uganda Railway Bill" (the Marquess of Salisbury). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/lords/1896/aug/10/uganda-railway-bill",
  },
  {
    id: "lords-1896",
    text: 'House of Lords, 13 August 1896, "Uganda Railway Bill" (the Marquess of Salisbury). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/lords/1896/aug/13/uganda-railway-bill",
  },
  {
    id: "curzon-1896",
    text: 'House of Commons, 27 February 1896, "Uganda Railway" (George Curzon). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/commons/1896/feb/27/uganda-railway",
  },
  {
    id: "lords-1898",
    text: 'House of Lords, 31 March 1898, "Uganda Protectorate" (Lord Stanmore). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/lords/1898/mar/31/uganda-protectorate",
  },
  {
    id: "gauge-1899",
    text: 'House of Commons, 21 February 1899, "Uganda Railway Gauge". Hansard.',
    url: "https://api.parliament.uk/historic-hansard/commons/1899/feb/21/uganda-railway-gauge",
  },
  {
    id: "commons-1900",
    text: 'House of Commons, 9 April 1900, "Uganda Railway". Hansard.',
    url: "https://api.parliament.uk/historic-hansard/commons/1900/apr/09/uganda-railway",
  },
  {
    id: "brodrick-1900",
    text: 'House of Commons, 30 April 1900, "Uganda Railway [Consolidated Fund]" (St John Brodrick; Henry Labouchere). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/commons/1900/apr/30/uganda-railway-consolidated-fund",
  },
  {
    id: "cranborne-1902",
    text: 'House of Commons, 9 December 1902, "Uganda Railway [Grant]" (Viscount Cranborne). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/commons/1902/dec/09/uganda-railway-grant",
  },
  {
    id: "seely-1909",
    text: 'House of Commons, 19 October 1909, "Uganda Railway (Cost of Construction)" (J. E. B. Seely). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/commons/1909/oct/19/uganda-railway-cost-of-construction",
  },
  {
    id: "memoranda-1902",
    text: "Memoranda relating to the Uganda Railway, 1902. Africa No. 5 (1902), Cd. 1389. London: HMSO.",
    url: "https://archive.org/details/india.history.resource.106630",
    note: "A parliamentary paper: the Foreign Office's and the Chief Engineer's own account.",
  },
  {
    id: "committee-1895",
    text: "Report of the Committee appointed to consider the question of Railway Communication with Uganda. Africa No. 8 (1895), C. 7833. London: HMSO.",
    url: "https://archive.org/details/reportofcommitte00ande",
  },
  {
    id: "whitehouse-1902",
    text: 'Commander B. Whitehouse, R.N., "To the Victoria Nyanza by the Uganda Railway". Scottish Geographical Magazine 18 (1902), pp. 169-180.',
    url: "https://archive.org/details/scottishgeograph18scotuoft",
    note: "Written by a member of the railway's survey staff.",
  },
  {
    id: "patterson",
    text: "Lt-Col J. H. Patterson, The Man-Eaters of Tsavo and Other East African Adventures. London: Macmillan, 1907.",
    url: "https://www.gutenberg.org/ebooks/3810",
    note: "The bridge engineer's own account, written nine years after the events.",
  },
  {
    id: "hensman",
    text: 'Howard Hensman, "The Uganda Railway", in Engineering Wonders of the World, vol. 2 (1909), pp. 50-64.',
    url: "https://archive.org/details/engineeringwonde02willuoft",
    note: "Revised by Sir F. O'Callaghan, Managing Member of the Uganda Railway Committee. The mileages on this page are from its table of stations.",
  },
  {
    id: "britannica-bea",
    text: '"British East Africa", Encyclopaedia Britannica, 11th edition (1911).',
    url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/British_East_Africa",
  },
  {
    id: "britannica-nairobi",
    text: '"Nairobi", Encyclopaedia Britannica, 11th edition (1911).',
    url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Nairobi",
  },
  {
    id: "churchill",
    text: "Winston Churchill, My African Journey. London: Hodder and Stoughton, 1908.",
    url: "https://www.gutenberg.org/ebooks/43035",
  },
  {
    id: "brode",
    text: "Heinrich Brode, British and German East Africa. London: Edward Arnold, 1911, p. 38.",
    url: "https://archive.org/details/britishgermaneas00broduoft",
  },
  {
    id: "krc",
    text: 'Kenya Railways, "Important Dates In the Railway History".',
    url: "https://krc.co.ke/?p=2890",
    note: "The present operator's own timeline.",
  },
  {
    id: "commons-1899",
    text: 'House of Commons, 21 February 1899, "Uganda" (St John Brodrick). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/commons/1899/feb/21/uganda",
  },
  {
    id: "hamilton-1899",
    text: 'House of Commons, 23 February 1899, "Indian Coolies on the Uganda Railway" (Lord George Hamilton). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/commons/1899/feb/23/indian-coolies-on-the-uganda-railway",
  },
  {
    id: "cranborne-1902-labour",
    text: 'House of Commons, 6 May 1902, "Indian Labourers in East Africa" (Viscount Cranborne). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/commons/1902/may/06/indian-labourers-in-east-africa",
  },
  {
    id: "cranborne-1902-pay",
    text: 'House of Commons, 18 December 1902, "Uganda Railway: Coolie and Native Labour" (Viscount Cranborne). Hansard.',
    url: "https://api.parliament.uk/historic-hansard/commons/1902/dec/18/uganda-railway-coolie-and-native-labour",
  },
  {
    id: "truth-1896",
    text: '"The Uganda Railway", Truth, vol. XL, 30 July 1896.',
    url: "https://archive.org/details/truth40unse",
    note: "The verse as first printed.",
  },
  {
    id: "handbook-1906",
    text: "Handbook for East Africa, Uganda and Zanzibar, 1906. Mombasa, 1906.",
    url: "https://archive.org/details/handbook-east-africa-uganda-zanzibar-1906",
    note: "An official handbook of the protectorate.",
  },
  {
    id: "patterson-1925",
    text: "Lt-Col J. H. Patterson, The Man-Eating Lions of Tsavo. Zoology Leaflet 7. Chicago: Field Museum of Natural History, 1925.",
    url: "https://archive.org/details/maneatinglionsof07patt",
  },
  {
    id: "yeakel-2009",
    text: 'Justin D. Yeakel and others, "Cooperation and individuality among man-eating lions". Proceedings of the National Academy of Sciences, 10 November 2009.',
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2776458/",
  },
  {
    id: "field-museum",
    text: 'Field Museum, "Tsavo Lions", 10 February 2018.',
    url: "https://www.fieldmuseum.org/blog/tsavo-lions",
  },
  {
    id: "kuczynski",
    text: "R. R. Kuczynski, Demographic Survey of the British Colonial Empire, vol. II.",
    url: "https://archive.org/details/in.ernet.dli.2015.275004",
    note: "Takes its figures from the Final Report of the Uganda Railway Committee (Cd. 2164, 1904), which is not online.",
  },
  {
    id: "nrm",
    text: 'Sophie Vohra and William Law, "Beyond the ‘Lunatic Line’: Ugandan Asians and British Railways". National Railway Museum, York, 4 August 2022.',
    url: "https://blog.railwaymuseum.org.uk/beyond-the-lunatic-line/",
  },
  {
    id: "anderson-johnson",
    text: "David M. Anderson and Douglas H. Johnson, eds, Revealing Prophets: Prophecy in Eastern African History. London: James Currey, 1995.",
    url: "https://archive.org/details/revealingprophet0000unse",
    note: "On loan from the Internet Archive; a free account is needed to read it.",
  },
  {
    id: "nmk-koitalel",
    text: 'National Museums of Kenya, "Koitalel arap Samoei: the Mighty Prophet (Nandi community)". Shujaa Stories, 2019.',
    url: "https://artsandculture.google.com/asset/koitalel-arap-samoei-the-mighty-prophet-nandi-community-shujaa-stories/JgFvVWQEpsYAfA",
  },
  {
    id: "sorrenson",
    text: "M. P. K. Sorrenson, Origins of European Settlement in Kenya. Nairobi: Oxford University Press, 1968.",
    url: "https://archive.org/details/originsofeuropea0000sorr",
    note: "On loan from the Internet Archive; a free account is needed to read it.",
  },
  {
    id: "osm",
    text: "OpenStreetMap contributors. The metre-gauge line as mapped: relations 1789208 (Mombasa to Nairobi), 20511946 (Nairobi to Nakuru) and 1903732 (Nakuru to Kisumu), and the stations along them. Open Database Licence.",
    url: "https://www.openstreetmap.org/copyright",
    note: "Where the line and the stations on the map come from.",
  },
  {
    id: "terrain",
    text: "Terrain Tiles. Mapzen, hosted by the Registry of Open Data on AWS. SRTM data courtesy of the U.S. Geological Survey.",
    url: "https://registry.opendata.aws/terrain-tiles/",
    note: "Where the shaded relief and the heights along the line come from.",
  },
];
