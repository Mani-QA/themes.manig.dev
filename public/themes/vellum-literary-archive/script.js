/* Restore persisted color scheme before rendering */
try {
  const savedScheme = localStorage.getItem("color-scheme");
  if (savedScheme === "light" || savedScheme === "dark") {
    document.querySelector('meta[name="color-scheme"]').content = savedScheme;
  }
} catch (_) {}

/* =========================================================================
   ORIGINAL PLACEHOLDER DATA — REPLACE WITH YOUR ARCHIVE CORPUS
   ========================================================================= */
const ARCHIVE_DATA = {
  featuredCollections: [
    {
      title: "Dawn Anthologies",
      nativeLabel: "Πρώτη Ὠδή",
      description: "Short lyrical invocations composed for coastal sunrise gatherings and seasonal crossings.",
      counts: "6 works · 1,420 poems",
      eraId: "era-dawn"
    },
    {
      title: "Harbor & Sea Songs",
      nativeLabel: "Ναυτικὰ Ἔπη",
      description: "Navigation ballads, tide-charts set in meter, and merchant farewells along southern straits.",
      counts: "8 works · 2,380 poems",
      eraId: "era-maritime"
    },
    {
      title: "Maxims of the Square",
      nativeLabel: "Πολιτικὸς Κύκλος",
      description: "Compact couplets on civic duty, hospitality, guild craft, and steady public judgment.",
      counts: "7 works · 1,890 poems",
      eraId: "era-civic"
    },
    {
      title: "Lantern Elegies",
      nativeLabel: "Αὐλικὴ Λύρα",
      description: "Chamber poems on winter rain, letter-bearers, and distant provincial garrisons.",
      counts: "8 works · 2,540 poems",
      eraId: "era-court"
    },
    {
      title: "Pilgrim & Hill Hymns",
      nativeLabel: "Ἱερὰ Μέλη",
      description: "Processional songs recited along cedar ridges, stone steps, and valley shrines.",
      counts: "7 works · 2,110 poems",
      eraId: "era-devotional"
    },
    {
      title: "Glosses & Broadsheets",
      nativeLabel: "Νέα Φύλλα",
      description: "Annotated prosody handbooks, marketplace riddles, and early movable-type editions.",
      counts: "12 works · 2,140 poems",
      eraId: "era-modern"
    }
  ],

  eras: [
    {
      id: "era-dawn",
      name: "Early Oral Age",
      dates: "c. 500 – 200 BCE",
      nativeLabel: "Πρώτη Ὠδή",
      totalWorks: 6,
      subcollections: [
        {
          heading: "Dawn Invocations",
          works: [
            {
              id: "songs-of-first-light",
              title: "Songs of First Light",
              transliteration: "Prōtē Augē",
              nativeLabel: "Πρώτη Αὐγή",
              description: "Forty brisk dawn hymns welcoming fishing boats and marking the solstice winds.",
              verseCount: 40,
              status: "complete",
              statusLabel: "Translated",
              author: "Compiled by the Salt-Watchers Guild"
            },
            {
              id: "reed-flute-fragments",
              title: "Reed-Flute Fragments",
              transliteration: "Kalamoi Mikroi",
              nativeLabel: "Κάλαμοι Μικροί",
              description: "Pastoral triads praising marsh birds, reed harvesters, and autumn mist.",
              verseCount: 64,
              status: "ai",
              statusLabel: "AI draft",
              author: "Anonymous Delta Singers"
            }
          ]
        },
        {
          heading: "River Chronicles",
          works: [
            {
              id: "estuary-oaths",
              title: "Estuary Oaths",
              transliteration: "Horkoi Potamou",
              nativeLabel: "Ὅρκοι Ποταμοῦ",
              description: "Ceremonial boundary verses recited at floodgate openings and river treaties.",
              verseCount: 32,
              status: "pending",
              statusLabel: "In progress",
              author: "Elders of Lower Ford"
            }
          ]
        }
      ]
    },
    {
      id: "era-maritime",
      name: "Maritime League",
      dates: "c. 200 BCE – 150 CE",
      nativeLabel: "Ναυτικὰ Ἔπη",
      totalWorks: 8,
      subcollections: [
        {
          heading: "Harbor Anthologies",
          works: [
            {
              id: "harbor-lanterns",
              title: "Harbor Lanterns",
              transliteration: "Pharoi Limenos",
              nativeLabel: "Φάροι Λιμένος",
              description: "A beloved cycle of coastal poems tracing departures, beacon keepers, and monsoon returns.",
              verseCount: 120,
              status: "complete",
              statusLabel: "Translated",
              author: "Attributed to Nikias the Pilot"
            },
            {
              id: "salt-ledger-odes",
              title: "Salt-Ledger Odes",
              transliteration: "Halos Grammata",
              nativeLabel: "Ἁλὸς Γράμματα",
              description: "Quatrains inscribed beside cargo tallies celebrating spice hulls and steady compasses.",
              verseCount: 85,
              status: "ai",
              statusLabel: "AI draft",
              author: "Port Scribes of Outer Bay"
            }
          ]
        },
        {
          heading: "Monsoon Logs",
          works: [
            {
              id: "south-wind-itinerary",
              title: "South-Wind Itinerary",
              transliteration: "Notou Hodos",
              nativeLabel: "Νότου Ὁδός",
              description: "A long narrative voyage cataloguing seven island ports, coral shoals, and star bearings.",
              verseCount: 210,
              status: "complete",
              statusLabel: "Translated",
              author: "Captain Dorus of Cape Ash"
            }
          ]
        }
      ]
    },
    {
      id: "era-civic",
      name: "Civic Canon",
      dates: "c. 150 – 450 CE",
      nativeLabel: "Πολιτικὸς Κύκλος",
      totalWorks: 7,
      subcollections: [
        {
          heading: "Ethical Maxims",
          works: [
            {
              id: "hundred-weighing-stones",
              title: "Hundred Weighing Stones",
              transliteration: "Hekaton Stathma",
              nativeLabel: "Ἑκατὸν Σταθμά",
              description: "Paired civic aphorisms on fair weights, generous bread, and keeping one's word in court.",
              verseCount: 100,
              status: "complete",
              statusLabel: "Translated",
              author: "Master Kalliope of the Market"
            },
            {
              id: "granary-couplets",
              title: "Granary Couplets",
              transliteration: "Sitou Disticha",
              nativeLabel: "Σίτου Δίστιχα",
              description: "Practical household proverbs on storage, rainfall, neighborliness, and drought planning.",
              verseCount: 72,
              status: "ai",
              statusLabel: "AI draft",
              author: "Agrarian Assembly Archive"
            }
          ]
        },
        {
          heading: "Council Ballads",
          works: [
            {
              id: "ballad-of-the-mason",
              title: "Ballad of the Bridge Mason",
              transliteration: "Lithourgos Gephyras",
              nativeLabel: "Λιθουργὸς Γεφύρας",
              description: "Civic narrative honoring the stonecutters who spanned the winter gorge without toll.",
              verseCount: 96,
              status: "complete",
              statusLabel: "Translated",
              author: "Lyricist Myron"
            }
          ]
        }
      ]
    },
    {
      id: "era-court",
      name: "High Courtly Period",
      dates: "c. 450 – 800 CE",
      nativeLabel: "Αὐλικὴ Λύρα",
      totalWorks: 8,
      subcollections: [
        {
          heading: "Lantern Elegies",
          works: [
            {
              id: "courtyard-rain-book",
              title: "Book of Courtyard Rain",
              transliteration: "Aulēs Hyetos",
              nativeLabel: "Αὐλῆς Ὑετός",
              description: "Refined night elegies set beneath tiled eaves, pairing acoustic rhythm with court correspondence.",
              verseCount: 144,
              status: "complete",
              statusLabel: "Translated",
              author: "Lady Helena of the West Pavilion"
            },
            {
              id: "ink-and-cedar-letters",
              title: "Ink & Cedar Letters",
              transliteration: "Melan kai Kedros",
              nativeLabel: "Μέλαν καὶ Κέδρος",
              description: "Epistolary stanzas exchanged between provincial governors and capital astronomers.",
              verseCount: 68,
              status: "ai",
              statusLabel: "AI draft",
              author: "Chancery Poets"
            }
          ]
        },
        {
          heading: "Garden Epics",
          works: [
            {
              id: "orchard-chronicle",
              title: "The Orchard Chronicle",
              transliteration: "Kēpou Chronikon",
              nativeLabel: "Κήπου Χρονικόν",
              description: "Twelve-canto seasonal romance framed around terraced quince gardens and water clocks.",
              verseCount: 360,
              status: "pending",
              statusLabel: "In progress",
              author: "Poet Laureate Philippos"
            }
          ]
        }
      ]
    },
    {
      id: "era-devotional",
      name: "Pilgrim Hymns",
      dates: "c. 800 – 1150 CE",
      nativeLabel: "Ἱερὰ Μέλη",
      totalWorks: 7,
      subcollections: [
        {
          heading: "Hilltop Songs",
          works: [
            {
              id: "cedar-ridge-psalter",
              title: "Cedar-Ridge Hymnal",
              transliteration: "Kedrou Hymnoi",
              nativeLabel: "Κέδρου Ὕμνοι",
              description: "Pilgrim choruses chanted along switchback mountain trails before autumn bells.",
              verseCount: 108,
              status: "complete",
              statusLabel: "Translated",
              author: "Cantor Sibyl of High Pass"
            }
          ]
        },
        {
          heading: "Bell Vespers",
          works: [
            {
              id: "vespers-of-the-well",
              title: "Vespers of the Stone Well",
              transliteration: "Hesperina Phreatos",
              nativeLabel: "Ἑσπερινὰ Φρέατος",
              description: "Quiet evening meditations comparing clear cistern water with stillness of mind.",
              verseCount: 54,
              status: "ai",
              statusLabel: "AI draft",
              author: "Cloister of the North Spring"
            }
          ]
        }
      ]
    },
    {
      id: "era-scholastic",
      name: "Commentarial Era",
      dates: "c. 1150 – 1500 CE",
      nativeLabel: "Σχόλια καὶ Μέτρα",
      totalWorks: 6,
      subcollections: [
        {
          heading: "Prosody Treatises",
          works: [
            {
              id: "garland-of-meters",
              title: "Garland of Meters",
              transliteration: "Stephanos Metrōn",
              nativeLabel: "Στέφανος Μέτρων",
              description: "Verse handbook illustrating thirty-two stanza forms, caesuras, and internal rhymes.",
              verseCount: 90,
              status: "complete",
              statusLabel: "Translated",
              author: "Grammarian Theodorus"
            }
          ]
        },
        {
          heading: "Marginalia",
          works: [
            {
              id: "glosses-on-old-names",
              title: "Glosses on Old Place-Names",
              transliteration: "Topōn Scholia",
              nativeLabel: "Τόπων Σχόλια",
              description: "Annotated lexicon decoding archaic botanical, maritime, and astronomical terms.",
              verseCount: 112,
              status: "pending",
              statusLabel: "In progress",
              author: "Academy of the Red Colonnade"
            }
          ]
        }
      ]
    },
    {
      id: "era-modern",
      name: "Print & Revival",
      dates: "c. 1500 – 1920 CE",
      nativeLabel: "Νέα Φύλλα",
      totalWorks: 6,
      subcollections: [
        {
          heading: "Broadsheet Verse",
          works: [
            {
              id: "harbor-press-almanac",
              title: "Harbor Press Almanac",
              transliteration: "Typou Hēmerologion",
              nativeLabel: "Τύπου Ἡμερολόγιον",
              description: "Popular printed poems pairing weather lore, urban sketches, and satirical riddles.",
              verseCount: 80,
              status: "complete",
              statusLabel: "Translated",
              author: "Broadsheet Circle"
            }
          ]
        },
        {
          heading: "Archival Editions",
          works: [
            {
              id: "rag-paper-anthology",
              title: "Rag-Paper Anthology",
              transliteration: "Charta Syllogē",
              nativeLabel: "Χάρτα Συλλογή",
              description: "First collated critical anthology gathering rescued palm-leaf fragments into numbered books.",
              verseCount: 150,
              status: "ai",
              statusLabel: "AI draft",
              author: "Editorial Board of 1884"
            }
          ]
        }
      ]
    }
  ],

  /* Detailed sample poem collections per work (with graceful fallback generator for other works) */
  poemsByWork: {
    "harbor-lanterns": [
      {
        no: 1,
        section: "Book I · Prelude",
        firstLine: "When salt fog folds the timber pier at dusk,",
        theme: "Harbor Watch",
        status: "complete",
        statusLabel: "Translated",
        original: "Ὅταν ὁμίχλη ἁλμυρὰ κλείῃ τὴν προβλῆτα,\nἀνάπτει φῶς ὁ φύλαξ ἐπὶ λίθου ὑψηλοῦ,\nκαὶ πᾶν σκάφος ἐν νυκτὶ γνωρίζει τὴν ὁδόν.",
        transliteration: "Hotan homichlē halmyra kleiē tēn problēta,\nanaptei phōs ho phylax epi lithou hypsēlou,\nkai pan skaphos en nykti gnōrizei tēn hodon.",
        meanings: [
          { term: "homichlē halmyra", gloss: "salt-laden sea mist rising at low tide" },
          { term: "problēta", gloss: "the outer timber and stone breakwater pier" },
          { term: "phylax epi lithou", gloss: "the watchman standing atop the masonry tower" },
          { term: "gnōrizei tēn hodon", gloss: "recognizes the safe channel homeward" }
        ],
        translation: "When salt fog folds the timber pier at dusk,\nthe watchman lifts his wick upon the upper stone,\nand every hull in darkness reads the harbor road.",
        explanation: "The opening stanza establishes the collection's central emblem: steady civic care expressed through small, repeated craft. Notice how 'reads' (gnōrizei) connects maritime piloting with the act of reading script."
      },
      {
        no: 2,
        section: "Book I · Prelude",
        firstLine: "Do not weigh the anchor while the heron stands still,",
        theme: "Tides & Patience",
        status: "complete",
        statusLabel: "Translated",
        original: "Μὴ αἶρε ἄγκυραν ἕως ὁ ἐρωδιὸς ἵσταται,\nδιότι τὸ ῥεῦμα στρέφεται σιωπηλῶς ὑπὸ τὴν ἄμμον,\nκαὶ ὁ σοφὸς ναύτης ἀκούει τὴν γαλήνην.",
        transliteration: "Mē aire ankyran heōs ho erōdios histatai,\ndioti to rheuma strephetai siōpēlōs hypo tēn ammon,\nkai ho sophos nautēs akouei tēn galēnēn.",
        meanings: [
          { term: "mē aire ankyran", gloss: "do not haul up the iron anchor yet" },
          { term: "erōdios histatai", gloss: "the gray heron stands motionless in the shallows" },
          { term: "rheuma strephetai", gloss: "the undertow quietly reverses across the sandbar" },
          { term: "akouei tēn galēnēn", gloss: "listens closely to the calm itself" }
        ],
        translation: "Do not weigh the anchor while the heron stands still,\nfor the current turns in silence beneath the shoal,\nand the seasoned sailor listens even to the calm.",
        explanation: "A classic weather-lore triplet. Coastal pilots observed wading birds to gauge subtle slack-tide shifts before committing heavy merchant hulls to the narrow bar."
      },
      {
        no: 3,
        section: "Book II · Sea & Shore",
        firstLine: "Seven cedar oars answer one quiet drum,",
        theme: "Fellowship at Sea",
        status: "ai",
        statusLabel: "AI draft",
        original: "Ἑπτὰ κῶπαι κέδρου ἀποκρίνονται ἑνὶ τυμπάνῳ,\nοὐδεὶς σπεύδει μόνος διὰ κύματος βαθέος,\nἀλλὰ κοινὸς ῥυθμὸς φέρει τὸν φόρτον εἰς ἀκτήν.",
        transliteration: "Hepta kōpai kedrou apokrinontai heni tympanō,\noudeis speudei monos dia kymatos batheos,\nalla koinos rhythmos pherei ton phorton eis aktēn.",
        meanings: [
          { term: "hepta kōpai kedrou", gloss: "seven oiled cedar oars moving together" },
          { term: "heni tympanō", gloss: "to the beat of a single steering drum" },
          { term: "koinos rhythmos", gloss: "shared cadence, communal pace" },
          { term: "phorton eis aktēn", gloss: "the cargo safely to the landing shore" }
        ],
        translation: "Seven cedar oars answer one quiet drum;\nno rower races lonely through the deep swell,\nfor shared cadence brings the cargo to the beach.",
        explanation: "This AI-assisted draft preserves the rhythmic balance between solitary haste and collective cadence (koinos rhythmos), a motif echoed later in Civic Canon treatises."
      },
      {
        no: 4,
        section: "Book II · Sea & Shore",
        firstLine: "Keep one lamp trimmed upon the harbor wall,",
        theme: "Hospitality",
        status: "ai",
        statusLabel: "AI draft",
        original: "Τήρει λύχνον ἕνα ἐπὶ τοῦ τείχους τοῦ λιμένος,\nκαὶ λίθον μέλανος ὑγρὸν διὰ τὸν ξένον,\nοὗ τὸ ὄνομα ὁ ἄνεμος τῆς ἁλὸς ἔσβεσεν.",
        transliteration: "Tērei lychnon hena epi tou teichous tou limenos,\nkai lithon melanos hygron dia ton xenon,\nhou to onoma ho anemos tēs halos esbesen.",
        meanings: [
          { term: "tērei lychnon hena", gloss: "keep one oil-lamp trimmed and burning" },
          { term: "lithon melanos hygron", gloss: "an ink-stone kept moist for immediate writing" },
          { term: "dia ton xenon", gloss: "for the arriving stranger or guest-friend" },
          { term: "anemos tēs halos", gloss: "the salt wind of the open sea" }
        ],
        translation: "Keep one lamp trimmed upon the harbor wall,\nand one ink-stone wet for the traveler\nwhose name the salt wind erased.",
        explanation: "Featured on the archive home page. The pairing of lamp and ink-stone links safe harbor shelter with the archival duty of recording forgotten names."
      },
      {
        no: 5,
        section: "Book III · Return",
        firstLine: "At the third bell, cinnamon smoke drifts over the quay,",
        theme: "Homecoming",
        status: "complete",
        statusLabel: "Translated",
        original: "Ἐν τῇ τρίτῃ ὥρᾳ καπνὸς ἀρωμάτων πλέει ὑπὲρ τῆς ἀκτῆς,\nτὰ σχοινία δένονται περὶ τοὺς παλαιοὺς κίονας,\nκαὶ ἡ φωνὴ τῆς οἰκίας νικᾷ τὸν ἦχον τῶν κυμάτων.",
        transliteration: "En tē tritē hōra kapnos arōmatōn pleei hyper tēs aktēs,\nta schoinia denontai peri tous palaious kionas,\nkai hē phōnē tēs oikias nika ton ēchon tōn kymatōn.",
        meanings: [
          { term: "tritē hōra", gloss: "the third morning bell of the market" },
          { term: "kapnos arōmatōn", gloss: "warm fragrant smoke from roasting spices and hearths" },
          { term: "palaious kionas", gloss: "worn mooring bollards of the old quay" },
          { term: "phōnē tēs oikias", gloss: "the familiar voices of home" }
        ],
        translation: "At the third bell, spiced hearth-smoke drifts over the quay,\nthe hawser ropes knot around the worn stone posts,\nand the voice of home outlasts the roar of surf.",
        explanation: "Concluding the sequence, sensory cues shift from sight (lanterns) to scent and sound, grounding the sea voyage back into ordinary domestic life."
      },
      {
        no: 6,
        section: "Book III · Return",
        firstLine: "Fold the linen chart between dry bay leaves,",
        theme: "Preservation",
        status: "pending",
        statusLabel: "In progress",
        original: "Δίπλωσον τὸν χάρτην λίνου μεταξὺ φύλλων δάφνης,\nἵνα ὁ χειμὼν μὴ φάγῃ τὰ σημεῖα τῶν νήσων,\nκαὶ ὁ νέος κυβερνήτης εὕρῃ τὸν κόλπον καθαρόν.",
        transliteration: "Diplōson ton chartēn linou metaxy phyllōn daphnēs,\nhina ho cheimōn mē phagē ta sēmeia tōn nēsōn,\nkai ho neos kybernētēs heurē ton kolpon katharon.",
        meanings: [
          { term: "chartēn linou", gloss: "star-and-coast chart drawn on sized linen" },
          { term: "phyllōn daphnēs", gloss: "dried laurel leaves used to ward off insects" },
          { term: "sēmeia tōn nēsōn", gloss: "the inked bearings of outer islands" },
          { term: "neos kybernētēs", gloss: "the next generation's helmsman" }
        ],
        translation: "Fold the linen chart between dry laurel leaves,\nso winter damp may not devour the island marks,\nand the young helmsman finds the bay drawn clear.",
        explanation: "Provisional translation currently awaiting manuscript collation. Illustrates the traditional practice of interleaving aromatic dried leaves inside parchment and linen storage chests."
      }
    ],

    "songs-of-first-light": [
      {
        no: 1,
        section: "Book I · Solstice",
        firstLine: "Before the reed-warbler stirs in the pale sedge,",
        theme: "Dawn",
        status: "complete",
        statusLabel: "Translated",
        original: "Πρὶν ὁ ὄρνις κινηθῇ ἐν τοῖς καλάμοις,\nτὸ πρῶτον ῥόδον τοῦ οὐρανοῦ βάπτει τὸ ὕδωρ,\nκαὶ οἱ ἁλιεῖς ᾄδουσιν εἰς τὸν ἀνατέλλοντα ἥλιον.",
        transliteration: "Prin ho ornis kinēthē en tois kalamois,\nto prōton rhodon tou ouranou baptei to hydōr,\nkai hoi halieis adousin eis ton anatellonta hēlion.",
        meanings: [
          { term: "en tois kalamois", gloss: "among the tall marsh reeds" },
          { term: "prōton rhodon", gloss: "the first pale rose light along the horizon" },
          { term: "baptei to hydōr", gloss: "dyes the still estuary water" }
        ],
        translation: "Before the reed-warbler stirs in the pale sedge,\nthe first rose tint of heaven dyes the water,\nand the net-menders sing to the rising sun.",
        explanation: "A hallmark of Early Oral Age diction: natural phenomena are described through artisanal verbs such as 'dyes' (baptei)."
      },
      {
        no: 2,
        section: "Book I · Solstice",
        firstLine: "Lift the clay pitcher to the east wind's edge,",
        theme: "Offering",
        status: "complete",
        statusLabel: "Translated",
        original: "Ὕψωσον τὴν ὑδρίαν πρὸς τὸν ἑῷον ἄνεμον,\nτὸ ψυχρὸν ὕδωρ φέρει μνήμην τῶν ὀρέων,\nκαὶ εὐλογεῖ τὴν ἁπλῆν τράπεζαν τῆς ἡμέρας.",
        transliteration: "Hypsōson tēn hydrian pros ton heōon anemon,\nto psychron hydōr pherei mnēmēn tōn oreōn,\nkai eulogei tēn haplēn trapezan tēs hēmeras.",
        meanings: [
          { term: "hydrian", gloss: "unglazed red-clay water vessel" },
          { term: "heōon anemon", gloss: "the cool morning breeze from the east" },
          { term: "haplēn trapezan", gloss: "the simple shared morning table" }
        ],
        translation: "Lift the clay pitcher to the east wind's edge;\ncool spring water carries memory of the hills\nand blesses the plain table of the coming day.",
        explanation: "Recited during household morning gatherings, uniting upland watersheds with lowland kitchens."
      },
      {
        no: 3,
        section: "Book II · Harvest",
        firstLine: "Count the millet sheaves before the crows descend,",
        theme: "Field Work",
        status: "ai",
        statusLabel: "AI draft",
        original: "Ἀρίθμησον τὰ δράγματα πρὶν οἱ κόρακες καταβῶσιν,\nδιότι ὁ ἱδρὼς τοῦ θέρους γλυκαίνει τὸν ἄρτον,\nκαὶ ὁ ὕμνος καθιστᾷ τὸ ἔργον ἐλαφρότερον.",
        transliteration: "Arithmēson ta dragmata prin hoi korakes katabōsin,\ndioti ho hidrōs tou therous glykainei ton arton,\nkai ho hymnos kathista to ergon elaphroteron.",
        meanings: [
          { term: "ta dragmata", gloss: "bound sheaves of golden millet" },
          { term: "hidrōs tou therous", gloss: "midsummer labor in the open field" },
          { term: "ergon elaphroteron", gloss: "makes heavy toil feel lighter" }
        ],
        translation: "Count the millet sheaves before the crows descend,\nfor summer's labor sweetens the winter loaf,\nand a shared chant makes the burden light.",
        explanation: "An agrarian work-song demonstrating how metered chanting synchronized reaping teams."
      }
    ]
  }
};

