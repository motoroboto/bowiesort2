const burialDatasetVersion = "0.1";
const burialDataset = (dataSet["burial"] = {
  name: "Burial Songs",
  artist: "Burial",
  versions: { [burialDatasetVersion]: {} },
});

burialDataset.versions[burialDatasetVersion].options = [
  {
    name: "Filter by Albums, EPs & Singles",
    key: "albums",
    tooltip: "Select which Burial releases to include.",
    checked: true,
    sub: [
      { name: "South London Boroughs", key: "SLB", checked: true },
      { name: "Burial", key: "BURIAL", checked: true },
      {
        name: "Distant Lights",
        key: "DISTANT",
        checked: true,
      },
      {
        name: "Ghost Hardware EP",
        key: "GHOST_EP",
        checked: true,
      },
      {
        name: "Archangel",
        key: "ARCHANGEL",
        checked: true,
      },
      { name: "Untrue", key: "UNTRUE", checked: true },
      {
        name: "Ghost Hardware",
        key: "GHOST_SINGLE",
        checked: true,
      },
      {
        name: "Moth / Wolf Cub (w/ Four Tet)",
        key: "MOTH_WOLF",
        checked: true,
      },
      {
        name: "Ego / Mirror (w/ Four Tet, Thom Yorke)",
        key: "EGO_MIRROR",
        checked: true,
      },
      { name: "Street Halo", key: "STREET_HALO", checked: true },
      {
        name: "Four Walls / Paradise Circus (w/ Massive Attack)",
        key: "FOUR_WALLS",
        checked: true,
      },
      { name: "Kindred", key: "KINDRED", checked: true },
      {
        name: "Nova (w/ Four Tet)",
        key: "NOVA",
        checked: true,
      },
      {
        name: "Truant / Rough Sleeper",
        key: "TRUANT",
        checked: true,
      },
      { name: "Rival Dealer", key: "RIVAL", checked: true },
      {
        name: "Temple Sleeper",
        key: "TEMPLE_SLEEPER",
        checked: true,
      },
      {
        name: "Sweetz (w/ Zomby)",
        key: "SWEETZ",
        checked: true,
      },
      {
        name: "Young Death / Nightmarket",
        key: "YOUNG_DEATH",
        checked: true,
      },
      {
        name: "Subtemple / Beachfires",
        key: "SUBTEMPLE",
        checked: true,
      },
      { name: "Rodent", key: "RODENT", checked: true },
      {
        name: "Pre Dawn / Indoors",
        key: "PRE_DAWN",
        checked: true,
      },
      {
        name: "Fog / Shrine (w/ The Bug)",
        key: "FOG_SHRINE",
        checked: true,
      },
      {
        name: "Claustro / State Forest",
        key: "CLAUSTRO",
        checked: true,
      },
      {
        name: "Dive / Rain (w/ The Bug)",
        key: "DIVE_RAIN",
        checked: true,
      },
      {
        name: "Her Revolution / His Rope (w/ Four Tet, Thom Yorke)",
        key: "HER_REVOLUTION",
        checked: true,
      },
      {
        name: "Chemz",
        key: "CHEMZ_SINGLE",
        checked: true,
      },
      {
        name: "Shock Power of Love (w/ Blackdown)",
        key: "SHOCK_POWER",
        checked: true,
      },
      {
        name: "Chemz / Dolphinz",
        key: "CHEMZ_DOLPHINZ",
        checked: true,
      },
      { name: "Antidawn", key: "ANTIDAWN", checked: true },
      { name: "Streetlands", key: "STREETLANDS", checked: true },
      {
        name: "Infirmary / Unknown Summer (w/ Kode9)",
        key: "UNKNOWN_SUMMER",
        checked: true,
      },
      {
        name: "Dreamfear / Boy Sent From Above",
        key: "DREAMFEAR",
        checked: true,
      },
      {
        name: "Phoneglow / Eyes Go Blank (w/ Kode9)",
        key: "PHONEGLOW",
        checked: true,
      },
      {
        name: "Comafields / Imaginary Festival",
        key: "COMAFIELDS",
        checked: true,
      },
      { name: "Shy Occult", key: "SHY_OCCULT", checked: true },
    ],
  },
];

