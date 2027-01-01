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
    img: "Albums/slb.jpg",
    tracks: [
      "South London Boroughs",
      "Southern Comfort",
      "Broken Home",
      "Nite Train",
    ],
  },
  {
    album: "BURIAL",
    img: "Albums/burial.jpg",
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
    img: "Albums/distant.jpg",
    tracks: ["Distant Lights (Kode9 Remix)", "Pirates", "Gutted"],
  },
  {
    album: "GHOST_EP",
    img: "Albums/ghost_ep.jpg",
    tracks: ["Ghost Hardware", "Shutta", "Exit Woundz"],
  },
  {
    album: "UNTRUE",
    img: "Albums/untrue.jpg",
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
    album: "MOTH_WOLF",
    img: "Albums/moth_wolf.jpg",
    tracks: ["Moth (w/ Four Tet)", "Wolf Cub (w/ Four Tet)"],
  },
  {
    album: "EGO_MIRROR",
    img: "Albums/ego_mirror.jpg",
    tracks: [
      "Ego (w/ Four Tet, Thom Yorke)",
      "Mirror (w/ Four Tet, Thom Yorke)",
    ],
  },
  {
    album: "STREET_HALO",
    img: "Albums/street_halo.jpg",
    tracks: ["Street Halo", "NYC", "Stolen Dog"],
  },
  {
    album: "FOUR_WALLS",
    img: "Albums/four_walls.jpg",
    tracks: [
      "Four Walls (w/ Massive Attack, Hope Sandoval)",
      "Paradise Circus (w/ Massive Attack, Hope Sandoval)",
    ],
  },
  {
    album: "KINDRED",
    img: "Albums/kindred.jpg",
    tracks: ["Kindred", "Loner", "Ashtray Wasp"],
  },
  {
    album: "NOVA",
    img: "Albums/nova.jpg",
    tracks: ["Nova (w/ Four Tet)"],
  },
  {
    album: "TRUANT",
    img: "Albums/truant.jpg",
    tracks: ["Truant", "Rough Sleeper"],
  },
  {
    album: "RIVAL",
    img: "Albums/rival.jpg",
    tracks: ["Rival Dealer", "Hiders", "Come Down to Us"],
  },
  {
    album: "TEMPLE_SLEEPER",
    img: "Albums/temple_sleeper.jpg",
    tracks: ["Temple Sleeper"],
  },
  {
    album: "SWEETZ",
    img: "Albums/sweetz.jpg",
    tracks: ["Sweetz (w/ Zomby)"],
  },
  {
    album: "YOUNG_DEATH",
    img: "Albums/young_death.jpg",
    tracks: ["Young Death", "Nightmarket"],
  },
  {
    album: "SUBTEMPLE",
    img: "Albums/subtemple.jpg",
    tracks: ["Subtemple", "Beachfires"],
  },
  {
    album: "RODENT",
    img: "Albums/rodent.jpg",
    tracks: ["Rodent"],
  },
  {
    album: "PRE_DAWN",
    img: "Albums/pre_dawn.jpg",
    tracks: ["Pre Dawn", "Indoors"],
  },
  {
    album: "FOG_SHRINE",
    img: "Albums/fog_shrine.jpg",
    tracks: ["Fog (w/ The Bug)", "Shrine (w/ The Bug)"],
  },
  {
    album: "CLAUSTRO",
    img: "Albums/claustro.jpg",
    tracks: ["Claustro", "State Forest"],
  },
  {
    album: "DIVE_RAIN",
    img: "Albums/dive_rain.jpg",
    tracks: ["Dive (w/ The Bug)", "Rain (w/ The Bug)"],
  },
  {
    album: "HER_REVOLUTION",
    img: "Albums/her_revolution.jpg",
    tracks: [
      "Her Revolution (w/ Four Tet, Thom Yorke)",
      "His Rope (w/ Four Tet, Thom Yorke)",
    ],
  },
  {
    album: "CHEMZ_SINGLE",
    img: "Albums/chemz.jpg",
    tracks: ["Chemz"],
  },
  {
    album: "SHOCK_POWER",
    img: "Albums/shock_power.jpg",
    tracks: ["Dark Gethsemane", "Space Cadet"],
  },
  {
    album: "CHEMZ_DOLPHINZ",
    img: "Albums/chemz_dolphinz.jpg",
    tracks: ["Chemz", "Dolphinz"],
  },
  {
    album: "ANTIDAWN",
    img: "Albums/antidawn.jpg",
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
    img: "Albums/streetlands.jpg",
    tracks: ["Hospital Chapel", "Streetlands", "Exokind"],
  },
  {
    album: "UNKNOWN_SUMMER",
    img: "Albums/unknown_summer.jpg",
    tracks: ["Unknown Summer"],
  },
  {
    album: "DREAMFEAR",
    img: "Albums/dreamfear.jpg",
    tracks: ["Dreamfear", "Boy Sent From Above"],
  },
  {
    album: "PHONEGLOW",
    img: "Albums/phoneglow.jpg",
    tracks: ["Phoneglow"],
  },
  {
    album: "COMAFIELDS",
    img: "Albums/comafields.jpg",
    tracks: ["Comafields", "Imaginary Festival"],
  },
  {
    album: "SHY_OCCULT",
    img: "Albums/shy_occult.jpg",
    tracks: ["Shy Occult", "Laters"],
  },
];