/* =========================================================================
   FLATTENED INDEX & SYNTHETIC POEM FALLBACK FOR ALL PLACEHOLDER WORKS
   ========================================================================= */
const ALL_WORKS = [];
const WORK_MAP = new Map();
const ERA_MAP = new Map();

for (const era of ARCHIVE_DATA.eras) {
  ERA_MAP.set(era.id, era);
  for (const sub of era.subcollections) {
    for (const work of sub.works) {
      const enriched = {
        ...work,
        eraId: era.id,
        eraName: era.name,
        eraDates: era.dates,
        subcollection: sub.heading
      };
      ALL_WORKS.push(enriched);
      WORK_MAP.set(work.id, enriched);
    }
  }
}

function getPoemsForWork(workId) {
  if (ARCHIVE_DATA.poemsByWork[workId]) {
    return ARCHIVE_DATA.poemsByWork[workId];
  }
  const work = WORK_MAP.get(workId) || ALL_WORKS[0];
  const baseStatus = work.status;
  const baseLabel = work.statusLabel;
  return [
    {
      no: 1,
      section: "Book I · Opening",
      firstLine: `First lines of ${work.title}, recalling the ${work.eraName.toLowerCase()},`,
      theme: work.subcollection,
      status: baseStatus,
      statusLabel: baseLabel,
      original: `Πρῶτος στίχος τοῦ ἔργου «${work.nativeLabel}»,\nἐν ᾧ ἡ φωνὴ τῆς ἐποχῆς τηρεῖται καθαρά,\nκαὶ τὸ μέτρον ὁδηγεῖ τὸν ἀναγνώστην.`,
      transliteration: `Prōtos stichos tou ergou "${work.transliteration}",\nen hō hē phōnē tēs epochēs tēreitai kathara,\nkai to metron hodēgei ton anagnōstēn.`,
      meanings: [
        { term: "prōtos stichos", gloss: "opening stanza of the exemplar folio" },
        { term: "phōnē tēs epochēs", gloss: "idiomatic voice of the historical period" },
        { term: "metron hodēgei", gloss: "meter guides the reader through the cadence" }
      ],
      translation: `Opening stanza of ${work.title},\nwhere the cadence of the ${work.eraName} endures unbroken,\nand measured breath guides every attentive reader.`,
      explanation: `Placeholder commentary for ${work.title} (${work.transliteration}), part of the ${work.subcollection} subcollection. Replace this entry with critical apparatus and literary notes.`
    },
    {
      no: 2,
      section: "Book I · Opening",
      firstLine: `Under cedar rafters the scribe sets down ${work.transliteration},`,
      theme: "Transmission",
      status: "complete",
      statusLabel: "Translated",
      original: "Ὑπὸ δοκοῖς κέδρου ὁ γραμματεὺς γράφει ἡσύχως,\nφυλάττων πᾶσαν συλλαβὴν ὡς πολύτιμον σπόρον,\nδιὰ τοὺς μέλλοντας ἀναγνώστας τῆς πόλεως.",
      transliteration: "Hypo dokois kedrou ho grammateus graphei hēsychōs,\nphylattōn pasan syllabēn hōs polytimon sporon,\ndia tous mellontas anagnōstas tēs poleōs.",
      meanings: [
        { term: "dokois kedrou", gloss: "under fragrant cedar ceiling beams" },
        { term: "polytimon sporon", gloss: "like a prized seed stored for future planting" },
        { term: "mellontas anagnōstas", gloss: "readers of generations yet to come" }
      ],
      translation: "Beneath cedar rafters the scribe copies in quiet concentration,\nguarding every syllable like treasured seed\nfor readers of cities yet to come.",
      explanation: "A placeholder meditation on manuscript preservation showing how editorial commentary renders beneath the parallel text."
    },
    {
      no: 3,
      section: "Book II · Reflections",
      firstLine: "Stone wears smooth beneath rain, yet metered speech remains,",
      theme: "Endurance",
      status: "ai",
      statusLabel: "AI draft",
      original: "Ὁ λίθος λειαίνεται ὑπὸ τοῦ ὕδατος τῶν ἐτῶν,\nἀλλὰ ὁ ἔμμετρος λόγος διαμένει ἐν τῇ μνήμῃ,\nὡς ἀστὴρ φαινόμενος ὑπὲρ σιωπηλῆς θαλάσσης.",
      transliteration: "Ho lithos leiainetai hypo tou hydatos tōn etōn,\nalla ho emmetros logos diamenei en tē mnēmē,\nhōs astēr phainomenos hyper siōpēlēs thalassēs.",
      meanings: [
        { term: "lithos leiainetai", gloss: "carved stone wears smooth over centuries" },
        { term: "emmetros logos", gloss: "measured speech, poetry in meter" },
        { term: "astēr phainomenos", gloss: "a clear guiding star above quiet water" }
      ],
      translation: "Stone wears smooth beneath the rains of passing years,\nyet metered speech remains steady in memory,\nlike a bright star above a quiet sea.",
      explanation: "Demonstrates the AI draft translation badge and section filtering inside the Work Index and Poem Reader views."
    }
  ];
}

