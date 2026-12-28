const davidBowieDatasetVersion = "2025-11-30";
const davidBowieDataset = (dataSet["david-bowie"] = {
  name: "David Bowie Songs",
  artist: "David Bowie",
  versions: { [davidBowieDatasetVersion]: {} },
});

davidBowieDataset.versions[davidBowieDatasetVersion].options = [
  {
    name: "Filter by Albums",
    key: "albums",
    tooltip: "Check this to restrict to certain albums.",
    checked: true,
    sub: [
      { name: "David Bowie (1967)", key: "DB1", checked: true },
      { name: "David Bowie (1969)", tooltip: "aka Space Oddity", key: "DB2" },
      { name: "The Man Who Sold the World", key: "TMWStW" },
      { name: "Hunky Dory", key: "HD" },
      {
        name: "Ziggy Stardust",
        tooltip:
          "aka The Rise and Fall of Ziggy Stardust and the Spiders From Mars",
        key: "ZS",
      },
      { name: "Aladdin Sane", key: "AS" },
      { name: "Pin Ups", key: "PU" },
      { name: "Diamond Dogs", key: "DD" },
      { name: "Young Americans", key: "YA" },
      { name: "Station to Station", key: "StS" },
      { name: "Low", key: "Low" },
      { name: "&#34;Heroes&#34;", key: "Heroes" },
      { name: "Lodger", key: "Lodger" },
      { name: "Scary Monsters", tooltip: "...and Super Creeps", key: "SMaSC" },
      { name: "Let's Dance", key: "Dance" },
      { name: "Tonight", key: "Tonight" },
      { name: "Never Let Me Down", key: "NLMD" },
      { name: "Black Tie White Noise", key: "BTWN" },
      { name: "The Buddha of Suburbia", key: "TBoS" },
      {
        name: "1. Outside",
        tooltip: "aka 1. Outside (The Nathan Adler Diaries- A Hyper Cycle)",
        key: "Outside",
      },
      { name: "Earthling", key: "Earthling" },
      { name: "'hours...'", key: "hours" },
      { name: "Heathen", key: "Heathen" },
      { name: "Reality", key: "Reality" },
      { name: "The Next Day", key: "TND" },
      { name: "★", key: "blackstar" },
    ],
  },
  {
    name: "Expanded Releases",
    key: "expanded",
    tooltip: "Check these to include non-mainline releases.",
    checked: true,
    sub: [
      { name: "Early Pre-Album Tracks", key: "PAT", checked: false },
      { name: "The Gouster", key: "Gouster", checked: false },
      { name: "Baal EP", key: "baal", checked: false },
      { name: "Labyrinth", key: "Labyrinth", checked: false },
      { name: "Tin Machine", key: "TM", checked: false },
      { name: "Tin Machine II", key: "TMII", checked: false },
      { name: "The Leon Suites", key: "Leon", checked: false },
      { name: "The Nomad Soul", key: "Nomad", checked: false },
      { name: "Toy", key: "Toy", checked: false },
      { name: "Never Let Me Down (2018)", key: "NLMD18", checked: false },
      { name: "The Next Day Extra EP", key: "TNDEE", checked: false },
    ],
  },
  {
    name: "Remove Album Bonus Tracks",
    key: "bonus",
    tooltip:
      "This will toggle inclusion of all bonus tracks for any selected albums",
    checked: true,
  },
  {
    name: "Remove Covers",
    key: "cover",
    tooltip: "Check this to remove all covers.",
    checked: false,
  },
  {
    name: "Remove Instrumentals",
    key: "instrumental",
    tooltip: "Check this to remove all instrumentals.",
    checked: false,
  },
];