burialDataset.versions[burialDatasetVersion].songData = [
  {
    album: "SLB",
    img: "../temp.gif",
    tracks: [
      "South London Boroughs",
      "Southern Comfort",
      "Broken Home",
      "Nite Train",
    ],
  },
  {
    album: "BURIAL",
    img: "../temp.gif",
    tracks: [
      "Untitled (Opening)",
      "Distant Lights",
      "Spaceape (w/ The Spaceape)",
      "Wounder",
      "Night Bus",
      "Southern Comfort",
      "U Hurt Me",
      "Gutted",
      "Forgive",
      "Broken Home",
      "Prayer",
      "Pirates",
      "Untitled (Closing)",
    ],
  },
  {
    album: "DISTANT",
    img: "../temp.gif",
    tracks: [
      "Distant Lights (w/ Kode9)",
      "Distant Lights",
      "Pirates",
      "Gutted",
    ],
  },
  {
    album: "GHOST_EP",
    img: "../temp.gif",
    tracks: ["Ghost Hardware", "Shutta", "Exit Woundz"],
  },
  {
    album: "ARCHANGEL",
    img: "../temp.gif",
    tracks: ["Archangel"],
  },
  {
    album: "UNTRUE",
    img: "../temp.gif",
    tracks: [
      "Untitled (Intro)",
      "Archangel",
      "Near Dark",
      "Ghost Hardware",
      "Endorphin",
      "Etched Headplate",
      "In McDonalds",
      "Untrue",
      "Shell of Light",
      "Dog Shelter",
      "Homeless",
      "UK",
      "Raver",
    ],
  },
  {
    album: "GHOST_SINGLE",
    img: "../temp.gif",
    tracks: ["Ghost Hardware"],
  },
  {
    album: "MOTH_WOLF",
    img: "../temp.gif",
    tracks: ["Moth (w/ Four Tet)", "Wolf Cub (w/ Four Tet)"],
  },
  {
    album: "EGO_MIRROR",
    img: "../temp.gif",
    tracks: [
      "Ego (w/ Four Tet, Thom Yorke)",
      "Mirror (w/ Four Tet, Thom Yorke)",
    ],
  },
  {
    album: "STREET_HALO",
    img: "../temp.gif",
    tracks: ["Street Halo", "NYC", "Stolen Dog"],
  },
  {
    album: "FOUR_WALLS",
    img: "../temp.gif",
    tracks: [
      "Four Walls (w/ Massive Attack, Hope Sandoval)",
      "Paradise Circus (w/ Massive Attack, Hope Sandoval)",
    ],
  },
  {
    album: "KINDRED",
    img: "../temp.gif",
    tracks: ["Kindred", "Loner", "Ashtray Wasp"],
  },
  {
    album: "NOVA",
    img: "../temp.gif",
    tracks: ["Nova (w/ Four Tet)"],
  },
  {
    album: "TRUANT",
    img: "../temp.gif",
    tracks: ["Truant", "Rough Sleeper"],
  },
  {
    album: "RIVAL",
    img: "../temp.gif",
    tracks: ["Rival Dealer", "Hiders", "Come Down to Us"],
  },
  {
    album: "TEMPLE_SLEEPER",
    img: "../temp.gif",
    tracks: ["Temple Sleeper"],
  },
  {
    album: "SWEETZ",
    img: "../temp.gif",
    tracks: ["Sweetz (w/ Zomby)"],
  },
  {
    album: "YOUNG_DEATH",
    img: "../temp.gif",
    tracks: ["Young Death", "Nightmarket"],
  },
  {
    album: "SUBTEMPLE",
    img: "../temp.gif",
    tracks: ["Subtemple", "Beachfires"],
  },
  {
    album: "RODENT",
    img: "../temp.gif",
    tracks: ["Rodent"],
  },
  {
    album: "PRE_DAWN",
    img: "../temp.gif",
    tracks: ["Pre Dawn", "Indoors"],
  },
  {
    album: "FOG_SHRINE",
    img: "../temp.gif",
    tracks: ["Fog (w/ The Bug)", "Shrine (w/ The Bug)"],
  },
  {
    album: "CLAUSTRO",
    img: "../temp.gif",
    tracks: ["Claustro", "State Forest"],
  },
  {
    album: "DIVE_RAIN",
    img: "../temp.gif",
    tracks: ["Dive (w/ The Bug)", "Rain (w/ The Bug)"],
  },
  {
    album: "HER_REVOLUTION",
    img: "../temp.gif",
    tracks: [
      "Her Revolution (w/ Four Tet, Thom Yorke)",
      "His Rope (w/ Four Tet, Thom Yorke)",
    ],
  },
  {
    album: "CHEMZ_SINGLE",
    img: "../temp.gif",
    tracks: ["Chemz"],
  },
  {
    album: "SHOCK_POWER",
    img: "../temp.gif",
    tracks: ["Dark Gethsemane", "Space Cadet"],
  },
  {
    album: "CHEMZ_DOLPHINZ",
    img: "../temp.gif",
    tracks: ["Chemz", "Dolphinz"],
  },
  {
    album: "ANTIDAWN",
    img: "../temp.gif",
    tracks: [
      "Strange Neighbourhood",
      "Antidawn",
      "Shadow Paradise",
      "New Love",
      "Upstairs Flat",
    ],
  },
  {
    album: "STREETLANDS",
    img: "../temp.gif",
    tracks: ["Hospital Chapel", "Streetlands", "Exokind"],
  },
  {
    album: "UNKNOWN_SUMMER",
    img: "../temp.gif",
    tracks: ["Unknown Summer"],
  },
  {
    album: "DREAMFEAR",
    img: "../temp.gif",
    tracks: ["Dreamfear", "Boy Sent From Above"],
  },
  {
    album: "PHONEGLOW",
    img: "../temp.gif",
    tracks: ["Phoneglow"],
  },
  {
    album: "COMAFIELDS",
    img: "../temp.gif",
    tracks: ["Comafields", "Imaginary Festival"],
  },
  {
    album: "SHY_OCCULT",
    img: "../temp.gif",
    tracks: ["Shy Occult", "Laters"],
  },
];