/* =========================================================================
   STATE & ROUTING
   ========================================================================= */
const state = {
  view: "home",
  workId: "harbor-lanterns",
  poemNo: 1,
  workSection: "all",
  query: "",
  scope: "all",
  statusFilter: "all"
};

const views = {
  home: document.getElementById("view-home"),
  collections: document.getElementById("view-collections"),
  work: document.getElementById("view-work"),
  reader: document.getElementById("view-reader")
};

function statusBadgeHtml(status, label) {
  const cls = status === "complete"
    ? "status-complete"
    : status === "ai"
      ? "status-ai"
      : "status-pending";
  const text = label || (status === "complete" ? "Translated" : status === "ai" ? "AI draft" : "In progress");
  return `<span class="status-badge ${cls}">${escapeHtml(text)}</span>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* =========================================================================
   RENDERERS
   ========================================================================= */
function renderFeaturedCollections() {
  const grid = document.getElementById("featured-collections-grid");
  grid.innerHTML = ARCHIVE_DATA.featuredCollections.map((col) => `
    <button class="collection-card" type="button" data-jump-era="${escapeHtml(col.eraId)}">
      <div class="collection-card-top">
        <h3>${escapeHtml(col.title)}</h3>
        <span class="native-label">${escapeHtml(col.nativeLabel)}</span>
      </div>
      <p class="collection-desc">${escapeHtml(col.description)}</p>
      <div class="collection-counts">
        <span>${escapeHtml(col.counts)}</span>
        <span aria-hidden="true">Explore &rarr;</span>
      </div>
    </button>
  `).join("");
}

function renderEraTimeline() {
  const list = document.getElementById("era-timeline");
  list.innerHTML = ARCHIVE_DATA.eras.map((era) => `
    <li class="timeline-stop">
      <span class="timeline-node" aria-hidden="true"></span>
      <button class="timeline-btn" type="button" data-jump-era="${escapeHtml(era.id)}">
        <span class="timeline-dates">${escapeHtml(era.dates)}</span>
        <span class="timeline-name">${escapeHtml(era.name)}</span>
        <span class="native-label">${escapeHtml(era.nativeLabel)}</span>
        <span class="timeline-count">${era.totalWorks} works</span>
      </button>
    </li>
  `).join("");
}

function workMatchesFilter(work, query, scope, statusFilter) {
  if (statusFilter && statusFilter !== "all" && work.status !== statusFilter) {
    return false;
  }
  if (scope === "translated" && work.status !== "complete") return false;
  if (scope === "ai" && work.status !== "ai") return false;

  const q = (query || "").trim().toLowerCase();
  if (!q) return true;

  if (scope === "title") {
    return (
      work.title.toLowerCase().includes(q) ||
      work.transliteration.toLowerCase().includes(q)
    );
  }

  const haystack = [
    work.title,
    work.transliteration,
    work.description,
    work.eraName,
    work.subcollection,
    work.author
  ].join(" ").toLowerCase();

  return haystack.includes(q);
}

function renderWorkCardHtml(work) {
  return `
    <button class="work-card" type="button" data-open-work="${escapeHtml(work.id)}">
      <div class="work-card-head">
        <div>
          <h4>${escapeHtml(work.title)}</h4>
          <div class="work-translit">${escapeHtml(work.transliteration)} · ${escapeHtml(work.nativeLabel)}</div>
        </div>
        ${statusBadgeHtml(work.status, work.statusLabel)}
      </div>
      <p class="work-desc">${escapeHtml(work.description)}</p>
      <div class="work-card-foot">
        <span>${work.verseCount} verses · ${escapeHtml(work.eraName)}</span>
        <span style="color: var(--accent); font-weight: 600;">Open index &rarr;</span>
      </div>
    </button>
  `;
}

function renderHomeSearchResults() {
  const box = document.getElementById("home-search-results");
  const grid = document.getElementById("home-search-grid");
  const summary = document.getElementById("home-search-summary");
  const hasActiveFilter = state.query.trim().length > 0 || state.scope !== "all";

  if (!hasActiveFilter) {
    box.hidden = true;
    grid.innerHTML = "";
    return;
  }

  const matches = ALL_WORKS.filter((w) => workMatchesFilter(w, state.query, state.scope, "all"));
  box.hidden = false;
  summary.textContent = matches.length === 1
    ? `1 matching work${state.query ? ` for "${state.query.trim()}"` : ""}`
    : `${matches.length} matching works${state.query ? ` for "${state.query.trim()}"` : ""}`;

  if (matches.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">No works match "${escapeHtml(state.query.trim())}". Try another keyword or switch scope to All works.</div>`;
  } else {
    grid.innerHTML = matches.map(renderWorkCardHtml).join("");
  }
}