davidBowieDataset.versions[davidBowieDatasetVersion].songData = [
  {
    "expanded": "PAT",
    "tracks": [
      {
        "name": "Liza Jane",
        "img": "Expanded Releases/lj.jpg",
        "opts": {
          "cover": true
        }
      },
      {
        "name": "Louie, Louie Go Home",
        "img": "Expanded Releases/lj.jpg",
        "opts": {
          "cover": true
        }
      },
      {
        "name": "Baby Loves That Way",
        "img": "Expanded Releases/bltw.jpg"
      },
      {
        "name": "You've Got A Habit of Leaving",
        "img": "Expanded Releases/ygahol.jpg"
      },
      {
        "name": "I Pity the Fool",
        "img": "Expanded Releases/iptf.jpg",
        "opts": {
          "cover": true
        }
      },
      {
        "name": "Can't Help Thinking About Me",
        "img": "Expanded Releases/chtam.jpg"
      },
      {
        "name": "And I Say To Myself",
        "img": "Expanded Releases/chtam.jpg"
      },
      {
        "name": "Do Anything You Say",
        "img": "Expanded Releases/days.jpg"
      },
      {
        "name": "Good Morning Girl",
        "img": "Expanded Releases/gmg.jpg"
      },
      {
        "name": "I Dig Everyhing",
        "img": "Expanded Releases/ide.jpg"
      },
      {
        "name": "I'm Not Losing Sleep",
        "img": "Expanded Releases/inls.jpg"
      },
      {
        "name": "The London Boys",
        "img": "Expanded Releases/tlb.jpg"
      },
      {
        "name": "Did You Ever Have a Dream",
        "img": "Expanded Releases/dyehad.jpg"
      },
      {
        "name": "The Laughing Gnome",
        "img": "Expanded Releases/gnome.jpg"
      },
      {
        "name": "The Gospel According to Tony Day",
        "img": "Expanded Releases/gnome.jpg"
      }
    ]
  },
  {
    "album": "DB1",
    "img": "Albums/db1.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Uncle Arthur",
      "Sell Me A Coat",
      "Rubber Band",
      "Love You Till Tuesday",
      "There Is A Happy Land",
      "We Are Hungry Men",
      "When I Live My Dream",
      "Little Bombardier",
      "Silly Boy Blue",
      "Come and Buy My Toys",
      "Join the Gang",
      "She's Got Medals",
      "Maid of Bond Street",
      "Please Mr. Gravedigger"
    ]
  },
  {
    "album": "DB2",
    "img": "Albums/db1.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      {
        "name": "Space Oddity",
        "img": "Albums/db2.jpg"
      },
      "Unwashed and Somewhat Slightly Dazed",
      "Letter to Hermione",
      "Cygnet Committee",
      "Janine",
      "An Occassional Dream",
      "The Wild Eyed Boy From Freecloud",
      "God Knows I'm Good",
      "Memory of a Free Festival",
      {
        "name": "Conversation Piece",
        "opts": {
          "bonus": true
        }
      }
    ]
  },
  {
    "album": "TMWStW",
    "img": "Albums/tmwstw.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "The Width of A Circle",
      "All the Madmen",
      "Black Country Rock",
      "After All",
      "Running Gun Blues",
      "Saviour Machine",
      "She Shook Me Cold",
      "The Man Who Sold the World",
      "The Supermen"
    ]
  },
  {
    "album": "HD",
    "img": "Albums/hd.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Changes",
      "Oh! You Pretty Things",
      "Eight Line Poem",
      "Life On Mars?",
      "Kooks",
      "Quicksand",
      {
        "name": "Fill Your Heart",
        "opts": {
          "cover": true
        }
      },
      "Andy Warhol",
      "Song For Bob Dylan",
      "Queen Bitch",
      "The Bewlay Brothers"
    ]
  },
  {
    "album": "ZS",
    "img": "Albums/zs.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Five Years",
      "Soul Love",
      "Moonage Daydream",
      "Starman",
      {
        "name": "It Ain't Easy",
        "opts": {
          "cover": true
        }
      },
      "Lady Stardust",
      "Star",
      "Hang On To Yourself",
      "Ziggy Stardust",
      "Suffragette City",
      "Rock 'n' Roll Suicide",
      {
        "name": "Velvet Goldmine",
        "opts": {
          "bonus": true
        }
      }
    ]
  },
  {
    "album": "AS",
    "img": "Albums/as.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Watch That Man",
      "Aladdin Sane (1913-1938-197?)",
      "Drive-In Saturday",
      "Panic in Detroit",
      "Cracked Actor",
      "Time",
      "The Prettiest Star",
      {
        "name": "Let's Spend The Night Together",
        "opts": {
          "cover": true
        }
      },
      "The Jean Genie",
      "Lady Grinning Soul"
    ]
  },
  {
    "album": "PU",
    "img": "Albums/pinups.jpg",
    "opts": {
      "expanded": [],
      "cover": true
    },
    "tracks": [
      "Rosalyn",
      "Here Comes the Night",
      "I Wish You Would",
      "See Emily Play",
      "Everything's Alright",
      "I Can't Explain",
      "Friday On My Mind",
      "Sorrow",
      "Don't Bring Me Down",
      "Shapes of Things",
      "Anyway, Anyhow, Anywhere",
      "Where Have All the Good Times Gone",
      {
        "name": "Growin' Up",
        "opts": {
          "bonus": true
        }
      },
      {
        "name": "Port of Amsterdam",
        "opts": {
          "bonus": true
        }
      }
    ]
  },
  {
    "album": "DD",
    "img": "Albums/dd.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Future Legend",
      "Diamond Dogs",
      "Sweet Thing",
      "Candidate",
      "Sweet Thing (Reprise)",
      "Rebel Rebel",
      "Rock 'n' Roll With Me",
      "We Are The Dead",
      "1984",
      "Big Brother",
      {
        "name": "1984/Dodo",
        "opts": {
          "bonus": true
        }
      },
      "Chant of the Ever Circling Skeletal Family"
    ]
  },
  {
    "album": "YA",
    "img": "Albums/ya.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Young Americans",
      "Win",
      "Fascination",
      "Right",
      "Somebody Up There Likes Me",
      {
        "name": "Across the Universe",
        "opts": {
          "cover": true
        }
      },
      "Can You Hear Me",
      "Fame"
    ]
  },
  {
    "expanded": "Gouster",
    "img": "Expanded Releases/gouster.jpg",
    "tracks": [
      "John, I'm Only Dancing (Again)",
      "It's Gonna Be Me",
      "Who Can I Be Now?",
      "Can You Hear Me (Gouster Version)",
      "Right (Gouster Version)"
    ]
  },
  {
    "album": "StS",
    "img": "Albums/sts.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Station to Station",
      "Golden Years",
      "Word On A Wing",
      "TVC15",
      "Stay",
      {
        "name": "Wild Is The Wind",
        "opts": {
          "cover": true
        }
      }
    ]
  },
  {
    "album": "Low",
    "img": "Albums/low.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      {
        "name": "Speed of Life",
        "opts": {
          "instrumental": true
        }
      },
      "Breaking Glass",
      "What In The World",
      "Sound and Vision",
      "Always Crashing In the Same Car",
      "Be My Wife",
      {
        "name": "A New Career In A New Town",
        "opts": {
          "instrumental": true
        }
      },
      {
        "name": "Warszawa",
        "opts": {
          "instrumental": true
        }
      },
      {
        "name": "Art Decade",
        "opts": {
          "instrumental": true
        }
      },
      {
        "name": "Weeping Wall",
        "opts": {
          "instrumental": true
        }
      },
      {
        "name": "Subterraneans",
        "opts": {
          "instrumental": true
        }
      }
    ]
  },
  {
    "album": "Heroes",
    "img": "Albums/heroes.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Beauty and the Beast",
      "Joe the Lion",
      "''Heroes''",
      "Sons of the Silent Age",
      "Blackout",
      {
        "name": "V-2 Schneider",
        "opts": {
          "instrumental": true
        }
      },
      {
        "name": "Sense of Doubt",
        "opts": {
          "instrumental": true
        }
      },
      {
        "name": "Moss Garden",
        "opts": {
          "instrumental": true
        }
      },
      {
        "name": "Neuköln",
        "opts": {
          "instrumental": true
        }
      },
      "The Secret Life of Arabia",
      {
        "name": "Abdulmajid",
        "opts": {
          "bonus": true
        }
      }
    ]
  },
  {
    "album": "Lodger",
    "img": "Albums/lodger.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Fantastic Voyage",
      "African Night Fright",
      "Move On",
      "Yassassin (Turkish for ''Long Live'')",
      "Red Sails",
      "D.J.",
      "Look Back In Anger",
      "Boys Keep Swinging",
      "Repetition",
      "Red Money",
      {
        "name": "I Pray, Olé",
        "opts": {
          "bonus": true
        }
      }
    ]
  },
  {
    "album": "SMaSC",
    "img": "Albums/smasc.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "It's No Game (No. 1)",
      "Up The Hill Backwards",
      "Scary Monsters (and Super Creeps)",
      "Ashes to Ashes",
      "Fashion",
      "Teenage Wildlife",
      "Scream Like A Baby",
      {
        "name": "Kingdom Come",
        "opts": {
          "cover": true
        }
      },
      "Because You're Young",
      "It's No Game (No. 2)",
      {
        "name": "Crystal Japan",
        "opts": {
          "bonus": true,
          "instrumental": true
        }
      },
      {
        "name": "Alabama Song",
        "opts": {
          "bonus": true,
          "cover": true
        }
      }
    ]
  },
  {
    "expanded": "baal",
    "img": "Expanded Releases/baal.jpg",
    "tracks": [
      {
        "name": "Baal's Hymn",
        "opts": {
          "cover": true
        }
      },
      {
        "name": "Remembering Marie A.",
        "opts": {
          "cover": true
        }
      },
      {
        "name": "Ballad of the Adventurers",
        "opts": {
          "cover": true
        }
      },
      {
        "name": "The Drowned Girl",
        "opts": {
          "cover": true
        }
      },
      {
        "name": "The Dirty Song",
        "opts": {
          "cover": true
        }
      }
    ]
  },
  {
    "album": "Dance",
    "img": "Albums/dance.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Modern Love",
      {
        "name": "China Girl",
        "opts": {
          "cover": true
        }
      },
      "Let's Dance",
      "Without You",
      "Ricochet",
      {
        "name": "Criminal World",
        "opts": {
          "cover": true
        }
      },
      "Cat People (Putting Out Fire)",
      "Shake It"
    ]
  },
  {
    "album": "Tonight",
    "img": "Albums/tonight.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Loving the Alien",
      {
        "name": "Don't Look Down",
        "opts": {
          "cover": true
        }
      },
      {
        "name": "God Only Knows",
        "opts": {
          "cover": true
        }
      },
      "Tonight",
      "Neighborhood Threat",
      "Blue Jean",
      "Tumble and Twirl",
      {
        "name": "I Keep Forgettin'",
        "opts": {
          "cover": true
        }
      },
      "Dancing With The Big Boys",
      {
        "name": "This Is Not America",
        "img": "Albums/tina.jpg",
        "opts": {
          "bonus": true
        }
      },
      {
        "name": "Absolute Beginners",
        "img": "Albums/ab.jpg",
        "opts": {
          "bonus": true
        }
      },
      {
        "name": "That's Motivation",
        "img": "Albums/ab.jpg",
        "opts": {
          "bonus": true
        }
      },
      {
        "name": "Volare (Nel Blu Dipinto di Blu)",
        "img": "Albums/ab.jpg",
        "opts": {
          "cover": true,
          "bonus": true
        }
      }
    ]
  },
  {
    "expanded": "Labyrinth",
    "img": "Expanded Releases/labyrinth.jpg",
    "tracks": [
      "Opening Titles (Including Underground)",
      "Magic Dance",
      "Chilly Down",
      "As the World Falls Down",
      "Within You",
      "Underground"
    ]
  },
  {
    "album": "NLMD",
    "img": "Albums/nlmd.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Day-In Day-Out",
      "Time Will Crawl",
      "Beat Of Your Drum",
      "Never Let Me Down",
      "Zeroes",
      "Glass Spider",
      "Shining Star (Makin' My Love)",
      "New York's In Love",
      "'87 and Cry",
      "Too Dizzy",
      "Bang Bang"
    ]
  },
  {
    "expanded": "TM",
    "img": "Expanded Releases/tm.jpg",
    "tracks": [
      "Heaven's In Here",
      "Heaven's In Here",
      "Tin Machine",
      "Prisoner of Love",
      "Crack City",
      "I Can Read",
      "Under the God",
      "Amazing",
      {
        "name": "Working Class Hero",
        "opts": {
          "cover": true
        }
      },
      "Bus Stop",
      "Pretty Thing",
      "Video Crime",
      "Run",
      "Sacrifice Yourself",
      "Baby Can Dance"
    ]
  },
  {
    "expanded": "TMII",
    "img": "Expanded Releases/tmii.jpg",
    "tracks": [
      "Baby Universal",
      "One Shot",
      "You Belong in Rock n' Roll",
      {
        "name": "If There Is Something",
        "opts": {
          "cover": true
        }
      },
      "Amlapura",
      "Betty Wrong",
      "You Can't Talk",
      "Stateside",
      "Shopping for Girls",
      "A Big Hurt",
      "Sorry",
      "Goodbye Mr. Ed",
      {
        "name": "Hammerhead",
        "opts": {
          "instrumental": true
        }
      }
    ]
  },
  {
    "album": "BTWN",
    "img": "Albums/btwn.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      {
        "name": "The Wedding",
        "opts": {
          "instrumental": true
        }
      },
      "You've Been Around",
      {
        "name": "I Feel Free",
        "opts": {
          "cover": true
        }
      },
      "Black Tie / White Noise",
      "Jump They Say",
      {
        "name": "Nite Flights",
        "opts": {
          "cover": true
        }
      },
      {
        "name": "Pallas Athena",
        "opts": {
          "instrumental": true
        }
      },
      "Miracle Goodnight",
      {
        "name": "Don't Let Me Down & Down",
        "opts": {
          "cover": true
        }
      },
      {
        "name": "Looking for Lester",
        "opts": {
          "instrumental": true
        }
      },
      {
        "name": "I Know It's Gonna Happen Someday",
        "opts": {
          "cover": true
        }
      },
      "The Wedding Song"
    ]
  },
  {
    "album": "TBoS",
    "img": "Albums/tbos.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Buddha of Suburbia",
      "Sex and the Church",
      {
        "name": "South Horizon",
        "opts": {
          "instrumental": true
        }
      },
      {
        "name": "The Mysteries",
        "opts": {
          "instrumental": true
        }
      },
      "Bleed Like a Craze, Dad",
      "Strangers When We Meet",
      "Dead Against It",
      "Untitled No. 1",
      {
        "name": "Ian Fish, UK Heir",
        "opts": {
          "instrumental": true
        }
      },
      "Buddha of Suburbia (Reprise)"
    ]
  },
  {
    "album": "Outside",
    "img": "Albums/outside.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Leon Takes Us Outside",
      "Outside",
      "The Hearts Filthy Lesson",
      "A Small Plot of Land",
      "Segue: Baby Grace (A Horrid Cassette",
      "Hallo Spaceboy",
      "The Motel",
      "I Have Not Been To Oxford Town",
      "No Control",
      "Segue: Algeria Touchshriek",
      "The Voyeur of Utter Destruction (as Beauty)",
      "Segue: Ramona A. Stone / I Am With Name",
      "Wishful Beginnings",
      "We Prick You",
      "Segue: Nathan Adler Pt. 1",
      "I'm Deranged",
      "Thru' These Architect's Eyes",
      "Segue: Nathan Adler Pt. 2",
      "Strangers When We Meet"
    ]
  },
  {
    "album": "Earthling",
    "img": "Albums/earthling.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Little Wonder",
      "Looking For Satellites",
      "Battle for Britain (The Letter)",
      "Seven Years in Tibet",
      "Dead Man Walking",
      "Telling Lies",
      "The Last Thing You Should Do",
      "I'm Afraid of Americans",
      "Law (Earthlings on Fire)",
      {
        "name": "I'm Afraid of Americans (NIN V1 Mix)",
        "opts": {
          "bonus": true
        }
      },
      {
        "name": "Pallas Athena (Tao Jones Index Version)",
        "opts": {
          "bonus": true
        }
      },
      {
        "name": "V-2 Schneider (Tao Jones Index Version)",
        "opts": {
          "bonus": true
        }
      }
    ]
  },
  {
    "album": "hours",
    "img": "Albums/hours.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Thursday's Child",
      "Something In The Air",
      "Survive",
      "I'm Dreaming My Life",
      "Seven",
      "What's Really Happening?",
      "The Pretty Things Are Going To Hell",
      "New Angels of Promise",
      {
        "name": "Brilliant Adventure",
        "opts": {
          "instrumental": true
        }
      },
      "The Dreamers"
    ]
  },
  {
    "expanded": "Toy",
    "img": "Expanded Releases/toy.jpg",
    "tracks": [
      "I Dig Everything",
      "You've Got a Habit of Leaving",
      "The London Boys",
      "Karma Man",
      "Conversation Piece",
      "Shadow Man",
      "Let Me Sleep Beside You",
      "Hole in the Ground",
      "Baby Loves That Way",
      "Can't Help Thinking About Me",
      "Silly Boy Blue",
      "Toy (Your Turn to Drive)"
    ]
  },
  {
    "album": "Heathen",
    "img": "Albums/heathen.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "Sunday",
      {
        "name": "Cactus",
        "opts": {
          "cover": true
        }
      },
      "Slip Away",
      "Slow Burn",
      "Afraid",
      {
        "name": "I've Been Waiting For You",
        "opts": {
          "cover": true
        }
      },
      "I Would Be Your Slave",
      {
        "name": "I Took A Trip On A Gemini Spaceship",
        "opts": {
          "cover": true
        }
      },
      "5:15 The Angels Have Gone",
      "Everyone Says 'Hi'",
      "A Better Future",
      "Heathen (The Rays)"
    ]
  },
  {
    "album": "Reality",
    "img": "Albums/reality.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "New Killer Star",
      {
        "name": "Pablo Picasso",
        "opts": {
          "cover": true
        }
      },
      "Never Get Old",
      "The Loneliest Guy",
      "Looking For Water",
      "She'll Drive The Big Car",
      "Days",
      "Fall Dog Bombs The Moon",
      {
        "name": "Try Some, Buy Some",
        "opts": {
          "cover": true
        }
      },
      "Reality",
      "Bring Me The Disco King",
      {
        "name": "Fly",
        "opts": {
          "bonus": true
        }
      },
      {
        "name": "Queen of all the Tarts (Overture)",
        "opts": {
          "bonus": true
        }
      }
    ]
  },
  {
    "expanded": "NLMD18",
    "img": "Expanded Releases/nlmd18.jpg",
    "tracks": [
      "Day-In Day-Out [2018]",
      "Time Will Crawl [2018]",
      "Beat Of Your Drum [2018]",
      "Never Let Me Down [2018]",
      "Zeroes [2018]",
      "Glass Spider [2018]",
      "Shining Star (Makin' My Love) [2018]",
      "New York's In Love [2018]",
      "'87 and Cry [2018]",
      "Bang Bang [2018]"
    ]
  },
  {
    "album": "TND",
    "img": "Albums/tnd.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "The Next Day",
      "Dirty Boys",
      "The Stars (Are Out Tonight)",
      "Love Is Lost",
      "Where Are We Now?",
      "Valentine's Day",
      "If You Can See Me",
      "I'd Rather Be High",
      "Boss of Me",
      "Dancing Out In Space",
      "How Does The Grass Grow?",
      "(You Will) Set The World On Fire",
      "You Feel So Lonely You Could Die",
      "Heat"
    ]
  },
  {
    "expanded": "TNDEE",
    "img": "Expanded Releases/tndee.jpg",
    "tracks": [
      "Atomica",
      "Love Is Lost (Hello Steve Reich Mix by James Murphy for the DFA)",
      {
        "name": "Plan",
        "opts": {
          "instrumental": true
        }
      },
      "The Informer",
      "I'd Rather Be High (Venetian Mix)",
      "Like A Rocket Man",
      "Born In A UFO",
      "I'll Take You There",
      "God Bless The Girl",
      "So She"
    ]
  },
  {
    "album": "blackstar",
    "img": "Albums/blackstar.jpg",
    "opts": {
      "expanded": []
    },
    "tracks": [
      "★",
      "'Tis A Pity She Was A Whore",
      "Lazarus",
      "Sue (Or In A Season of Crime)",
      "Girl Loves Me",
      "Dollar Days",
      "I Can't Give Everything Away"
    ]
  }
];