function renderCatalogue() {
  const jumps = document.getElementById("catalogue-era-jumps");
  jumps.innerHTML = ARCHIVE_DATA.eras.map((era) => `
    <button class="chip" type="button" data-scroll-era="${escapeHtml(era.id)}">${escapeHtml(era.name)}</button>
  `).join("");

  const container = document.getElementById("catalogue-sections");
  const countEl = document.getElementById("catalogue-match-count");

  let totalMatched = 0;
  const sectionsHtml = ARCHIVE_DATA.eras.map((era) => {
    const subBlocks = era.subcollections.map((sub) => {
      const matchingWorks = sub.works
        .map((w) => WORK_MAP.get(w.id))
        .filter((w) => workMatchesFilter(w, state.query, state.scope, state.statusFilter));

      totalMatched += matchingWorks.length;
      if (matchingWorks.length === 0) return "";

      return `
        <div class="subcollection-block">
          <h3 class="subcollection-heading">${escapeHtml(sub.heading)}</h3>
          <div class="work-grid">
            ${matchingWorks.map(renderWorkCardHtml).join("")}
          </div>
        </div>
      `;
    }).filter(Boolean);

    if (subBlocks.length === 0) return "";

    return `
      <section class="era-section" id="${escapeHtml(era.id)}" aria-labelledby="heading-${escapeHtml(era.id)}">
        <div class="era-section-header">
          <div class="era-section-title-group">
            <h2 id="heading-${escapeHtml(era.id)}">${escapeHtml(era.name)}</h2>
            <span class="native-label">${escapeHtml(era.nativeLabel)}</span>
          </div>
          <span class="timeline-dates">${escapeHtml(era.dates)} · ${era.totalWorks} works in era</span>
        </div>
        ${subBlocks.join("")}
      </section>
    `;
  }).filter(Boolean);

  countEl.textContent = `Showing ${totalMatched} of ${ALL_WORKS.length} catalogued sample works` +
    (state.query.trim() ? ` matching "${state.query.trim()}"` : "");

  if (sectionsHtml.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p style="margin-block-end: 0.75rem;">No works match your current filter.</p>
        <button class="btn" type="button" id="empty-reset-btn">Clear search filters</button>
      </div>
    `;
    const resetBtn = document.getElementById("empty-reset-btn");
    if (resetBtn) resetBtn.addEventListener("click", resetSearchFilters);
  } else {
    container.innerHTML = sectionsHtml.join("");
  }
}

function renderWorkView() {
  const work = WORK_MAP.get(state.workId) || ALL_WORKS[0];
  state.workId = work.id;
  const poems = getPoemsForWork(work.id);
  const sections = ["all", ...Array.from(new Set(poems.map((p) => p.section)))];
  if (!sections.includes(state.workSection)) {
    state.workSection = "all";
  }

  const banner = document.getElementById("work-banner");
  banner.innerHTML = `
    <div>
      <p class="eyebrow">${escapeHtml(work.eraName)} · ${escapeHtml(work.eraDates)}</p>
      <h1 class="work-banner-title">${escapeHtml(work.title)}</h1>
      <div class="native-label" style="font-size: 1.05rem;">${escapeHtml(work.transliteration)} · ${escapeHtml(work.nativeLabel)}</div>
      <div class="work-banner-meta">
        <span><strong>Subcollection:</strong> ${escapeHtml(work.subcollection)}</span>
        <span><strong>Attribution:</strong> ${escapeHtml(work.author)}</span>
      </div>
      <p class="section-lead">${escapeHtml(work.description)}</p>
    </div>
    <div class="work-banner-stats">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
        <span style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--ink-muted); font-weight: 700;">Edition Status</span>
        ${statusBadgeHtml(work.status, work.statusLabel)}
      </div>
      <div style="font-family: var(--font-serif); font-size: 1.35rem; font-weight: 700;">
        ${work.verseCount} total verses <span style="font-family: var(--font-sans); font-size: 0.82rem; font-weight: 500; color: var(--ink-muted);">(${poems.length} sample entries loaded)</span>
      </div>
      <div class="work-banner-actions">
        <button class="btn btn-primary" type="button" data-open-reader="${escapeHtml(work.id)}:${poems[0].no}">Read Verse ${poems[0].no}</button>
      </div>
    </div>
  `;

  const pills = document.getElementById("work-section-pills");
  pills.innerHTML = sections.map((sec) => `
    <button class="section-pill" type="button" data-work-section="${escapeHtml(sec)}" aria-pressed="${state.workSection === sec ? "true" : "false"}">
      ${sec === "all" ? `All sections (${poems.length})` : escapeHtml(sec)}
    </button>
  `).join("");

  const filteredPoems = state.workSection === "all"
    ? poems
    : poems.filter((p) => p.section === state.workSection);

  document.getElementById("work-table-count").textContent =
    `Displaying ${filteredPoems.length} of ${poems.length} indexed poems`;

  const tbody = document.getElementById("work-table-body");
  tbody.innerHTML = filteredPoems.map((p) => `
    <tr>
      <td class="poem-num" data-label="No.">${String(p.no).padStart(2, "0")}</td>
      <td data-label="First line">
        <button class="poem-row-link" type="button" data-open-reader="${escapeHtml(work.id)}:${p.no}">
          ${escapeHtml(p.firstLine)}
        </button>
      </td>
      <td data-label="Theme">${escapeHtml(p.theme)}</td>
      <td data-label="English status">${statusBadgeHtml(p.status, p.statusLabel)}</td>
    </tr>
  `).join("");
}

function renderReaderView() {
  const work = WORK_MAP.get(state.workId) || ALL_WORKS[0];
  state.workId = work.id;
  const poems = getPoemsForWork(work.id);
  let idx = poems.findIndex((p) => p.no === Number(state.poemNo));
  if (idx === -1) idx = 0;
  const poem = poems[idx];
  state.poemNo = poem.no;

  const jumpSelect = document.getElementById("reader-jump-select");
  jumpSelect.innerHTML = poems.map((p) => `
    <option value="${p.no}" ${p.no === poem.no ? "selected" : ""}>Verse ${p.no} · ${escapeHtml(p.theme)}</option>
  `).join("");

  document.getElementById("reader-heading").innerHTML = `
    <p class="eyebrow">${escapeHtml(work.title)} · ${escapeHtml(poem.section)}</p>
    <h1>Verse ${poem.no}: ${escapeHtml(poem.theme)}</h1>
    <div class="reader-meta-row">
      <span>${escapeHtml(work.eraName)} (${escapeHtml(work.eraDates)})</span>
      <span>·</span>
      <span>${escapeHtml(work.author)}</span>
    </div>
  `;

  document.getElementById("reader-script-tag").textContent = work.nativeLabel;
  document.getElementById("reader-original").textContent = poem.original;
  document.getElementById("reader-transliteration").textContent = poem.transliteration;

  document.getElementById("reader-meaning").innerHTML = poem.meanings.map((m) => `
    <li class="meaning-item">
      <span class="meaning-term">${escapeHtml(m.term)}</span>
      <span class="meaning-gloss">${escapeHtml(m.gloss)}</span>
    </li>
  `).join("");

  const badgeLabel = poem.status === "ai"
    ? "AI translation"
    : poem.status === "complete"
      ? "Editorial translation"
      : "Provisional draft";
  document.getElementById("reader-translation-badge").innerHTML = statusBadgeHtml(poem.status, badgeLabel);
  document.getElementById("reader-translation").textContent = poem.translation;
  document.getElementById("reader-explanation").textContent = poem.explanation;

  const prevBtn = document.getElementById("reader-prev-btn");
  const nextBtn = document.getElementById("reader-next-btn");
  const prevPoem = idx > 0 ? poems[idx - 1] : null;
  const nextPoem = idx < poems.length - 1 ? poems[idx + 1] : null;

  prevBtn.disabled = !prevPoem;
  prevBtn.dataset.targetPoem = prevPoem ? String(prevPoem.no) : "";
  document.getElementById("reader-prev-label").textContent = prevPoem
    ? `Verse ${prevPoem.no} · ${prevPoem.theme}`
    : "Start of work";

  nextBtn.disabled = !nextPoem;
  nextBtn.dataset.targetPoem = nextPoem ? String(nextPoem.no) : "";
  document.getElementById("reader-next-label").textContent = nextPoem
    ? `Verse ${nextPoem.no} · ${nextPoem.theme}`
    : "End of sample";
}

/* =========================================================================
   VIEW SWITCHING & HASH ROUTER
   ========================================================================= */
function updateNavAndCrumb() {
  const work = WORK_MAP.get(state.workId) || ALL_WORKS[0];

  document.querySelectorAll(".view-tab").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.switchView === state.view ? "true" : "false");
  });

  document.querySelectorAll("#site-menu a").forEach((link) => {
    const nav = link.dataset.nav;
    const active =
      (state.view === "home" && nav === "home") ||
      ((state.view === "collections" || state.view === "work" || state.view === "reader") && nav === "collections");
    if (active) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const crumb = document.getElementById("view-crumb");
  if (state.view === "home") crumb.textContent = "Home · Overview";
  else if (state.view === "collections") crumb.textContent = "Collections · 7 Eras";
  else if (state.view === "work") crumb.textContent = `Work · ${work.title}`;
  else if (state.view === "reader") crumb.textContent = `Reader · ${work.title} #${state.poemNo}`;
}

function showView(viewName, options = {}) {
  const { scrollToId = null, skipScrollTop = false, updateHash = true } = options;
  state.view = viewName;

  Object.entries(views).forEach(([key, el]) => {
    el.hidden = key !== viewName;
  });

  if (viewName === "home") {
    renderHomeSearchResults();
  } else if (viewName === "collections") {
    renderCatalogue();
  } else if (viewName === "work") {
    renderWorkView();
  } else if (viewName === "reader") {
    renderReaderView();
  }

  updateNavAndCrumb();

  if (updateHash) {
    let nextHash = "#home";
    if (viewName === "collections") {
      nextHash = scrollToId ? `#collections/${scrollToId}` : "#collections";
    } else if (viewName === "work") {
      nextHash = `#work/${state.workId}`;
    } else if (viewName === "reader") {
      nextHash = `#reader/${state.workId}/${state.poemNo}`;
    }
    if (window.location.hash !== nextHash) {
      history.replaceState(null, "", nextHash);
    }
  }

  if (scrollToId) {
    requestAnimationFrame(() => {
      const target = document.getElementById(scrollToId);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  } else if (!skipScrollTop) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function applyHashRoute() {
  const raw = (window.location.hash || "#home").replace(/^#/, "");
  const parts = raw.split("/");
  const head = parts[0] || "home";

  if (head === "collections") {
    const eraId = parts[1] && ERA_MAP.has(parts[1]) ? parts[1] : null;
    showView("collections", { scrollToId: eraId, updateHash: false });
  } else if (head === "work") {
    if (parts[1] && WORK_MAP.has(parts[1])) {
      state.workId = parts[1];
      state.workSection = "all";
    }
    showView("work", { updateHash: false });
  } else if (head === "reader") {
    if (parts[1] && WORK_MAP.has(parts[1])) state.workId = parts[1];
    if (parts[2] && !Number.isNaN(Number(parts[2]))) state.poemNo = Number(parts[2]);
    showView("reader", { updateHash: false });
  } else if (head === "culture") {
    showView("home", { scrollToId: "culture", updateHash: false });
  } else if (head === "search") {
    showView("home", { scrollToId: "search", updateHash: false });
    requestAnimationFrame(() => document.getElementById("hero-search-input").focus());
  } else if (head === "about") {
    const target = document.getElementById("about");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (head === "era-timeline-section") {
    showView("home", { scrollToId: "era-timeline-section", updateHash: false });
  } else if (ERA_MAP.has(head)) {
    showView("collections", { scrollToId: head, updateHash: false });
  } else {
    showView("home", { updateHash: false });
  }
}

/* =========================================================================
   SYNCHRONIZED SEARCH & FILTERING
   ========================================================================= */
const heroSearchInput = document.getElementById("hero-search-input");
const heroScopeSelect = document.getElementById("hero-scope");
const catalogueSearchInput = document.getElementById("catalogue-search-input");
const catalogueStatusFilter = document.getElementById("catalogue-status-filter");

function syncSearchUI() {
  if (heroSearchInput.value !== state.query) heroSearchInput.value = state.query;
  if (catalogueSearchInput.value !== state.query) catalogueSearchInput.value = state.query;
  if (heroScopeSelect.value !== state.scope) heroScopeSelect.value = state.scope;
  if (catalogueStatusFilter.value !== state.statusFilter) catalogueStatusFilter.value = state.statusFilter;

  document.querySelectorAll("[data-chip]").forEach((chip) => {
    chip.classList.toggle("is-active", state.query.trim().toLowerCase() === chip.dataset.chip.toLowerCase());
  });

  renderHomeSearchResults();
  if (state.view === "collections") {
    renderCatalogue();
  }
}

function resetSearchFilters() {
  state.query = "";
  state.scope = "all";
  state.statusFilter = "all";
  syncSearchUI();
}

heroSearchInput.addEventListener("input", () => {
  state.query = heroSearchInput.value;
  syncSearchUI();
});

heroScopeSelect.addEventListener("change", () => {
  state.scope = heroScopeSelect.value;
  syncSearchUI();
});

document.getElementById("hero-search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = heroSearchInput.value;
  state.scope = heroScopeSelect.value;
  showView("collections");
  syncSearchUI();
});

catalogueSearchInput.addEventListener("input", () => {
  state.query = catalogueSearchInput.value;
  syncSearchUI();
});

catalogueStatusFilter.addEventListener("change", () => {
  state.statusFilter = catalogueStatusFilter.value;
  syncSearchUI();
});

document.getElementById("catalogue-reset-btn").addEventListener("click", resetSearchFilters);
document.getElementById("home-search-clear").addEventListener("click", resetSearchFilters);
document.getElementById("home-search-open-catalogue").addEventListener("click", () => {
  showView("collections");
  syncSearchUI();
});

/* =========================================================================
   DELEGATED CLICK & CONTROL HANDLERS
   ========================================================================= */
function closeMobileMenuIfOpen() {
  const header = document.getElementById("site-header");
  const menu = document.getElementById("site-menu");
  if (!header.classList.contains("is-wide") && typeof menu.hidePopover === "function") {
    try {
      if (menu.matches(":popover-open")) menu.hidePopover();
    } catch (_) {}
  }
}

document.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-chip]");
  if (chip) {
    state.query = chip.dataset.chip;
    state.scope = "all";
    syncSearchUI();
    return;
  }

  const jumpEra = event.target.closest("[data-jump-era]");
  if (jumpEra) {
    const eraId = jumpEra.dataset.jumpEra;
    // Clear active search if it would hide the target era section
    state.query = "";
    state.scope = "all";
    state.statusFilter = "all";
    syncSearchUI();
    showView("collections", { scrollToId: eraId });
    return;
  }

  const scrollEra = event.target.closest("[data-scroll-era]");
  if (scrollEra) {
    const eraId = scrollEra.dataset.scrollEra;
    const target = document.getElementById(eraId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#collections/${eraId}`);
    } else {
      resetSearchFilters();
      showView("collections", { scrollToId: eraId });
    }
    return;
  }

  const openWork = event.target.closest("[data-open-work]");
  if (openWork) {
    event.preventDefault();
    state.workId = openWork.dataset.openWork;
    state.workSection = "all";
    showView("work");
    return;
  }

  const openReader = event.target.closest("[data-open-reader]");
  if (openReader) {
    event.preventDefault();
    const [workId, poemNo] = openReader.dataset.openReader.split(":");
    if (workId) state.workId = workId;
    if (poemNo) state.poemNo = Number(poemNo);
    showView("reader");
    return;
  }

  const switchViewBtn = event.target.closest("[data-switch-view]");
  if (switchViewBtn) {
    showView(switchViewBtn.dataset.switchView);
    return;
  }

  const workSectionBtn = event.target.closest("[data-work-section]");
  if (workSectionBtn) {
    state.workSection = workSectionBtn.dataset.workSection;
    renderWorkView();
    return;
  }

  const navLink = event.target.closest("[data-nav]");
  if (navLink) {
    event.preventDefault();
    closeMobileMenuIfOpen();
    const target = navLink.dataset.nav;
    if (target === "home") {
      showView("home");
    } else if (target === "collections") {
      showView("collections");
    } else if (target === "search") {
      showView("home", { scrollToId: "search" });
      requestAnimationFrame(() => heroSearchInput.focus());
    } else if (target === "culture") {
      showView("home", { scrollToId: "culture", updateHash: false });
      history.replaceState(null, "", "#culture");
    } else if (target === "timeline") {
      showView("home", { scrollToId: "era-timeline-section", updateHash: false });
      history.replaceState(null, "", "#era-timeline-section");
    } else if (target === "about") {
      const aboutEl = document.getElementById("about");
      if (aboutEl) aboutEl.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", "#about");
    }
  }
});

document.getElementById("header-search-btn").addEventListener("click", () => {
  if (state.view === "collections") {
    catalogueSearchInput.focus();
    catalogueSearchInput.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    showView("home", { scrollToId: "search" });
    requestAnimationFrame(() => heroSearchInput.focus());
  }
});

document.getElementById("reader-back-work").addEventListener("click", () => {
  showView("work");
});

document.getElementById("reader-jump-select").addEventListener("change", (event) => {
  state.poemNo = Number(event.target.value);
  showView("reader");
});

document.getElementById("reader-prev-btn").addEventListener("click", (event) => {
  const nextNo = Number(event.currentTarget.dataset.targetPoem);
  if (nextNo) {
    state.poemNo = nextNo;
    showView("reader");
  }
});

document.getElementById("reader-next-btn").addEventListener("click", (event) => {
  const nextNo = Number(event.currentTarget.dataset.targetPoem);
  if (nextNo) {
    state.poemNo = nextNo;
    showView("reader");
  }
});

window.addEventListener("hashchange", applyHashRoute);

/* =========================================================================
   DARK MODE TOGGLE (TWO-STATE SYSTEM-AWARE OVERRIDE)
   ========================================================================= */
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getSystemScheme() {
  return darkMediaQuery.matches ? "dark" : "light";
}

function getRenderedScheme() {
  const current = colorSchemeMeta.content;
  if (current === "light" || current === "dark") return current;
  return getSystemScheme();
}

function applyColorScheme(value) {
  colorSchemeMeta.content = value === "light" || value === "dark" ? value : "light dark";
}

document.getElementById("theme-toggle").addEventListener("click", () => {
  const target = getRenderedScheme() === "dark" ? "light" : "dark";
  const system = getSystemScheme();

  if (target !== system) {
    try { localStorage.setItem("color-scheme", target); } catch (_) {}
    applyColorScheme(target);
  } else {
    try { localStorage.removeItem("color-scheme"); } catch (_) {}
    applyColorScheme("light dark");
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === "color-scheme") {
    applyColorScheme(event.newValue);
  }
});

/* =========================================================================
   RESPONSIVE NAVBAR MEASUREMENT (INLINE WHEN IT FITS, POPOVER WHEN NARROW)
   ========================================================================= */
(function setupResponsiveNavbar() {
  const header = document.getElementById("site-header");
  const inner = document.getElementById("header-inner");
  const menu = document.getElementById("site-menu");
  let lastWidth = 0;

  function updateNavLayout(force = false) {
    const currentWidth = header.clientWidth;
    const currentlyWide = header.classList.contains("is-wide");

    if (!force && !currentlyWide && currentWidth <= lastWidth) {
      lastWidth = currentWidth;
      return;
    }
    lastWidth = currentWidth;

    let wasOpen = false;
    if (!currentlyWide) {
      try { wasOpen = menu.matches(":popover-open"); } catch (_) {}
    }

    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

    if (!fitsInline) {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen && typeof menu.showPopover === "function") {
        try { menu.showPopover(); } catch (_) {}
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  }

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => updateNavLayout(false));
    ro.observe(header);
    ro.observe(menu);
  } else {
    window.addEventListener("resize", () => updateNavLayout(true));
  }

  updateNavLayout(true);
})();

/* =========================================================================
   INITIALIZE PAGE
   ========================================================================= */
renderFeaturedCollections();
renderEraTimeline();
applyHashRoute();
