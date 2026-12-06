(() => {
  "use strict";

  /* ========================================================================
     Data Layer — 100% Original Fictional Brand (ARGENT) & Inventory
     ======================================================================== */

  const ANNOUNCEMENTS = [
    "Complimentary Insured Shipping on All Orders Above \u20B91,499",
    "New Atelier Drop \u2014 Extra 10% Off Your First Sterling Order \u00B7 Code: ARGENT10",
    "Buy Any 2 Silver Pieces & Unlock Instant \u20B9400 Savings \u00B7 Code: DUO400",
  ];

  const CATEGORIES = [
    { slug: "bracelets", label: "Bracelets", bg: ["#fff2f6", "#f8d4e0"] },
    { slug: "earrings", label: "Earrings", bg: ["#f4f2fb", "#e2dbf4"] },
    { slug: "toe-rings", label: "Toe Rings", bg: ["#fdf5ef", "#f4dece"] },
    { slug: "rings", label: "Rings", bg: ["#f2f6fb", "#dae5f3"] },
    { slug: "necklaces", label: "Necklaces", bg: ["#fbf3f7", "#efd3e2"] },
    { slug: "anklets", label: "Anklets", bg: ["#f3f8f6", "#d8eae3"] },
  ];

  const BUDGET_TIERS = [
    { maxPrice: 1999, label: "Under \u20B91999", shortPrice: "\u20B91999" },
    { maxPrice: 2999, label: "Under \u20B92999", shortPrice: "\u20B92999" },
    { maxPrice: 4999, label: "Under \u20B94999", shortPrice: "\u20B94999" },
    { maxPrice: 7999, label: "Under \u20B97999", shortPrice: "\u20B97999" },
  ];

  const TRIPTYCH_PANELS = [
    {
      title: "Layered Necklaces",
      href: "#/collection?category=necklaces",
      cat: "necklaces",
      variant: 1,
      bg: ["#f9e6ee", "#e4c2d1", "#c598ad"],
    },
    {
      title: "Signature Solitaire Rings",
      href: "#/collection?category=rings",
      cat: "rings",
      variant: 0,
      bg: ["#eef1f8", "#d3dce9", "#a8b6cb"],
    },
    {
      title: "Sculpted Silver Cuffs",
      href: "#/collection?category=bracelets",
      cat: "bracelets",
      variant: 1,
      bg: ["#f8efe9", "#e8d2c5", "#c8a999"],
    },
  ];

  const BRAND_SLIDES = [
    {
      kicker: "ARGENT SILVER ATELIER",
      title: "Pure 925 Sterling, Finished for Everyday Light",
      bg: ["#232734", "#3b3246", "#584355"],
      accent: "#ffd9e4",
      cat: "necklaces",
      variant: 2,
    },
    {
      kicker: "HALLMARKED CRAFTSMANSHIP",
      title: "Triple-Layer Rhodium Shine That Resists Humidity",
      bg: ["#282d3a", "#3a4256", "#535b72"],
      accent: "#e2e8f5",
      cat: "rings",
      variant: 2,
    },
    {
      kicker: "BENGALURU STUDIO SMALL BATCHES",
      title: "Skin-Safe, Nickel-Free Silversmithing Built to Endure",
      bg: ["#352831", "#523947", "#725260"],
      accent: "#fde2ea",
      cat: "bracelets",
      variant: 0,
    },
  ];

  const OCCASIONS = [
    { slug: "daily-wear", label: "Daily Wear", bg: ["#fff4f7", "#f5d7e2"], cat: "bracelets" },
    { slug: "party-wear", label: "Party Wear", bg: ["#f3effa", "#dcd3ee"], cat: "necklaces" },
    { slug: "office-wear", label: "Office Wear", bg: ["#f2f5f9", "#d8e1ec"], cat: "earrings" },
    { slug: "kids-wear", label: "Kids Wear", bg: ["#fdf6ee", "#f3e1cc"], cat: "anklets" },
  ];

  const OFFERS = [
    { code: "ARGENT10", desc: "Flat 10% off on your first sterling silver order above \u20B91,199." },
    { code: "DUO400", desc: "Save \u20B9400 instantly when you pair any two pieces in your bag." },
    { code: "PREPAID5", desc: "Extra 5% savings automatically unlocked on UPI and card checkout." },
  ];

  const RING_SIZES = ["12", "13", "14", "15", "16", "17", "18", "19", "20"];

  const TESTIMONIALS = [
    {
      name: "Meera Subramanian",
      city: "Chennai",
      product: "Luna Box Chain Bracelet",
      productSlug: "luna-box-chain-bracelet",
      rating: 5,
      quote: "Featherlight on the wrist and has not lost a hint of shine after three months of daily wear. The rhodium coat feels genuinely luxe.",
    },
    {
      name: "Ananya Deshmukh",
      city: "Pune",
      product: "Clover Bead Adjustable Toe Rings",
      productSlug: "clover-bead-toe-rings",
      rating: 5,
      quote: "Finally found toe rings that never pinch inside closed shoes. The subtle beadwork catches sunlight without looking bulky.",
    },
    {
      name: "Rhea Chatterjee",
      city: "Kolkata",
      product: "Aurora Pearl Bar Necklace",
      productSlug: "aurora-pearl-bar-pendant",
      rating: 5,
      quote: "Wore this to a work summit and an evening dinner back-to-back. Packaging arrived with a crisp 925 certificate and polishing cloth.",
    },
    {
      name: "Kavita Nair",
      city: "Kochi",
      product: "Whisper Bell Silver Anklet",
      productSlug: "ghungroo-whisper-anklet",
      rating: 5,
      quote: "Soft musical chime rather than loud clinking, and the clasp locks securely. Ordered a second pair for my sister the same week.",
    },
    {
      name: "Nidhi Malhotra",
      city: "Gurugram",
      product: "Aria Solitaire Promise Ring",
      productSlug: "aria-solitaire-band-ring",
      rating: 5,
      quote: "The prong setting sits low so it never snags on knits. Everyone at the studio thought it was white gold until I told them it is sterling silver.",
    },
    {
      name: "Divya Kulkarni",
      city: "Bengaluru",
      product: "Tiny Star Kids Silver Anklets",
      productSlug: "tiny-star-kids-anklet-pair",
      rating: 5,
      quote: "Smooth edges, zero nickel irritation, and adjustable links that grow with my toddler. Thoughtful craftsmanship from start to finish.",
    },
  ];

  const PRODUCTS = [
    {
      slug: "luna-box-chain-bracelet",
      name: "Luna Box Chain Bracelet",
      category: "bracelets",
      categoryLabel: "Bracelets",
      comparePrice: 2299,
      salePrice: 1799,
      rating: 4.9,
      reviewCount: 128,
      bestseller: true,
      inStock: true,
      lowStockCount: 3,
      occasion: "daily-wear",
      createdAt: "2026-10-12",
      glyphStyle: 0,
      palettes: [
        ["#fff5f8", "#f6d7e2"],
        ["#fdf4f1", "#f2dad0"],
        ["#f5f4fb", "#e1ddf1"],
        ["#faf6f2", "#ebdacc"],
        ["#f2f5f9", "#dae2ee"],
      ],
      description: "A fluid Italian-inspired box chain bracelet centered with a hand-polished crescent bar. Engineered in pure 925 sterling silver with triple-layer rhodium finishing to resist everyday moisture and perfume.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "5.4 g",
        "Length": "16.5 cm + 2.5 cm extender",
        "Finish": "Anti-tarnish Rhodium Polish",
        "Clasp": "Spring Lobster Clasp",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "verve-twisted-silver-cuff",
      name: "Verve Twisted Silver Cuff",
      category: "bracelets",
      categoryLabel: "Bracelets",
      comparePrice: 4499,
      salePrice: 3499,
      rating: 4.8,
      reviewCount: 84,
      bestseller: true,
      inStock: true,
      lowStockCount: 2,
      occasion: "office-wear",
      createdAt: "2026-11-04",
      glyphStyle: 1,
      palettes: [
        ["#f4f6fa", "#dce3ef"],
        ["#fff5f8", "#f5d7e3"],
        ["#f6f4fa", "#e3ddf0"],
        ["#f9f5f0", "#e9dcd0"],
        ["#f2f7f5", "#d8e9e2"],
      ],
      description: "Architectural open cuff formed from two hand-twisted ribbons of solid sterling silver. Balanced weight gives a poised presence over crisp shirts or evening drapes.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "13.8 g",
        "Inner Diameter": "58 mm (gently adjustable)",
        "Finish": "High-gloss Rhodium Coat",
        "Closure": "Open Slip-On Cuff",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "pebble-charm-kids-bracelet",
      name: "Pebble Charm Silver Bracelet",
      category: "bracelets",
      categoryLabel: "Bracelets",
      comparePrice: 1899,
      salePrice: 1499,
      rating: 4.9,
      reviewCount: 56,
      bestseller: false,
      inStock: true,
      lowStockCount: 4,
      occasion: "kids-wear",
      createdAt: "2026-11-28",
      glyphStyle: 2,
      palettes: [
        ["#fdf7f0", "#f3dfcc"],
        ["#fff4f7", "#f6d7e2"],
        ["#f3f8f6", "#d8eae3"],
        ["#f5f4fb", "#e3def3"],
        ["#f4f7fb", "#dce5f2"],
      ],
      description: "Smooth rounded pebble charms strung along a soft cable chain designed specifically for sensitive young skin. Nickel-free, lead-free, and fitted with extra sizing loops as children grow.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "4.2 g",
        "Length": "12.5 cm + 2.5 cm growth rings",
        "Finish": "Hypoallergenic Pure Silver Polish",
        "Clasp": "Rounded Safety Clasp",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "dewdrop-cz-stud-earrings",
      name: "Dewdrop Halo Stud Earrings",
      category: "earrings",
      categoryLabel: "Earrings",
      comparePrice: 1699,
      salePrice: 1299,
      rating: 4.9,
      reviewCount: 194,
      bestseller: true,
      inStock: true,
      lowStockCount: 5,
      occasion: "daily-wear",
      createdAt: "2026-09-18",
      glyphStyle: 0,
      palettes: [
        ["#f7f4fb", "#e5dcf3"],
        ["#fff5f8", "#f7d9e4"],
        ["#f3f7fa", "#dae6f0"],
        ["#faf6f2", "#ebdccc"],
        ["#f5f7f4", "#dde6da"],
      ],
      description: "Teardrop-cut AAA zircon solitaires encircled by a whisper-thin sterling halo. Designed with flat-back comfort push posts so you can wear them from morning coffee to midnight.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "2.6 g (pair)",
        "Dimensions": "8 mm x 6 mm",
        "Stone": "Hand-set AAA Cubic Zirconia",
        "Backing": "Friction Push Back with Silicone Lock",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "solstice-sculpted-hoops",
      name: "Solstice Sculpted Midi Hoops",
      category: "earrings",
      categoryLabel: "Earrings",
      comparePrice: 2899,
      salePrice: 2299,
      rating: 4.8,
      reviewCount: 112,
      bestseller: true,
      inStock: true,
      lowStockCount: 3,
      occasion: "office-wear",
      createdAt: "2026-11-22",
      glyphStyle: 1,
      palettes: [
        ["#f3f6fa", "#dce4f0"],
        ["#fff5f8", "#f6d7e3"],
        ["#fdf7f1", "#f1dfd0"],
        ["#f6f4fb", "#e3dcf1"],
        ["#f2f7f6", "#d8eae6"],
      ],
      description: "Hollow-formed sterling midi hoops with a gently tapered crescent profile that delivers bold sculptural shine at featherlight comfort. Snaps shut cleanly with an integrated click-top hinge.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "4.9 g (pair)",
        "Outer Diameter": "22 mm",
        "Finish": "Mirror Rhodium Polish",
        "Closure": "Integrated Click-Top Hinge",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "vesper-chandelier-drops",
      name: "Vesper Lattice Drop Earrings",
      category: "earrings",
      categoryLabel: "Earrings",
      comparePrice: 5699,
      salePrice: 4499,
      rating: 4.9,
      reviewCount: 67,
      bestseller: false,
      inStock: false,
      lowStockCount: 0,
      occasion: "party-wear",
      createdAt: "2026-10-02",
      glyphStyle: 2,
      palettes: [
        ["#f6f2fa", "#e2d6ef"],
        ["#fff4f7", "#f4d4e0"],
        ["#f2f5fa", "#d8e1f0"],
        ["#faf5f1", "#ecdbce"],
        ["#f5f3f8", "#dfd9ea"],
      ],
      description: "Articulated geometric drop earrings crafted in filigree silver lattice with faceted star-cut stones that sway gracefully under evening lights.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "8.4 g (pair)",
        "Drop Length": "42 mm",
        "Stone": "Marquise & Round AAA Zirconia",
        "Backing": "Post & Butterfly Clutch",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "clover-bead-toe-rings",
      name: "Clover Bead Adjustable Toe Rings",
      category: "toe-rings",
      categoryLabel: "Toe Rings",
      comparePrice: 1199,
      salePrice: 899,
      rating: 4.9,
      reviewCount: 215,
      bestseller: true,
      inStock: true,
      lowStockCount: 6,
      occasion: "daily-wear",
      createdAt: "2026-08-25",
      glyphStyle: 0,
      palettes: [
        ["#fdf5ef", "#f4dece"],
        ["#fff4f7", "#f6d6e2"],
        ["#f4f7f5", "#dbe9e1"],
        ["#f6f4fb", "#e3dcf1"],
        ["#f3f6fa", "#dce4ef"],
      ],
      description: "A finely beaded four-leaf motif toe ring pair crafted with contoured comfort-fit open bands. Smoothly tapered ends ensure zero pinching in sandals or sneakers.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "3.1 g (pair)",
        "Size": "Free Size Adjustable Band",
        "Finish": "Soft Oxidised & Bright Silver Highlight",
        "Set Includes": "Pair of 2 Toe Rings",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "marigold-filigree-toe-rings",
      name: "Marigold Filigree Toe Ring Pair",
      category: "toe-rings",
      categoryLabel: "Toe Rings",
      comparePrice: 1599,
      salePrice: 1199,
      rating: 4.7,
      reviewCount: 91,
      bestseller: false,
      inStock: true,
      lowStockCount: 4,
      occasion: "party-wear",
      createdAt: "2026-11-15",
      glyphStyle: 1,
      palettes: [
        ["#fff5f7", "#f5d7e2"],
        ["#fdf6ef", "#f3dfcf"],
        ["#f6f3fa", "#e3d9f1"],
        ["#f4f7f9", "#dce5ee"],
        ["#f3f8f5", "#d9eae1"],
      ],
      description: "Petal-carved floral discs inspired by heritage silver craft, scaled down for modern festive wear. Hand-buffed edges keep every step effortless.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "3.8 g (pair)",
        "Size": "Free Size Adjustable Band",
        "Finish": "Dual-tone Satin & Mirror Polish",
        "Set Includes": "Pair of 2 Toe Rings",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "ribbon-twist-toe-rings",
      name: "Ribbon Twist Minimal Toe Rings",
      category: "toe-rings",
      categoryLabel: "Toe Rings",
      comparePrice: 1399,
      salePrice: 1099,
      rating: 4.8,
      reviewCount: 63,
      bestseller: false,
      inStock: false,
      lowStockCount: 0,
      occasion: "daily-wear",
      createdAt: "2026-09-09",
      glyphStyle: 2,
      palettes: [
        ["#f4f6f9", "#dce3ee"],
        ["#fdf5f0", "#f2ddce"],
        ["#fff4f7", "#f5d6e2"],
        ["#f5f4fa", "#e2ddf1"],
        ["#f3f7f5", "#d8e9e1"],
      ],
      description: "Twin braided silver strands forming a sleek minimalist band that sits flush against the toe. Designed for understated everyday comfort.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "2.8 g (pair)",
        "Size": "Free Size Adjustable Band",
        "Finish": "Mirror Rhodium Finish",
        "Set Includes": "Pair of 2 Toe Rings",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "aria-solitaire-band-ring",
      name: "Aria Solitaire Promise Ring",
      category: "rings",
      categoryLabel: "Rings",
      comparePrice: 3199,
      salePrice: 2499,
      rating: 4.9,
      reviewCount: 176,
      bestseller: true,
      inStock: true,
      lowStockCount: 3,
      occasion: "party-wear",
      createdAt: "2026-10-19",
      glyphStyle: 0,
      palettes: [
        ["#f2f6fb", "#dae5f3"],
        ["#fff5f8", "#f6d7e3"],
        ["#f6f4fb", "#e3ddf2"],
        ["#fdf6f1", "#f1dfd0"],
        ["#f3f8f7", "#d8ebe7"],
      ],
      description: "A 6 mm brilliant-cut solitaire cradled in a four-claw cathedral gallery over a comfort-curve sterling shank. Low-profile engineering keeps the stone radiant without catching on fabrics.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "3.4 g",
        "Stone": "6 mm Round Brilliant AAA Zirconia",
        "Sizes Available": "Indian Ring Sizes 12 to 20",
        "Finish": "Platinum-tone Rhodium Plating",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "reed-stackable-silver-ring",
      name: "Reed Stackable Chevron Ring",
      category: "rings",
      categoryLabel: "Rings",
      comparePrice: 1999,
      salePrice: 1599,
      rating: 4.8,
      reviewCount: 104,
      bestseller: false,
      inStock: true,
      lowStockCount: 4,
      occasion: "office-wear",
      createdAt: "2026-11-29",
      glyphStyle: 1,
      palettes: [
        ["#faf6f8", "#edd9e2"],
        ["#f3f6fa", "#dce5f1"],
        ["#fdf7f1", "#f1dfd1"],
        ["#f5f4fb", "#e2ddf1"],
        ["#f2f7f5", "#d9eae2"],
      ],
      description: "A crisp geometric V-chevron band micro-set with alternating silver beads and shimmer accents. Designed to wear solo for minimalist restraint or nested beside solitaires.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "2.2 g",
        "Band Width": "2.1 mm",
        "Sizes Available": "Indian Ring Sizes 12 to 20",
        "Finish": "High-gloss Rhodium Coat",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "celeste-emerald-cut-ring",
      name: "Celeste Prism Cocktail Ring",
      category: "rings",
      categoryLabel: "Rings",
      comparePrice: 6299,
      salePrice: 4899,
      rating: 4.9,
      reviewCount: 49,
      bestseller: false,
      inStock: true,
      lowStockCount: 2,
      occasion: "party-wear",
      createdAt: "2026-11-25",
      glyphStyle: 2,
      palettes: [
        ["#f5f2fb", "#e1d7f0"],
        ["#f2f6fb", "#d8e3f2"],
        ["#fff5f8", "#f6d7e3"],
        ["#faf5f1", "#ecdbce"],
        ["#f3f7f6", "#d9e9e5"],
      ],
      description: "Step-cut octagonal prism center stone framed by baguette shoulder stones in solid 925 sterling silver. Engineered for gallery-grade clarity and dramatic evening reflection.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "6.1 g",
        "Center Stone": "9 mm x 7 mm Step-Cut AAA Zirconia",
        "Sizes Available": "Indian Ring Sizes 12 to 20",
        "Finish": "Triple Rhodium Mirror Finish",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "aurora-pearl-bar-pendant",
      name: "Aurora Pearl Bar Necklace",
      category: "necklaces",
      categoryLabel: "Necklaces",
      comparePrice: 3499,
      salePrice: 2799,
      rating: 4.9,
      reviewCount: 162,
      bestseller: true,
      inStock: true,
      lowStockCount: 3,
      occasion: "office-wear",
      createdAt: "2026-10-28",
      glyphStyle: 0,
      palettes: [
        ["#fbf3f7", "#efd3e2"],
        ["#f4f6fa", "#dce4f0"],
        ["#fdf7f1", "#f2dfd0"],
        ["#f6f4fb", "#e3ddf1"],
        ["#f3f8f6", "#d9ebe4"],
      ],
      description: "Three luminous freshwater-style pearls poised along a gently curved sterling silver bar, suspended from a diamond-cut cable chain that rests right at the collarbone.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "5.1 g",
        "Chain Length": "40 cm + 5 cm extender",
        "Pendant Width": "26 mm",
        "Finish": "Anti-tarnish Rhodium Polish",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "starlight-layered-chain",
      name: "Starlight Dual Layered Necklace",
      category: "necklaces",
      categoryLabel: "Necklaces",
      comparePrice: 5299,
      salePrice: 4199,
      rating: 4.8,
      reviewCount: 88,
      bestseller: false,
      inStock: true,
      lowStockCount: 3,
      occasion: "party-wear",
      createdAt: "2026-11-27",
      glyphStyle: 1,
      palettes: [
        ["#f5f3fb", "#e1daf1"],
        ["#fff5f8", "#f6d7e3"],
        ["#f2f6fb", "#d9e4f2"],
        ["#fdf6f1", "#f1dfd0"],
        ["#f4f7f5", "#dae9e2"],
      ],
      description: "Two pre-layered sterling chains joined at one tangle-resistant clasp: an upper satellite bead choker paired with a longer starburst medallion pendant.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "7.9 g",
        "Chain Lengths": "38 cm & 44 cm + 4 cm extender",
        "Pendant": "14 mm Engraved North Star Disc",
        "Finish": "Mirror Rhodium Coat",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "heirloom-herringbone-collar",
      name: "Heirloom Herringbone Collar",
      category: "necklaces",
      categoryLabel: "Necklaces",
      comparePrice: 9499,
      salePrice: 7499,
      rating: 5.0,
      reviewCount: 41,
      bestseller: false,
      inStock: true,
      lowStockCount: 2,
      occasion: "party-wear",
      createdAt: "2026-11-30",
      glyphStyle: 2,
      palettes: [
        ["#f3f5fa", "#dadfed"],
        ["#fbf3f7", "#edd2e0"],
        ["#faf6f1", "#ecdbca"],
        ["#f5f3fa", "#e0d9ef"],
        ["#f2f7f6", "#d8eae5"],
      ],
      description: "Our signature liquid-silver 5 mm herringbone collar woven from flat interlocking sterling links that drape like silk metal across the neckline.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "22.6 g",
        "Width & Length": "5 mm wide \u00B7 41 cm + 3 cm extender",
        "Finish": "Atelier Liquid Mirror Rhodium",
        "Packaging": "Rigid Keepsake Travel Case",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "ghungroo-whisper-anklet",
      name: "Whisper Bell Silver Anklet",
      category: "anklets",
      categoryLabel: "Anklets",
      comparePrice: 2499,
      salePrice: 1899,
      rating: 4.9,
      reviewCount: 148,
      bestseller: true,
      inStock: true,
      lowStockCount: 4,
      occasion: "daily-wear",
      createdAt: "2026-09-30",
      glyphStyle: 0,
      palettes: [
        ["#f3f8f6", "#d8eae3"],
        ["#fff5f8", "#f6d7e3"],
        ["#fdf6ef", "#f2dece"],
        ["#f5f4fb", "#e2ddf1"],
        ["#f2f6fa", "#dbe4f0"],
      ],
      description: "A graceful single sterling anklet accented with micro hand-tuned silver bells spaced along a supple curb chain. Waterproof and comfortable for everyday movement.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "7.2 g (single anklet)",
        "Length": "24 cm + 2.5 cm extender",
        "Finish": "Bright Rhodium Anti-Tarnish",
        "Clasp": "Heavy-duty S-Hook with Safety Loop",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "tiny-star-kids-anklet-pair",
      name: "Tiny Star Kids Silver Anklets",
      category: "anklets",
      categoryLabel: "Anklets",
      comparePrice: 2199,
      salePrice: 1699,
      rating: 4.9,
      reviewCount: 74,
      bestseller: false,
      inStock: true,
      lowStockCount: 5,
      occasion: "kids-wear",
      createdAt: "2026-11-18",
      glyphStyle: 1,
      palettes: [
        ["#fdf7ef", "#f3e0cc"],
        ["#f3f8f6", "#d9ebe4"],
        ["#fff5f8", "#f6d7e3"],
        ["#f4f6fa", "#dce4f0"],
        ["#f6f4fb", "#e3ddf1"],
      ],
      description: "A cheerful pair of sterling silver anklets accented with smooth miniature star charms and rounded jingle beads, finished nickel-free for delicate children's ankles.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "6.8 g (pair)",
        "Length": "15.5 cm + 2.5 cm extender",
        "Finish": "Skin-Safe Mirror Polish",
        "Set Includes": "Pair of 2 Kids Anklets",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
    {
      slug: "cascadia-double-strand-anklet",
      name: "Cascadia Double Strand Anklet",
      category: "anklets",
      categoryLabel: "Anklets",
      comparePrice: 3699,
      salePrice: 2899,
      rating: 4.8,
      reviewCount: 52,
      bestseller: false,
      inStock: false,
      lowStockCount: 0,
      occasion: "party-wear",
      createdAt: "2026-11-26",
      glyphStyle: 2,
      palettes: [
        ["#f5f3fb", "#e0d8f0"],
        ["#f3f8f6", "#d8eae3"],
        ["#fff5f8", "#f6d7e3"],
        ["#f2f6fb", "#dae4f2"],
        ["#fdf6f0", "#f2dece"],
      ],
      description: "Twin cascading sterling strands pairing a smooth snake chain with a station-set zircon shimmer chain for luminous festive and resort styling.",
      details: {
        "Metal Purity": "925 Hallmarked Sterling Silver",
        "Weight": "9.4 g (single double-strand)",
        "Length": "24.5 cm + 2.5 cm extender",
        "Stone": "Bezel-set Micro AAA Zirconia",
        "Finish": "Anti-tarnish Rhodium Finish",
        "Certification": "ARGENT 925 Authenticity Card",
      },
    },
  ];

  const MAX_PRODUCT_PRICE = Math.max(...PRODUCTS.map((p) => p.salePrice));
  const IN_STOCK_COUNT = PRODUCTS.filter((p) => p.inStock).length;
  const OUT_OF_STOCK_COUNT = PRODUCTS.length - IN_STOCK_COUNT;

  /* ========================================================================
     State
     ======================================================================== */

  const state = {
    announcementIdx: 0,
    heroIdx: 0,
    heroTimer: null,
    brandIdx: 0,
    brandTimer: null,
    announcementTimer: null,
    testimonialIdx: 0,
    cart: [], // [{ slug, qty, size }]
    collectionFilters: {
      inStock: false,
      outOfStock: false,
      priceFrom: "",
      priceTo: "",
      categories: [],
      occasion: "",
      query: "",
      sort: "featured",
    },
    activePdpSlug: null,
    pdpSlideIdx: 0,
    pdpQty: 1,
    pdpRingSize: "14",
    lastFocusedBeforeDialog: null,
  };

  /* ========================================================================
     Formatting & Helpers
     ======================================================================== */

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatINR(num) {
    return "\u20B9" + Number(num).toLocaleString("en-IN");
  }

  function discountPercent(product) {
    return Math.round(((product.comparePrice - product.salePrice) / product.comparePrice) * 100);
  }

  function escapeHTML(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function renderStarsHTML(rating = 5) {
    const rounded = Math.round(rating);
    let out = '<span class="stars-row" aria-label="' + rating + ' out of 5 stars">';
    for (let i = 1; i <= 5; i++) {
      const filled = i <= rounded ? "currentColor" : "none";
      out += `<svg width="15" height="15" viewBox="0 0 24 24" fill="${filled}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z"/></svg>`;
    }
    out += "</span>";
    return out;
  }

  /* ========================================================================
     Bespoke Inline SVG Generators (Zero External Images)
     ======================================================================== */

  let svgUid = 0;

  function jewelleryGlyphPaths(category, styleVariant, metalId, accentId) {
    if (category === "bracelets") {
      if (styleVariant === 0) {
        return `
          <ellipse cx="160" cy="170" rx="82" ry="52" fill="none" stroke="url(#${metalId})" stroke-width="7"/>
          <ellipse cx="160" cy="170" rx="82" ry="52" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="6 8" opacity="0.7"/>
          <path d="M128 219 Q160 232 192 219" fill="none" stroke="url(#${metalId})" stroke-width="9" stroke-linecap="round"/>
          <circle cx="160" cy="224" r="7" fill="url(#${accentId})" stroke="#ffffff" stroke-width="1.5"/>
        `;
      }
      if (styleVariant === 1) {
        return `
          <path d="M88 184 C74 134 114 102 162 104 C210 106 244 138 232 184" fill="none" stroke="url(#${metalId})" stroke-width="13" stroke-linecap="round"/>
          <path d="M98 188 C90 144 122 118 162 120 C202 122 230 146 222 188" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
          <circle cx="88" cy="184" r="6" fill="url(#${metalId})"/>
          <circle cx="232" cy="184" r="6" fill="url(#${metalId})"/>
        `;
      }
      return `
        <ellipse cx="160" cy="166" rx="76" ry="48" fill="none" stroke="url(#${metalId})" stroke-width="5.5"/>
        <circle cx="118" cy="205" r="10" fill="url(#${metalId})" stroke="#ffffff" stroke-width="1.5"/>
        <circle cx="160" cy="216" r="12" fill="url(#${accentId})" stroke="#ffffff" stroke-width="1.8"/>
        <circle cx="202" cy="205" r="10" fill="url(#${metalId})" stroke="#ffffff" stroke-width="1.5"/>
      `;
    }

    if (category === "earrings") {
      if (styleVariant === 0) {
        return `
          <g transform="translate(-44, 0)">
            <path d="M160 116 C178 142 184 162 184 176 A24 24 0 1 1 136 176 C136 162 142 142 160 116Z" fill="url(#${metalId})" stroke="#ffffff" stroke-width="2"/>
            <path d="M160 132 C170 149 173 162 173 172 A13 13 0 1 1 147 172 C147 162 150 149 160 132Z" fill="url(#${accentId})"/>
          </g>
          <g transform="translate(44, 16)">
            <path d="M160 116 C178 142 184 162 184 176 A24 24 0 1 1 136 176 C136 162 142 142 160 116Z" fill="url(#${metalId})" stroke="#ffffff" stroke-width="2"/>
            <path d="M160 132 C170 149 173 162 173 172 A13 13 0 1 1 147 172 C147 162 150 149 160 132Z" fill="url(#${accentId})"/>
          </g>
        `;
      }
      if (styleVariant === 1) {
        return `
          <circle cx="122" cy="166" r="42" fill="none" stroke="url(#${metalId})" stroke-width="11"/>
          <path d="M92 145 A42 42 0 0 1 152 145" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
          <circle cx="198" cy="176" r="42" fill="none" stroke="url(#${metalId})" stroke-width="11"/>
          <path d="M168 155 A42 42 0 0 1 228 155" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
        `;
      }
      return `
        <g transform="translate(-40, 0)">
          <circle cx="160" cy="108" r="9" fill="url(#${metalId})"/>
          <path d="M160 118 L182 156 L160 218 L138 156 Z" fill="none" stroke="url(#${metalId})" stroke-width="5"/>
          <path d="M160 130 L172 156 L160 198 L148 156 Z" fill="url(#${accentId})" opacity="0.9"/>
        </g>
        <g transform="translate(40, 12)">
          <circle cx="160" cy="108" r="9" fill="url(#${metalId})"/>
          <path d="M160 118 L182 156 L160 218 L138 156 Z" fill="none" stroke="url(#${metalId})" stroke-width="5"/>
          <path d="M160 130 L172 156 L160 198 L148 156 Z" fill="url(#${accentId})" opacity="0.9"/>
        </g>
      `;
    }

    if (category === "toe-rings") {
      if (styleVariant === 0) {
        return `
          <g transform="translate(-38, 12)">
            <path d="M126 176 A38 38 0 1 1 194 176" fill="none" stroke="url(#${metalId})" stroke-width="10" stroke-linecap="round"/>
            <circle cx="160" cy="126" r="10" fill="url(#${accentId})" stroke="#ffffff" stroke-width="1.5"/>
            <circle cx="146" cy="134" r="6" fill="url(#${metalId})"/>
            <circle cx="174" cy="134" r="6" fill="url(#${metalId})"/>
          </g>
          <g transform="translate(38, -8)">
            <path d="M126 176 A38 38 0 1 1 194 176" fill="none" stroke="url(#${metalId})" stroke-width="10" stroke-linecap="round"/>
            <circle cx="160" cy="126" r="10" fill="url(#${accentId})" stroke="#ffffff" stroke-width="1.5"/>
            <circle cx="146" cy="134" r="6" fill="url(#${metalId})"/>
            <circle cx="174" cy="134" r="6" fill="url(#${metalId})"/>
          </g>
        `;
      }
      if (styleVariant === 1) {
        return `
          <g transform="translate(-38, 8)">
            <circle cx="160" cy="168" r="34" fill="none" stroke="url(#${metalId})" stroke-width="8"/>
            <circle cx="160" cy="134" r="16" fill="url(#${metalId})" stroke="#ffffff" stroke-width="2"/>
            <circle cx="160" cy="134" r="6" fill="url(#${accentId})"/>
          </g>
          <g transform="translate(38, -8)">
            <circle cx="160" cy="168" r="34" fill="none" stroke="url(#${metalId})" stroke-width="8"/>
            <circle cx="160" cy="134" r="16" fill="url(#${metalId})" stroke="#ffffff" stroke-width="2"/>
            <circle cx="160" cy="134" r="6" fill="url(#${accentId})"/>
          </g>
        `;
      }
      return `
        <ellipse cx="126" cy="176" rx="38" ry="26" fill="none" stroke="url(#${metalId})" stroke-width="9"/>
        <ellipse cx="126" cy="176" rx="38" ry="26" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="10 6"/>
        <ellipse cx="196" cy="154" rx="38" ry="26" fill="none" stroke="url(#${metalId})" stroke-width="9"/>
        <ellipse cx="196" cy="154" rx="38" ry="26" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="10 6"/>
      `;
    }

    if (category === "rings") {
      if (styleVariant === 0) {
        return `
          <circle cx="160" cy="182" r="56" fill="none" stroke="url(#${metalId})" stroke-width="11"/>
          <path d="M138 128 L160 98 L182 128 L160 144 Z" fill="url(#${accentId})" stroke="#ffffff" stroke-width="2"/>
          <path d="M144 128 L160 108 L176 128" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.8"/>
        `;
      }
      if (styleVariant === 1) {
        return `
          <path d="M106 168 A56 56 0 1 0 214 168" fill="none" stroke="url(#${metalId})" stroke-width="9" stroke-linecap="round"/>
          <path d="M106 168 L160 124 L214 168" fill="none" stroke="url(#${metalId})" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
          <circle cx="160" cy="124" r="7" fill="url(#${accentId})" stroke="#ffffff" stroke-width="1.5"/>
          <circle cx="140" cy="140" r="4.5" fill="#ffffff"/>
          <circle cx="180" cy="140" r="4.5" fill="#ffffff"/>
        `;
      }
      return `
        <circle cx="160" cy="188" r="54" fill="none" stroke="url(#${metalId})" stroke-width="11"/>
        <rect x="136" y="102" width="48" height="38" rx="6" fill="url(#${accentId})" stroke="url(#${metalId})" stroke-width="4"/>
        <rect x="145" y="110" width="30" height="22" rx="3" fill="none" stroke="#ffffff" stroke-width="1.6" opacity="0.85"/>
      `;
    }

    if (category === "necklaces") {
      if (styleVariant === 0) {
        return `
          <path d="M84 82 C98 188 222 188 236 82" fill="none" stroke="url(#${metalId})" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M122 162 Q160 176 198 162" fill="none" stroke="url(#${metalId})" stroke-width="7" stroke-linecap="round"/>
          <circle cx="136" cy="166" r="9" fill="#ffffff" stroke="url(#${metalId})" stroke-width="2"/>
          <circle cx="160" cy="171" r="11" fill="#ffffff" stroke="url(#${metalId})" stroke-width="2"/>
          <circle cx="184" cy="166" r="9" fill="#ffffff" stroke="url(#${metalId})" stroke-width="2"/>
        `;
      }
      if (styleVariant === 1) {
        return `
          <path d="M90 80 C106 164 214 164 230 80" fill="none" stroke="url(#${metalId})" stroke-width="3.5" stroke-dasharray="2 8" stroke-linecap="round"/>
          <path d="M78 80 C94 216 226 216 242 80" fill="none" stroke="url(#${metalId})" stroke-width="4"/>
          <circle cx="160" cy="198" r="22" fill="url(#${metalId})" stroke="#ffffff" stroke-width="2"/>
          <path d="M160 184 L163 195 L174 198 L163 201 L160 212 L157 201 L146 198 L157 195 Z" fill="#ffffff"/>
        `;
      }
      return `
        <path d="M76 92 C92 214 228 214 244 92" fill="none" stroke="url(#${metalId})" stroke-width="16" stroke-linecap="round"/>
        <path d="M84 96 C98 202 222 202 236 96" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.72"/>
      `;
    }

    // anklets
    if (styleVariant === 0) {
      return `
        <ellipse cx="160" cy="164" rx="84" ry="44" fill="none" stroke="url(#${metalId})" stroke-width="6"/>
        <circle cx="110" cy="202" r="7" fill="url(#${metalId})" stroke="#ffffff" stroke-width="1.4"/>
        <circle cx="135" cy="212" r="7.5" fill="url(#${accentId})" stroke="#ffffff" stroke-width="1.4"/>
        <circle cx="160" cy="215" r="8" fill="url(#${metalId})" stroke="#ffffff" stroke-width="1.4"/>
        <circle cx="185" cy="212" r="7.5" fill="url(#${accentId})" stroke="#ffffff" stroke-width="1.4"/>
        <circle cx="210" cy="202" r="7" fill="url(#${metalId})" stroke="#ffffff" stroke-width="1.4"/>
      `;
    }
    if (styleVariant === 1) {
      return `
        <ellipse cx="160" cy="166" rx="80" ry="42" fill="none" stroke="url(#${metalId})" stroke-width="5.5"/>
        <path d="M160 198 L164 209 L176 209 L166 216 L170 227 L160 220 L150 227 L154 216 L144 209 L156 209 Z" fill="url(#${accentId})" stroke="#ffffff" stroke-width="1.2"/>
        <circle cx="118" cy="202" r="6" fill="url(#${metalId})"/>
        <circle cx="202" cy="202" r="6" fill="url(#${metalId})"/>
      `;
    }
    return `
      <ellipse cx="160" cy="156" rx="84" ry="40" fill="none" stroke="url(#${metalId})" stroke-width="5"/>
      <ellipse cx="160" cy="176" rx="78" ry="44" fill="none" stroke="url(#${metalId})" stroke-width="4" stroke-dasharray="10 6"/>
      <circle cx="122" cy="214" r="6" fill="url(#${accentId})" stroke="#ffffff" stroke-width="1.5"/>
      <circle cx="160" cy="222" r="7.5" fill="url(#${accentId})" stroke="#ffffff" stroke-width="1.5"/>
      <circle cx="198" cy="214" r="6" fill="url(#${accentId})" stroke="#ffffff" stroke-width="1.5"/>
    `;
  }

  function renderJewelleryScene(product, slideIdx = 0, aspect = "square") {
    const uid = ++svgUid;
    const bgId = `bg-${uid}`;
    const metalId = `mt-${uid}`;
    const accentId = `ac-${uid}`;
    const palette = product.palettes[slideIdx % product.palettes.length];
    const glyph = jewelleryGlyphPaths(product.category, product.glyphStyle, metalId, accentId);

    const isPortrait = aspect === "portrait";
    const vbHeight = isPortrait ? 400 : 320;
    const centerY = isPortrait ? 200 : 160;
    const yShift = isPortrait ? 40 : 0;

    let extraFrame = "";
    let transform = isPortrait ? `transform="translate(0, ${yShift})"` : "";

    if (slideIdx === 1) {
      extraFrame = `<path d="M0 ${vbHeight - 74} Q160 ${vbHeight - 114} 320 ${vbHeight - 70} L320 ${vbHeight} L0 ${vbHeight} Z" fill="#ffffff" opacity="0.45"/>`;
      transform = `transform="translate(160 ${centerY}) rotate(-6) scale(1.04) translate(-160 -160)"`;
    } else if (slideIdx === 2) {
      extraFrame = `
        <circle cx="160" cy="${centerY}" r="118" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.7"/>
        <circle cx="160" cy="${centerY}" r="96" fill="#ffffff" opacity="0.24"/>
      `;
      transform = `transform="translate(160 ${centerY}) scale(1.16) translate(-160 -160)"`;
    } else if (slideIdx === 3) {
      extraFrame = `
        <rect x="34" y="34" width="252" height="${vbHeight - 68}" rx="18" fill="#ffffff" opacity="0.58" stroke="#ffffff" stroke-width="2"/>
        <rect x="52" y="52" width="216" height="${vbHeight - 104}" rx="12" fill="url(#${bgId})" opacity="0.72"/>
        <text x="160" y="${vbHeight - 50}" text-anchor="middle" font-family="Georgia, serif" font-size="11" letter-spacing="4" fill="#595b67">ARGENT GIFT BOX</text>
      `;
      transform = `transform="translate(160 ${centerY - 6}) scale(0.86) translate(-160 -160)"`;
    } else if (slideIdx === 4) {
      extraFrame = `
        <rect x="26" y="26" width="268" height="${vbHeight - 52}" rx="14" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.8"/>
        <g transform="translate(242, 62)">
          <circle cx="0" cy="0" r="24" fill="#ffffff" opacity="0.92"/>
          <circle cx="0" cy="0" r="20" fill="none" stroke="#d63d66" stroke-width="1"/>
          <text x="0" y="3" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="700" fill="#17171c">925</text>
        </g>
        <text x="160" y="${vbHeight - 38}" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="600" letter-spacing="2.5" fill="#4a4d57">HALLMARKED STERLING SILVER</text>
      `;
      transform = `transform="translate(160 ${centerY - 4}) scale(0.92) translate(-160 -160)"`;
    } else {
      extraFrame = `
        <path d="M0 ${vbHeight - 90} Q160 ${vbHeight - 125} 320 ${vbHeight - 85} L320 ${vbHeight} L0 ${vbHeight} Z" fill="#ffffff" opacity="0.34"/>
        <ellipse cx="160" cy="${centerY + 86}" rx="86" ry="14" fill="#242833" opacity="0.07"/>
      `;
    }

    return `
      <svg viewBox="0 0 320 ${vbHeight}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${escapeHTML(product.name)} studio illustration">
        <defs>
          <linearGradient id="${bgId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${palette[0]}"/>
            <stop offset="100%" stop-color="${palette[1]}"/>
          </linearGradient>
          <linearGradient id="${metalId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="35%" stop-color="#d5dbe6"/>
            <stop offset="70%" stop-color="#8b95a7"/>
            <stop offset="100%" stop-color="#eef2f7"/>
          </linearGradient>
          <radialGradient id="${accentId}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="55%" stop-color="#f5dce6"/>
            <stop offset="100%" stop-color="#c3cbd9"/>
          </radialGradient>
        </defs>
        <rect width="320" height="${vbHeight}" fill="url(#${bgId})"/>
        <circle cx="62" cy="58" r="54" fill="#ffffff" opacity="0.28"/>
        <circle cx="272" cy="${vbHeight - 56}" r="68" fill="#ffffff" opacity="0.2"/>
        ${extraFrame}
        <g ${transform}>
          ${glyph}
        </g>
        <path d="M242 ${96 + yShift * 0.4} L245 ${104 + yShift * 0.4} L253 ${107 + yShift * 0.4} L245 ${110 + yShift * 0.4} L242 ${118 + yShift * 0.4} L239 ${110 + yShift * 0.4} L231 ${107 + yShift * 0.4} L239 ${104 + yShift * 0.4} Z" fill="#ffffff" opacity="0.88"/>
        <path d="M84 ${222 + yShift} L86 ${227 + yShift} L91 ${229 + yShift} L86 ${231 + yShift} L84 ${236 + yShift} L82 ${231 + yShift} L77 ${229 + yShift} L82 ${227 + yShift} Z" fill="#ffffff" opacity="0.72"/>
      </svg>
    `;
  }

  function renderCategoryPortraitArt(cat) {
    const uid = ++svgUid;
    const sample = PRODUCTS.find((p) => p.category === cat.slug) || PRODUCTS[0];
    const bgId = `cbg-${uid}`;
    const metalId = `cmt-${uid}`;
    const accentId = `cac-${uid}`;
    const glyph = jewelleryGlyphPaths(cat.slug, sample.glyphStyle, metalId, accentId);

    return `
      <svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="${bgId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${cat.bg[0]}"/>
            <stop offset="100%" stop-color="${cat.bg[1]}"/>
          </linearGradient>
          <linearGradient id="${metalId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="40%" stop-color="#d2d8e4"/>
            <stop offset="78%" stop-color="#7f899c"/>
            <stop offset="100%" stop-color="#eef1f6"/>
          </linearGradient>
          <radialGradient id="${accentId}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="65%" stop-color="#f7dce6"/>
            <stop offset="100%" stop-color="#bcc5d4"/>
          </radialGradient>
        </defs>
        <rect width="320" height="400" fill="url(#${bgId})"/>
        <path d="M0 305 Q160 265 320 315 L320 400 L0 400 Z" fill="#ffffff" opacity="0.38"/>
        <circle cx="160" cy="195" r="102" fill="#ffffff" opacity="0.32"/>
        <g transform="translate(160 200) scale(1.06) translate(-160 -160)">
          ${glyph}
        </g>
      </svg>
    `;
  }

  function renderHeroSlideBg(slideIdx) {
    const uid = ++svgUid;
    const bgId = `hbg-${uid}`;
    const mId = `hm-${uid}`;
    const aId = `ha-${uid}`;
    const configs = [
      {
        stops: ["#fff4f8", "#f9d8e5", "#e8c2d3"],
        orb: "#ffffff",
        ring: "#d63d66",
        leftCat: "necklaces",
        leftVar: 0,
        rightCat: "bracelets",
        rightVar: 1,
      },
      {
        stops: ["#f7f6fc", "#e5e3f3", "#cfd6e8"],
        orb: "#ffffff",
        ring: "#7e89a8",
        leftCat: "rings",
        leftVar: 0,
        rightCat: "earrings",
        rightVar: 2,
      },
      {
        stops: ["#fdf7f3", "#f4dfd6", "#e6c9d2"],
        orb: "#ffffff",
        ring: "#c47d94",
        leftCat: "anklets",
        leftVar: 0,
        rightCat: "rings",
        rightVar: 2,
      },
    ];
    const cfg = configs[slideIdx % configs.length];
    const leftGlyph = jewelleryGlyphPaths(cfg.leftCat, cfg.leftVar, mId, aId);
    const rightGlyph = jewelleryGlyphPaths(cfg.rightCat, cfg.rightVar, mId, aId);

    return `
      <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="${bgId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${cfg.stops[0]}"/>
            <stop offset="52%" stop-color="${cfg.stops[1]}"/>
            <stop offset="100%" stop-color="${cfg.stops[2]}"/>
          </linearGradient>
          <linearGradient id="${mId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="38%" stop-color="#dce2ec"/>
            <stop offset="74%" stop-color="#8791a4"/>
            <stop offset="100%" stop-color="#f2f5fa"/>
          </linearGradient>
          <radialGradient id="${aId}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="60%" stop-color="#f8dce7"/>
            <stop offset="100%" stop-color="#c3cbd9"/>
          </radialGradient>
        </defs>
        <rect width="1440" height="520" fill="url(#${bgId})"/>
        <path d="M0 370 Q380 290 760 365 T1440 340 L1440 520 L0 520 Z" fill="#ffffff" opacity="0.32"/>
        <circle cx="720" cy="260" r="240" fill="${cfg.orb}" opacity="0.32"/>
        <circle cx="240" cy="260" r="158" fill="#ffffff" opacity="0.34"/>
        <circle cx="240" cy="260" r="176" fill="none" stroke="${cfg.ring}" stroke-width="1.2" stroke-dasharray="5 7" opacity="0.38"/>
        <circle cx="1200" cy="260" r="158" fill="#ffffff" opacity="0.34"/>
        <circle cx="1200" cy="260" r="176" fill="none" stroke="${cfg.ring}" stroke-width="1.2" stroke-dasharray="5 7" opacity="0.38"/>
        <g transform="translate(80, 96) scale(1.02)">
          ${leftGlyph}
        </g>
        <g transform="translate(1038, 102) scale(1.02)">
          ${rightGlyph}
        </g>
        <path d="M460 112 L464 124 L476 128 L464 132 L460 144 L456 132 L444 128 L456 124 Z" fill="#ffffff" opacity="0.9"/>
        <path d="M982 372 L985 381 L994 384 L985 387 L982 396 L979 387 L970 384 L979 381 Z" fill="#ffffff" opacity="0.86"/>
      </svg>
    `;
  }

  function buildSmoothScallopSeal(cx, cy, lobes, baseR, amp) {
    const pts = lobes * 4;
    const coords = [];
    for (let i = 0; i < pts; i++) {
      const theta = (i * Math.PI * 2) / pts;
      const r = baseR + amp * Math.cos(lobes * theta);
      coords.push([cx + r * Math.cos(theta), cy + r * Math.sin(theta)]);
    }
    let d = `M ${coords[0][0].toFixed(2)} ${coords[0][1].toFixed(2)}`;
    for (let i = 1; i < coords.length; i++) {
      d += ` L ${coords[i][0].toFixed(2)} ${coords[i][1].toFixed(2)}`;
    }
    return d + " Z";
  }

  const SCALLOP_SEAL_PATH = buildSmoothScallopSeal(100, 100, 16, 84, 7.5);

  function renderScallopedBudgetBadge(tier) {
    const uid = ++svgUid;
    const gradId = `sc-${uid}`;
    return `
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <radialGradient id="${gradId}" cx="38%" cy="32%" r="72%">
            <stop offset="0%" stop-color="#ffedf3"/>
            <stop offset="60%" stop-color="#fbd4e2"/>
            <stop offset="100%" stop-color="#f3b8cd"/>
          </radialGradient>
        </defs>
        <path d="${SCALLOP_SEAL_PATH}" fill="url(#${gradId})" stroke="#ee9fb9" stroke-width="1.5"/>
        <circle cx="100" cy="100" r="68" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.9"/>
        <text x="100" y="84" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="13" font-weight="600" letter-spacing="3" fill="#4a4d57">UNDER</text>
        <text x="100" y="118" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="400" fill="#17171c">${tier.shortPrice}</text>
      </svg>
    `;
  }

  function renderTriptychArt(panel) {
    const uid = ++svgUid;
    const bgId = `tbg-${uid}`;
    const mId = `tm-${uid}`;
    const aId = `ta-${uid}`;
    const glyph = jewelleryGlyphPaths(panel.cat, panel.variant, mId, aId);

    return `
      <svg viewBox="0 0 480 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="${bgId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${panel.bg[0]}"/>
            <stop offset="55%" stop-color="${panel.bg[1]}"/>
            <stop offset="100%" stop-color="${panel.bg[2]}"/>
          </linearGradient>
          <linearGradient id="${mId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="40%" stop-color="#dce1eb"/>
            <stop offset="76%" stop-color="#8791a4"/>
            <stop offset="100%" stop-color="#f3f5fa"/>
          </linearGradient>
          <radialGradient id="${aId}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="60%" stop-color="#f9dde8"/>
            <stop offset="100%" stop-color="#c3cbd9"/>
          </radialGradient>
        </defs>
        <rect width="480" height="560" fill="url(#${bgId})"/>
        <circle cx="240" cy="245" r="165" fill="#ffffff" opacity="0.28"/>
        <path d="M0 400 Q240 345 480 410 L480 560 L0 560 Z" fill="#ffffff" opacity="0.18"/>
        <g transform="translate(240 245) scale(1.42) translate(-160 -160)">
          ${glyph}
        </g>
        <path d="M356 122 L360 132 L370 136 L360 140 L356 150 L352 140 L342 136 L352 132 Z" fill="#ffffff" opacity="0.88"/>
      </svg>
    `;
  }

  function renderBrandSlideBg(slide) {
    const uid = ++svgUid;
    const bgId = `bsbg-${uid}`;
    const mId = `bsm-${uid}`;
    const aId = `bsa-${uid}`;
    const glyph = jewelleryGlyphPaths(slide.cat, slide.variant, mId, aId);

    return `
      <svg viewBox="0 0 1440 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="${bgId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${slide.bg[0]}"/>
            <stop offset="55%" stop-color="${slide.bg[1]}"/>
            <stop offset="100%" stop-color="${slide.bg[2]}"/>
          </linearGradient>
          <linearGradient id="${mId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="45%" stop-color="#d8dfe9"/>
            <stop offset="100%" stop-color="#9ca6b8"/>
          </linearGradient>
          <radialGradient id="${aId}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="65%" stop-color="${slide.accent}"/>
            <stop offset="100%" stop-color="#a8b2c4"/>
          </radialGradient>
        </defs>
        <rect width="1440" height="440" fill="url(#${bgId})"/>
        <circle cx="260" cy="220" r="190" fill="#ffffff" opacity="0.06"/>
        <circle cx="1180" cy="220" r="210" fill="${slide.accent}" opacity="0.09"/>
        <circle cx="720" cy="220" r="260" fill="none" stroke="${slide.accent}" stroke-width="1" stroke-dasharray="4 8" opacity="0.28"/>
        <path d="M0 340 Q420 275 840 345 T1440 310 L1440 440 L0 440 Z" fill="#ffffff" opacity="0.05"/>
        <g transform="translate(110, 62) scale(0.95)" opacity="0.48">
          ${glyph}
        </g>
        <g transform="translate(1030, 58) scale(0.95)" opacity="0.48">
          ${glyph}
        </g>
        <path d="M368 92 L371 101 L380 104 L371 107 L368 116 L365 107 L356 104 L365 101 Z" fill="${slide.accent}" opacity="0.8"/>
        <path d="M1076 320 L1079 329 L1088 332 L1079 335 L1076 344 L1073 335 L1064 332 L1073 329 Z" fill="${slide.accent}" opacity="0.72"/>
      </svg>
    `;
  }

  function renderOccasionArt(occ) {
    const uid = ++svgUid;
    const bgId = `obg-${uid}`;
    const mId = `om-${uid}`;
    const aId = `oa-${uid}`;
    const variantMap = { "daily-wear": 0, "party-wear": 1, "office-wear": 1, "kids-wear": 1 };
    const glyph = jewelleryGlyphPaths(occ.cat, variantMap[occ.slug] || 0, mId, aId);

    return `
      <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="${bgId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${occ.bg[0]}"/>
            <stop offset="100%" stop-color="${occ.bg[1]}"/>
          </linearGradient>
          <linearGradient id="${mId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="40%" stop-color="#d4dae6"/>
            <stop offset="76%" stop-color="#838d9f"/>
            <stop offset="100%" stop-color="#eef1f6"/>
          </linearGradient>
          <radialGradient id="${aId}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="60%" stop-color="#f7dce6"/>
            <stop offset="100%" stop-color="#c3cbd9"/>
          </radialGradient>
        </defs>
        <rect width="320" height="240" fill="url(#${bgId})"/>
        <circle cx="160" cy="120" r="82" fill="#ffffff" opacity="0.4"/>
        <g transform="translate(0, -38)">
          ${glyph}
        </g>
      </svg>
    `;
  }

  /* ========================================================================
     Shared Component Renderers
     ======================================================================== */

  function renderProductCard(product, options = {}) {
    const { showBestseller = true, showAddToCart = true } = options;
    const pct = discountPercent(product);
    const badgeHTML =
      showBestseller && product.bestseller
        ? `<span class="bestseller-badge">BESTSELLER</span>`
        : "";
    const ctaHTML = showAddToCart
      ? product.inStock
        ? `<button type="button" class="btn-pink product-card-cta" data-add-to-cart="${escapeHTML(product.slug)}">ADD TO CART</button>`
        : `<button type="button" class="btn-pink product-card-cta" disabled>SOLD OUT</button>`
      : "";

    return `
      <article class="product-card">
        <a href="#/product/${escapeHTML(product.slug)}" class="product-media-link" aria-label="View ${escapeHTML(product.name)}">
          ${badgeHTML}
          ${renderJewelleryScene(product, 0, "portrait")}
          <span class="rating-pill" aria-label="Rated ${product.rating} out of 5">
            <span>${product.rating.toFixed(1)}</span>
            <span class="star-icon" aria-hidden="true">&#9733;</span>
          </span>
        </a>
        <div class="product-card-body">
          <a href="#/product/${escapeHTML(product.slug)}" class="product-card-title" title="${escapeHTML(product.name)}">
            ${escapeHTML(product.name)}
          </a>
          <div class="product-price-row">
            <span class="price-compare">${formatINR(product.comparePrice)}</span>
            <span class="price-sale">${formatINR(product.salePrice)}</span>
            <span class="price-discount">(${pct}% OFF)</span>
          </div>
          ${ctaHTML}
        </div>
      </article>
    `;
  }

  /* ========================================================================
     HOME VIEW
     ======================================================================== */

  function renderHomeView() {
    const bestSellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 8);
    const newArrivals = [...PRODUCTS]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 4);

    const heroSlides = [
      { headline: "Pure 925 Sterling Silver" },
      { headline: "The Solitaire Ring Edit" },
      { headline: "Timeless Silver Gifting" },
    ];

    const trustItems = [
      {
        label: "Easy 7 Day Return",
        icon: `<path d="M3 10h11a5 5 0 1 1 0 10H9"/><path d="M7 6l-4 4 4 4"/>`,
      },
      {
        label: "Free Shipping",
        icon: `<rect x="2" y="6" width="13" height="10" rx="1.5"/><path d="M15 9h4l3 3.5V16h-7V9Z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>`,
      },
      {
        label: "6 Month Warranty",
        icon: `<path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3Z"/><path d="M9 12l2 2 4-4"/>`,
      },
      {
        label: "Fine 925 Silver",
        icon: `<path d="M12 3l8 5-8 13L4 8l8-5Z"/><path d="M4 8h16M9 8l3 13 3-13"/>`,
      },
    ];

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <!-- 1. Full-Bleed Hero Slider (Edge Arrows, Short Headline Only) -->
      <section class="hero-section" aria-roledescription="carousel" aria-label="Featured sterling collections" id="hero-carousel">
        <div class="hero-track" id="hero-track">
          ${heroSlides
            .map(
              (slide, i) => `
            <div class="hero-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${heroSlides.length}">
              <div class="hero-slide-bg">${renderHeroSlideBg(i)}</div>
              <div class="hero-headline-wrap">
                ${i === 0 ? `<h1 class="hero-headline">${slide.headline}</h1>` : `<h2 class="hero-headline">${slide.headline}</h2>`}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
        <button type="button" class="hero-arrow hero-arrow-prev" id="hero-prev" aria-label="Previous hero slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button type="button" class="hero-arrow hero-arrow-next" id="hero-next" aria-label="Next hero slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
        </button>
        <p class="visually-hidden" id="hero-status" role="status" aria-live="polite"></p>
      </section>

      <!-- 2. Categories (Rectangular Portrait Tiles, No Heading/Subtitle) -->
      <section class="category-section" aria-label="Shop by category">
        <div class="container">
          <div class="category-grid">
            ${CATEGORIES.map(
              (cat) => `
              <a href="#/collection?category=${cat.slug}" class="category-tile-card">
                <div class="category-portrait-frame">
                  ${renderCategoryPortraitArt(cat)}
                </div>
                <span class="category-label">${cat.label}</span>
              </a>
            `
            ).join("")}
          </div>
        </div>
      </section>

      <!-- 3. Best Sellers -->
      <section class="section-block" style="padding-top: 0;" aria-labelledby="bestsellers-heading">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title" id="bestsellers-heading">Best Sellers</h2>
          </div>
          <div class="product-grid">
            ${bestSellers.map((p) => renderProductCard(p, { showBestseller: true, showAddToCart: true })).join("")}
          </div>
          <div class="section-footer-cta">
            <a href="#/collection?sort=best-selling" class="btn-view-all">View all</a>
          </div>
        </div>
      </section>

      <!-- 4. Trust Strip (4 Large Pink Rounded Cards, Wide Container) -->
      <section class="trust-cards-section" aria-label="Atelier guarantees">
        <div class="wide-container">
          <ul class="trust-cards-grid">
            ${trustItems
              .map(
                (item) => `
              <li class="trust-pink-card">
                <span class="trust-pink-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${item.icon}</svg>
                </span>
                <span class="trust-pink-label">${item.label}</span>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      </section>

      <!-- 5. Shop Under Budget (Pink Scalloped Circular Badges + Repeated Label Below) -->
      <section class="section-block" aria-labelledby="budget-heading">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title" id="budget-heading">Shop Under Budget</h2>
          </div>
          <div class="budget-grid">
            ${BUDGET_TIERS.map(
              (tier) => `
              <a href="#/collection?maxPrice=${tier.maxPrice}" class="budget-badge-card">
                <div class="budget-scallop-wrap">
                  ${renderScallopedBudgetBadge(tier)}
                </div>
                <span class="budget-below-label">${tier.label}</span>
              </a>
            `
            ).join("")}
          </div>
        </div>
      </section>

      <!-- 6. Full-Bleed Triptych Banner (3 Panels) -->
      <section class="triptych-section" aria-label="Editorial silver highlights">
        <div class="triptych-grid">
          ${TRIPTYCH_PANELS.map(
            (panel) => `
            <a href="${panel.href}" class="triptych-panel">
              ${renderTriptychArt(panel)}
              <div class="triptych-caption">
                <span class="triptych-title">${panel.title}</span>
              </div>
            </a>
          `
          ).join("")}
        </div>
      </section>

      <!-- 7. New Arrivals -->
      <section class="section-block" aria-labelledby="new-arrivals-heading">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title" id="new-arrivals-heading">New Arrivals</h2>
          </div>
          <div class="product-grid">
            ${newArrivals.map((p) => renderProductCard(p, { showBestseller: true, showAddToCart: true })).join("")}
          </div>
          <div class="section-footer-cta">
            <a href="#/collection?sort=date-new-old" class="btn-view-all">View all</a>
          </div>
        </div>
      </section>

      <!-- 8. Full-Bleed Brand Slideshow Band -->
      <section class="brand-slideshow-section" aria-roledescription="carousel" aria-label="ARGENT craftsmanship showcase" id="brand-carousel">
        <div class="brand-track" id="brand-track">
          ${BRAND_SLIDES.map(
            (slide, i) => `
            <div class="brand-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${BRAND_SLIDES.length}">
              <div class="brand-slide-bg">${renderBrandSlideBg(slide)}</div>
              <div class="brand-slide-overlay">
                <p class="brand-slide-kicker">${slide.kicker}</p>
                <h2 class="brand-slide-title">${slide.title}</h2>
              </div>
            </div>
          `
          ).join("")}
        </div>
        <button type="button" class="hero-arrow hero-arrow-prev" id="brand-prev" aria-label="Previous brand story slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button type="button" class="hero-arrow hero-arrow-next" id="brand-next" aria-label="Next brand story slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
        </button>
        <p class="visually-hidden" id="brand-status" role="status" aria-live="polite"></p>
      </section>

      <!-- 9. Shop By Occasion -->
      <section class="section-block" aria-labelledby="occasion-heading">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title" id="occasion-heading">Shop By Occasion</h2>
          </div>
          <div class="occasion-grid">
            ${OCCASIONS.map(
              (occ) => `
              <a href="#/collection?occasion=${occ.slug}" class="occasion-tile">
                <div class="occasion-visual">
                  ${renderOccasionArt(occ)}
                </div>
                <div class="occasion-caption">
                  <span>${occ.label}</span>
                </div>
              </a>
            `
            ).join("")}
          </div>
        </div>
      </section>

      <!-- 10. Single-Review Testimonials Carousel -->
      <section class="section-block testimonials-section" aria-roledescription="carousel" aria-labelledby="testimonials-heading">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title" id="testimonials-heading">What Our Customers Say</h2>
          </div>
          <div class="testimonial-carousel">
            <button type="button" class="carousel-circle-btn" id="testimonial-prev" aria-label="Previous customer review">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div class="testimonial-single" id="testimonial-single" aria-live="polite"></div>
            <button type="button" class="carousel-circle-btn" id="testimonial-next" aria-label="Next customer review">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>
      </section>

      <!-- 11. SEO Text Block -->
      <section class="seo-section" aria-labelledby="seo-heading">
        <div class="container">
          <div class="seo-inner">
            <h2 class="seo-heading" id="seo-heading">Contemporary 925 Sterling Silver Jewellery Crafted for Modern Wardrobes</h2>
            <p class="seo-copy">
              ARGENT brings together fine Indian silversmithing and pared-back contemporary design in a curated wardrobe of bracelets, stud and hoop earrings, comfort-fit toe rings, stackable rings, layered necklaces, and delicate anklets. Each creation is cast in certified 925 sterling silver and sealed with nickel-free rhodium plating so sensitive skin stays comfortable through long workdays, humid commutes, and celebratory evenings alike.
            </p>
            <p class="seo-copy">
              Whether you are selecting an understated daily staple under \u20B91,999, curating a milestone birthday keepsake, or building a travel-friendly sterling capsule, every ARGENT order ships insured in signature gift-ready packaging with a 7-day return window and a 6-month finish warranty. Discover pure silver pieces made to live in rather than wait inside a locker.
            </p>
          </div>
        </div>
      </section>
    `;

    state.heroIdx = 0;
    state.brandIdx = 0;
    state.testimonialIdx = 0;
    bindHomeCarousels();
    renderSingleTestimonial();
  }

  function bindHomeCarousels() {
    // 1. Hero Slider
    const heroTrack = document.getElementById("hero-track");
    const heroSection = document.getElementById("hero-carousel");
    const heroStatus = document.getElementById("hero-status");
    const heroCount = 3;

    const updateHero = (idx, announce = false) => {
      state.heroIdx = (idx + heroCount) % heroCount;
      if (heroTrack) {
        heroTrack.style.transform = `translateX(-${state.heroIdx * 100}%)`;
      }
      if (announce && heroStatus) {
        heroStatus.textContent = `Slide ${state.heroIdx + 1} of ${heroCount}`;
      }
    };

    document.getElementById("hero-prev")?.addEventListener("click", () => updateHero(state.heroIdx - 1, true));
    document.getElementById("hero-next")?.addEventListener("click", () => updateHero(state.heroIdx + 1, true));

    const stopHeroTimer = () => {
      if (state.heroTimer) {
        window.clearInterval(state.heroTimer);
        state.heroTimer = null;
      }
    };
    const startHeroTimer = () => {
      stopHeroTimer();
      if (prefersReducedMotion()) return;
      state.heroTimer = window.setInterval(() => updateHero(state.heroIdx + 1, false), 6000);
    };

    heroSection?.addEventListener("pointerenter", stopHeroTimer);
    heroSection?.addEventListener("pointerleave", startHeroTimer);
    heroSection?.addEventListener("focusin", stopHeroTimer);
    heroSection?.addEventListener("focusout", startHeroTimer);
    startHeroTimer();

    // 2. Full-Bleed Brand Slideshow Band
    const brandTrack = document.getElementById("brand-track");
    const brandSection = document.getElementById("brand-carousel");
    const brandStatus = document.getElementById("brand-status");
    const brandCount = BRAND_SLIDES.length;

    const updateBrand = (idx, announce = false) => {
      state.brandIdx = (idx + brandCount) % brandCount;
      if (brandTrack) {
        brandTrack.style.transform = `translateX(-${state.brandIdx * 100}%)`;
      }
      if (announce && brandStatus) {
        brandStatus.textContent = `Atelier slide ${state.brandIdx + 1} of ${brandCount}`;
      }
    };

    document.getElementById("brand-prev")?.addEventListener("click", () => updateBrand(state.brandIdx - 1, true));
    document.getElementById("brand-next")?.addEventListener("click", () => updateBrand(state.brandIdx + 1, true));

    const stopBrandTimer = () => {
      if (state.brandTimer) {
        window.clearInterval(state.brandTimer);
        state.brandTimer = null;
      }
    };
    const startBrandTimer = () => {
      stopBrandTimer();
      if (prefersReducedMotion()) return;
      state.brandTimer = window.setInterval(() => updateBrand(state.brandIdx + 1, false), 5500);
    };

    brandSection?.addEventListener("pointerenter", stopBrandTimer);
    brandSection?.addEventListener("pointerleave", startBrandTimer);
    brandSection?.addEventListener("focusin", stopBrandTimer);
    brandSection?.addEventListener("focusout", startBrandTimer);
    startBrandTimer();

    // 3. Single-Review Testimonials Carousel
    document.getElementById("testimonial-prev")?.addEventListener("click", () => {
      state.testimonialIdx = (state.testimonialIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      renderSingleTestimonial();
    });

    document.getElementById("testimonial-next")?.addEventListener("click", () => {
      state.testimonialIdx = (state.testimonialIdx + 1) % TESTIMONIALS.length;
      renderSingleTestimonial();
    });
  }

  function renderSingleTestimonial() {
    const slot = document.getElementById("testimonial-single");
    if (!slot) return;
    const t = TESTIMONIALS[state.testimonialIdx % TESTIMONIALS.length];
    slot.innerHTML = `
      ${renderStarsHTML(t.rating)}
      <p class="testimonial-quote">&ldquo;${escapeHTML(t.quote)}&rdquo;</p>
      <div class="testimonial-reviewer">
        <span class="testimonial-name">${escapeHTML(t.name)} &middot; ${escapeHTML(t.city)}</span>
        <a href="#/product/${escapeHTML(t.productSlug)}" class="testimonial-product-link">${escapeHTML(t.product)}</a>
      </div>
    `;
  }

  /* ========================================================================
     COLLECTION VIEW & FILTER/SORT ENGINE
     ======================================================================== */

  function getFilteredProducts() {
    const f = state.collectionFilters;
    let list = [...PRODUCTS];

    if (f.inStock && !f.outOfStock) {
      list = list.filter((p) => p.inStock);
    } else if (f.outOfStock && !f.inStock) {
      list = list.filter((p) => !p.inStock);
    }

    if (f.categories.length > 0) {
      list = list.filter((p) => f.categories.includes(p.category));
    }

    if (f.occasion) {
      list = list.filter((p) => p.occasion === f.occasion);
    }

    if (f.query) {
      const q = f.query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.occasion.replace("-", " ").includes(q)
      );
    }

    const fromVal = f.priceFrom !== "" ? Number(f.priceFrom) : null;
    const toVal = f.priceTo !== "" ? Number(f.priceTo) : null;
    if (fromVal !== null && !Number.isNaN(fromVal)) {
      list = list.filter((p) => p.salePrice >= fromVal);
    }
    if (toVal !== null && !Number.isNaN(toVal)) {
      list = list.filter((p) => p.salePrice <= toVal);
    }

    switch (f.sort) {
      case "best-selling":
        list.sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || b.reviewCount - a.reviewCount);
        break;
      case "alpha-az":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "alpha-za":
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "price-low-high":
        list.sort((a, b) => a.salePrice - b.salePrice);
        break;
      case "price-high-low":
        list.sort((a, b) => b.salePrice - a.salePrice);
        break;
      case "date-old-new":
        list.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
        break;
      case "date-new-old":
        list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      case "featured":
      default:
        break;
    }

    return list;
  }

  function getCollectionHeading() {
    const f = state.collectionFilters;
    if (f.query) return `Search: "${f.query}"`;
    if (f.categories.length === 1) {
      const cat = CATEGORIES.find((c) => c.slug === f.categories[0]);
      if (cat) return cat.label;
    }
    if (f.occasion) {
      const occ = OCCASIONS.find((o) => o.slug === f.occasion);
      if (occ) return occ.label;
    }
    if (f.priceTo && !f.priceFrom) {
      return `Silver Under ${formatINR(f.priceTo)}`;
    }
    if (f.sort === "best-selling") return "Best Sellers";
    if (f.sort === "date-new-old") return "New Arrivals";
    return "All 925 Silver Jewellery";
  }

  function renderActiveFilterPills() {
    const f = state.collectionFilters;
    const pills = [];

    if (f.inStock) pills.push({ key: "inStock", label: "In stock" });
    if (f.outOfStock) pills.push({ key: "outOfStock", label: "Out of stock" });
    if (f.priceFrom !== "" || f.priceTo !== "") {
      const fromText = f.priceFrom !== "" ? formatINR(f.priceFrom) : "\u20B90";
      const toText = f.priceTo !== "" ? formatINR(f.priceTo) : formatINR(MAX_PRODUCT_PRICE);
      pills.push({ key: "price", label: `Price: ${fromText} \u2013 ${toText}` });
    }
    f.categories.forEach((slug) => {
      const cat = CATEGORIES.find((c) => c.slug === slug);
      pills.push({ key: `cat:${slug}`, label: cat ? cat.label : slug });
    });
    if (f.occasion) {
      const occ = OCCASIONS.find((o) => o.slug === f.occasion);
      pills.push({ key: "occasion", label: occ ? occ.label : f.occasion });
    }
    if (f.query) {
      pills.push({ key: "query", label: `Query: ${f.query}` });
    }

    if (pills.length === 0) return "";

    return `
      <div class="active-filters-bar" aria-label="Active filters">
        ${pills
          .map(
            (p) => `
          <button type="button" class="active-filter-pill" data-remove-filter="${escapeHTML(p.key)}" aria-label="Remove filter ${escapeHTML(p.label)}">
            <span>${escapeHTML(p.label)}</span>
            <span aria-hidden="true">&times;</span>
          </button>
        `
          )
          .join("")}
        <button type="button" class="active-filter-clear" id="inline-clear-filters">Clear all</button>
      </div>
    `;
  }

  function renderCollectionView() {
    const filtered = getFilteredProducts();
    const heading = getCollectionHeading();
    const countLabel = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
    const sortOptions = [
      { value: "featured", label: "Featured" },
      { value: "best-selling", label: "Best selling" },
      { value: "alpha-az", label: "Alphabetically, A-Z" },
      { value: "alpha-za", label: "Alphabetically, Z-A" },
      { value: "price-low-high", label: "Price, low to high" },
      { value: "price-high-low", label: "Price, high to low" },
      { value: "date-old-new", label: "Date, old to new" },
      { value: "date-new-old", label: "Date, new to old" },
    ];

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <section class="collection-page">
        <!-- Full-Width Collection Banner -->
        <header class="collection-banner">
          <div class="container">
            <span class="collection-banner-offer">Atelier Offer &middot; Flat 10% Off First Order &middot; Code ARGENT10</span>
            <h1 class="collection-title">${escapeHTML(heading)}</h1>
            <p class="collection-banner-copy">Hallmarked 925 sterling silver finished with skin-safe rhodium plating, insured delivery, and a 6-month finish warranty.</p>
          </div>
        </header>

        <div class="collection-container">
          <!-- Toolbar: Filter Left, Inline Sort By + Product Count Right -->
          <div class="collection-toolbar">
            <button type="button" class="filter-trigger-btn" id="open-filter-drawer" aria-controls="filter-drawer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="4" y1="6" x2="20" y2="6"/>
                <circle cx="9" cy="6" r="2.2" fill="#ffffff"/>
                <line x1="4" y1="12" x2="20" y2="12"/>
                <circle cx="15" cy="12" r="2.2" fill="#ffffff"/>
                <line x1="4" y1="18" x2="20" y2="18"/>
                <circle cx="10" cy="18" r="2.2" fill="#ffffff"/>
              </svg>
              <span>Filter</span>
            </button>

            <div class="collection-toolbar-right">
              <div class="toolbar-sort-wrap">
                <label class="toolbar-sort-label" for="collection-sort-select">Sort by:</label>
                <select id="collection-sort-select" class="toolbar-sort-select">
                  ${sortOptions
                    .map(
                      (opt) =>
                        `<option value="${opt.value}" ${state.collectionFilters.sort === opt.value ? "selected" : ""}>${opt.label}</option>`
                    )
                    .join("")}
                </select>
              </div>
              <span class="collection-count" id="collection-count">${countLabel}</span>
            </div>
          </div>

          ${renderActiveFilterPills()}

          ${
            filtered.length > 0
              ? `<div class="product-grid" id="collection-grid">${filtered
                  .map((p) => renderProductCard(p, { showBestseller: false, showAddToCart: true }))
                  .join("")}</div>`
              : `
            <div class="empty-state">
              <h2 class="empty-state-title">No silver pieces match your filters</h2>
              <p class="empty-state-copy">Try widening your price range or clearing availability filters to explore all 18 pieces.</p>
              <button type="button" class="btn-black" id="empty-clear-filters">Clear all filters</button>
            </div>
          `
          }
        </div>
      </section>
    `;

    document.getElementById("open-filter-drawer")?.addEventListener("click", openFilterDrawer);
    document.getElementById("collection-sort-select")?.addEventListener("change", (e) => {
      state.collectionFilters.sort = e.target.value;
      renderCollectionView();
    });
    document.getElementById("inline-clear-filters")?.addEventListener("click", resetCollectionFilters);
    document.getElementById("empty-clear-filters")?.addEventListener("click", resetCollectionFilters);

    main.querySelectorAll("[data-remove-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.removeFilter;
        if (key === "inStock") state.collectionFilters.inStock = false;
        else if (key === "outOfStock") state.collectionFilters.outOfStock = false;
        else if (key === "price") {
          state.collectionFilters.priceFrom = "";
          state.collectionFilters.priceTo = "";
        } else if (key === "occasion") state.collectionFilters.occasion = "";
        else if (key === "query") state.collectionFilters.query = "";
        else if (key.startsWith("cat:")) {
          const slug = key.slice(4);
          state.collectionFilters.categories = state.collectionFilters.categories.filter((c) => c !== slug);
        }
        renderCollectionView();
      });
    });
  }

  function syncFilterDrawerControls() {
    const f = state.collectionFilters;
    document.getElementById("count-in-stock").textContent = `(${IN_STOCK_COUNT})`;
    document.getElementById("count-out-of-stock").textContent = `(${OUT_OF_STOCK_COUNT})`;
    document.getElementById("filter-highest-price-note").textContent =
      `The highest price is ${formatINR(MAX_PRODUCT_PRICE)}`;

    document.getElementById("filter-in-stock").checked = f.inStock;
    document.getElementById("filter-out-of-stock").checked = f.outOfStock;
    document.getElementById("filter-price-from").value = f.priceFrom;
    document.getElementById("filter-price-to").value = f.priceTo;

    const chipsWrap = document.getElementById("filter-category-chips");
    chipsWrap.innerHTML = CATEGORIES.map((cat) => {
      const catCount = PRODUCTS.filter((p) => p.category === cat.slug).length;
      return `
        <label class="checkbox-row">
          <input type="checkbox" name="category" value="${cat.slug}" ${f.categories.includes(cat.slug) ? "checked" : ""}>
          <span>${cat.label} <span class="muted-count">(${catCount})</span></span>
        </label>
      `;
    }).join("");

    // Keep all facet rows collapsed by default when opening the drawer
    document.querySelectorAll("#filter-drawer .filter-facet").forEach((d) => {
      d.open = false;
    });

    const count = getFilteredProducts().length;
    document.getElementById("filter-drawer-count").textContent =
      `${count} product${count === 1 ? "" : "s"}`;
  }

  function openFilterDrawer() {
    syncFilterDrawerControls();
    openDialog(document.getElementById("filter-drawer"));
  }

  function resetCollectionFilters() {
    state.collectionFilters = {
      inStock: false,
      outOfStock: false,
      priceFrom: "",
      priceTo: "",
      categories: [],
      occasion: "",
      query: "",
      sort: state.collectionFilters.sort || "featured",
    };
    if (window.location.hash !== "#/collection") {
      window.location.hash = "#/collection";
    } else {
      renderCollectionView();
    }
  }

  /* ========================================================================
     PRODUCT DETAIL PAGE VIEW
     ======================================================================== */

  function renderProductView(slug) {
    const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
    state.activePdpSlug = product.slug;
    state.pdpSlideIdx = 0;
    state.pdpQty = 1;
    state.pdpRingSize = "14";

    const isRing = product.category === "rings";
    const savings = product.comparePrice - product.salePrice;
    const related = [
      ...PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug),
      ...PRODUCTS.filter((p) => p.category !== product.category && p.bestseller),
    ].slice(0, 4);

    const ringSizeHTML = isRing
      ? `
        <div class="ring-size-block" role="group" aria-labelledby="ring-size-label">
          <span class="ring-size-label" id="ring-size-label">Ring Size: <strong id="selected-ring-size">${state.pdpRingSize}</strong></span>
          <div class="ring-size-pills">
            ${RING_SIZES.map(
              (sz) => `
              <button type="button" class="size-pill ${sz === state.pdpRingSize ? "is-selected" : ""}" data-ring-size="${sz}" aria-pressed="${sz === state.pdpRingSize ? "true" : "false"}">${sz}</button>
            `
            ).join("")}
          </div>
        </div>
      `
      : "";

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <article class="product-page">
        <div class="container">
          <div class="pdp-grid">
            <!-- Left Column: Square-Edged Gallery with Side Arrows + Thumbnails Below -->
            <div class="pdp-gallery">
              <div class="pdp-stage-wrap">
                <button type="button" class="pdp-stage-arrow pdp-stage-arrow-prev" id="pdp-prev-slide" aria-label="Previous product image">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <div id="pdp-main-stage">${renderJewelleryScene(product, 0, "square")}</div>
                <button type="button" class="pdp-stage-arrow pdp-stage-arrow-next" id="pdp-next-slide" aria-label="Next product image">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
                </button>
              </div>

              <div class="pdp-thumbs" role="tablist" aria-label="Product gallery views">
                ${[0, 1, 2, 3, 4]
                  .map(
                    (idx) => `
                  <button type="button" class="pdp-thumb-btn ${idx === 0 ? "is-active" : ""}" data-pdp-thumb="${idx}" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" aria-label="View angle ${idx + 1}">
                    ${renderJewelleryScene(product, idx, "square")}
                  </button>
                `
                  )
                  .join("")}
              </div>
            </div>

            <!-- Right Column: Info -->
            <div class="pdp-info">
              <div>
                <h1 class="pdp-title">${escapeHTML(product.name)}</h1>
                <p class="pdp-subtitle">MADE WITH PURE STERLING 925 SILVER</p>
              </div>

              <p class="pdp-trusted-line">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3Z"/>
                  <path d="M9 12l2 2 4-4"/>
                </svg>
                <span>Trusted by 18,000+ sterling collectors across India</span>
              </p>

              <div class="pdp-price-block">
                <div class="pdp-price-row">
                  <span class="pdp-compare">${formatINR(product.comparePrice)}</span>
                  <span class="pdp-sale">${formatINR(product.salePrice)}</span>
                  <span class="pdp-save">(Save ${formatINR(savings)})</span>
                </div>
                <p class="pdp-tax-note">Taxes included.</p>
              </div>

              <p class="pdp-low-stock">
                <span class="stock-dot ${product.inStock ? "low-stock" : "out-of-stock"}" aria-hidden="true"></span>
                <span>${
                  product.inStock
                    ? `Low stock \u2014 only ${product.lowStockCount || 3} piece${(product.lowStockCount || 3) === 1 ? "" : "s"} left in our Bengaluru studio`
                    : "Currently sold out \u2014 next small-batch restock in 5 days"
                }</span>
              </p>

              ${ringSizeHTML}

              <!-- Buy Box: Stepper + White Outline Add to Cart side by side; Black Buy It Now below -->
              <div class="pdp-buy-box">
                <div class="pdp-buy-row">
                  <div class="qty-stepper" role="group" aria-label="Quantity">
                    <button type="button" class="qty-btn" id="pdp-qty-dec" aria-label="Decrease quantity" ${product.inStock ? "" : "disabled"}>&minus;</button>
                    <span class="qty-value" id="pdp-qty-val">1</span>
                    <button type="button" class="qty-btn" id="pdp-qty-inc" aria-label="Increase quantity" ${product.inStock ? "" : "disabled"}>+</button>
                  </div>
                  ${
                    product.inStock
                      ? `<button type="button" class="btn-outline-ink" id="pdp-add-to-cart">Add to cart</button>`
                      : `<button type="button" class="btn-outline-ink" disabled>Sold out</button>`
                  }
                </div>
                ${
                  product.inStock
                    ? `<button type="button" class="btn-black btn-full" id="pdp-buy-now">Buy it now</button>`
                    : `<button type="button" class="btn-black btn-full" disabled>Currently unavailable</button>`
                }
              </div>

              <!-- Plain 2x2 Line-Icon Guarantees (No Cards) -->
              <ul class="pdp-guarantees" aria-label="Product guarantees">
                <li class="pdp-guarantee-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h11a5 5 0 1 1 0 10H9"/><path d="M7 6l-4 4 4 4"/></svg>
                  <span>Easy 7 Day Return</span>
                </li>
                <li class="pdp-guarantee-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="13" height="10" rx="1.5"/><path d="M15 9h4l3 3.5V16h-7V9Z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/></svg>
                  <span>Free Shipping</span>
                </li>
                <li class="pdp-guarantee-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3Z"/><path d="M9 12l2 2 4-4"/></svg>
                  <span>6 Month Warranty</span>
                </li>
                <li class="pdp-guarantee-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 5-8 13L4 8l8-5Z"/><path d="M4 8h16M9 8l3 13 3-13"/></svg>
                  <span>Certified 925 Silver</span>
                </li>
              </ul>

              <!-- Delivery Estimator (Date Range + Attached Pink Check Button) -->
              <div class="delivery-block">
                <p class="delivery-eta-text">Estimated delivery: <strong>Wed, 9 Dec &ndash; Fri, 11 Dec</strong></p>
                <form class="delivery-input-group" id="delivery-form" novalidate>
                  <label class="visually-hidden" for="delivery-pincode">Enter 6-digit delivery pincode</label>
                  <input type="text" id="delivery-pincode" class="delivery-pincode-input" inputmode="numeric" maxlength="6" placeholder="Enter 6-digit pincode" autocomplete="postal-code">
                  <button type="submit" class="btn-pink-attached">Check</button>
                </form>
                <p class="delivery-result" id="delivery-result" aria-live="polite"></p>
              </div>

              <!-- Offers in Plain Gray Box -->
              <section class="offers-box" aria-labelledby="offers-panel-title">
                <h2 class="offers-heading" id="offers-panel-title">Offers for you</h2>
                <div class="offers-list">
                  ${OFFERS.map(
                    (offer) => `
                    <div class="offer-row">
                      <div class="offer-info">
                        <span class="offer-code">${offer.code}</span>
                        <p class="offer-desc">${offer.desc}</p>
                      </div>
                      <button type="button" class="offer-copy-btn" data-copy-code="${offer.code}">Copy</button>
                    </div>
                  `
                  ).join("")}
                </div>
              </section>

              <!-- Payment Methods Line -->
              <p class="pdp-payment-line">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="10" rx="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <span>Pay securely with UPI, Visa, Mastercard, RuPay, NetBanking, or Cash on Delivery.</span>
              </p>

              <!-- Native Accordions (All Collapsed by Default: Description / Jewellery Care / Share) -->
              <div class="pdp-accordions" aria-label="Product information">
                <details class="pdp-accordion-item">
                  <summary>
                    <span>Description</span>
                    <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                  </summary>
                  <div class="pdp-accordion-content">
                    <p>${escapeHTML(product.description)}</p>
                    <ul class="pdp-spec-list">
                      ${Object.entries(product.details)
                        .map(
                          ([k, v]) => `
                        <li>
                          <span class="spec-key">${escapeHTML(k)}</span>
                          <span class="spec-val">${escapeHTML(v)}</span>
                        </li>
                      `
                        )
                        .join("")}
                    </ul>
                  </div>
                </details>

                <details class="pdp-accordion-item">
                  <summary>
                    <span>Jewellery Care</span>
                    <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                  </summary>
                  <div class="pdp-accordion-content">
                    <ul class="pdp-care-list">
                      <li>Gently wipe your 925 sterling silver piece with the included soft lint-free cloth after wearing.</li>
                      <li>Store flat inside your ARGENT anti-tarnish pouch away from direct sunlight and humidity.</li>
                      <li>Apply perfumes, sprays, and lotions before fastening your jewellery to preserve rhodium brilliance.</li>
                      <li>Covered by our complimentary 6-month finish polish and clasp care service.</li>
                    </ul>
                  </div>
                </details>

                <details class="pdp-accordion-item">
                  <summary>
                    <span>Share</span>
                    <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                  </summary>
                  <div class="pdp-accordion-content">
                    <div class="pdp-share-row">
                      <span>Share ${escapeHTML(product.name)} with a friend or save for your wishlist.</span>
                      <button type="button" class="offer-copy-btn" id="pdp-share-copy">Copy link</button>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </div>

          <!-- Related Products (No Add to Cart Buttons, No Explore All Link) -->
          <section class="related-section" aria-labelledby="related-heading">
            <div class="section-header">
              <h2 class="section-title" id="related-heading">You may also like</h2>
            </div>
            <div class="product-grid">
              ${related.map((p) => renderProductCard(p, { showBestseller: false, showAddToCart: false })).join("")}
            </div>
          </section>
        </div>
      </article>
    `;

    bindProductPageEvents(product);
  }

  function bindProductPageEvents(product) {
    const updateGallery = (idx) => {
      state.pdpSlideIdx = (idx + 5) % 5;
      const stage = document.getElementById("pdp-main-stage");
      if (stage) stage.innerHTML = renderJewelleryScene(product, state.pdpSlideIdx, "square");
      document.querySelectorAll("[data-pdp-thumb]").forEach((btn, i) => {
        const active = i === state.pdpSlideIdx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    };

    document.getElementById("pdp-prev-slide")?.addEventListener("click", () => updateGallery(state.pdpSlideIdx - 1));
    document.getElementById("pdp-next-slide")?.addEventListener("click", () => updateGallery(state.pdpSlideIdx + 1));
    document.querySelectorAll("[data-pdp-thumb]").forEach((btn) => {
      btn.addEventListener("click", () => updateGallery(Number(btn.dataset.pdpThumb)));
    });

    // Ring size pill selection
    document.querySelectorAll("[data-ring-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pdpRingSize = btn.dataset.ringSize;
        const label = document.getElementById("selected-ring-size");
        if (label) label.textContent = state.pdpRingSize;
        document.querySelectorAll("[data-ring-size]").forEach((pill) => {
          const active = pill.dataset.ringSize === state.pdpRingSize;
          pill.classList.toggle("is-selected", active);
          pill.setAttribute("aria-pressed", active ? "true" : "false");
        });
      });
    });

    const qtyVal = document.getElementById("pdp-qty-val");
    document.getElementById("pdp-qty-dec")?.addEventListener("click", () => {
      if (state.pdpQty > 1) {
        state.pdpQty -= 1;
        if (qtyVal) qtyVal.textContent = String(state.pdpQty);
      }
    });
    document.getElementById("pdp-qty-inc")?.addEventListener("click", () => {
      if (state.pdpQty < 10) {
        state.pdpQty += 1;
        if (qtyVal) qtyVal.textContent = String(state.pdpQty);
      }
    });

    const chosenSize = () => (product.category === "rings" ? state.pdpRingSize : "");

    document.getElementById("pdp-add-to-cart")?.addEventListener("click", () => {
      addToCart(product.slug, state.pdpQty, true, chosenSize());
    });

    document.getElementById("pdp-buy-now")?.addEventListener("click", () => {
      addToCart(product.slug, state.pdpQty, false, chosenSize());
      renderCartDrawer();
      openDialog(document.getElementById("cart-drawer"));
    });

    document.getElementById("delivery-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("delivery-pincode");
      const result = document.getElementById("delivery-result");
      const pin = (input?.value || "").trim();
      if (!/^[1-9][0-9]{5}$/.test(pin)) {
        result.textContent = "Please enter a valid 6-digit Indian pincode (e.g., 560038).";
        result.className = "delivery-result is-error";
        return;
      }
      const firstDigit = Number(pin[0]);
      const startDays = firstDigit === 5 || firstDigit === 4 || firstDigit === 1 ? 2 : 4;
      const endDays = startDays + 2;
      const fmt = (d) =>
        new Date(2026, 11, 6 + d).toLocaleDateString("en-IN", {
          weekday: "short",
          day: "numeric",
          month: "short",
        });
      result.textContent = `Delivery to ${pin} estimated between ${fmt(startDays)} \u2013 ${fmt(endDays)} \u00B7 Free insured shipping & COD available.`;
      result.className = "delivery-result is-ok";
    });

    document.querySelectorAll("[data-copy-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.copyCode;
        copyText(code);
        btn.textContent = "Copied";
        showToast(`Offer code ${code} copied to clipboard`);
        window.setTimeout(() => {
          btn.textContent = "Copy";
        }, 1800);
      });
    });

    document.getElementById("pdp-share-copy")?.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      copyText(window.location.href);
      btn.textContent = "Link copied";
      showToast("Product link copied to clipboard");
      window.setTimeout(() => {
        btn.textContent = "Copy link";
      }, 1800);
    });
  }

  /* ========================================================================
     Cart & Toast System
     ======================================================================== */

  function cartItemKey(slug, size = "") {
    return size ? `${slug}::${size}` : slug;
  }

  function addToCart(slug, qty = 1, notify = true, size = "") {
    const product = PRODUCTS.find((p) => p.slug === slug);
    if (!product || !product.inStock) return;
    const key = cartItemKey(slug, size);
    const existing = state.cart.find((item) => cartItemKey(item.slug, item.size) === key);
    if (existing) {
      existing.qty = Math.min(20, existing.qty + qty);
    } else {
      state.cart.push({ slug, qty, size });
    }
    updateCartBadge();
    if (notify) {
      const sizeText = size ? ` (Size ${size})` : "";
      showToast(`Added "${product.name}"${sizeText} to your bag`);
    }
  }

  function updateCartBadge() {
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById("cart-count");
    if (!badge) return;
    badge.textContent = String(totalQty);
    badge.hidden = totalQty === 0;
  }

  function renderCartDrawer() {
    const body = document.getElementById("cart-drawer-body");
    const footer = document.getElementById("cart-drawer-footer");
    const subtitle = document.getElementById("cart-drawer-subtitle");
    const subtotalEl = document.getElementById("cart-subtotal-value");

    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    subtitle.textContent = `${totalQty} item${totalQty === 1 ? "" : "s"}`;

    if (state.cart.length === 0) {
      footer.hidden = true;
      body.innerHTML = `
        <div class="cart-empty">
          <p>Your ARGENT bag is currently empty.</p>
          <a href="#/collection" class="btn-pill-black" id="cart-empty-shop">Explore Silver</a>
        </div>
      `;
      document.getElementById("cart-empty-shop")?.addEventListener("click", () => {
        closeDialog(document.getElementById("cart-drawer"));
      });
      return;
    }

    let subtotal = 0;
    body.innerHTML = state.cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.slug === entry.slug);
        if (!product) return "";
        const key = cartItemKey(entry.slug, entry.size);
        subtotal += product.salePrice * entry.qty;
        return `
          <div class="cart-item">
            <div class="cart-thumb">${renderJewelleryScene(product, 0, "square")}</div>
            <div class="cart-item-info">
              <a href="#/product/${escapeHTML(product.slug)}" class="cart-item-title" data-cart-nav>${escapeHTML(product.name)}</a>
              ${entry.size ? `<span class="cart-item-meta">Ring Size: ${escapeHTML(entry.size)}</span>` : ""}
              <div class="cart-item-price">${formatINR(product.salePrice * entry.qty)}</div>
              <div class="cart-item-controls">
                <div class="cart-mini-qty">
                  <button type="button" data-cart-dec="${escapeHTML(key)}" aria-label="Decrease quantity">&minus;</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-cart-inc="${escapeHTML(key)}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-cart-remove="${escapeHTML(key)}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    subtotalEl.textContent = formatINR(subtotal);
    footer.hidden = false;

    body.querySelectorAll("[data-cart-nav]").forEach((a) => {
      a.addEventListener("click", () => closeDialog(document.getElementById("cart-drawer")));
    });
    body.querySelectorAll("[data-cart-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.cart.find((c) => cartItemKey(c.slug, c.size) === btn.dataset.cartDec);
        if (!item) return;
        item.qty -= 1;
        if (item.qty <= 0) {
          state.cart = state.cart.filter((c) => cartItemKey(c.slug, c.size) !== btn.dataset.cartDec);
        }
        updateCartBadge();
        renderCartDrawer();
      });
    });
    body.querySelectorAll("[data-cart-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.cart.find((c) => cartItemKey(c.slug, c.size) === btn.dataset.cartInc);
        if (!item) return;
        item.qty = Math.min(20, item.qty + 1);
        updateCartBadge();
        renderCartDrawer();
      });
    });
    body.querySelectorAll("[data-cart-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cart = state.cart.filter((c) => cartItemKey(c.slug, c.size) !== btn.dataset.cartRemove);
        updateCartBadge();
        renderCartDrawer();
      });
    });
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const toast = document.createElement("div");
    toast.className = "toast-item";
    toast.setAttribute("role", "status");
    toast.innerHTML = `
      <span>${escapeHTML(message)}</span>
      <button type="button" class="toast-close" aria-label="Dismiss notification">&times;</button>
    `;

    const dismiss = () => {
      if (toast.parentNode) toast.remove();
    };

    toast.querySelector(".toast-close")?.addEventListener("click", dismiss);
    region.appendChild(toast);

    while (region.children.length > 2) {
      region.firstElementChild?.remove();
    }

    window.setTimeout(() => {
      if (!toast.contains(document.activeElement)) dismiss();
    }, 3400);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch {
      // ignore fallback errors
    }
    ta.remove();
  }

  /* ========================================================================
     Dialogs & Overlays
     ======================================================================== */

  function openDialog(dialog) {
    if (!dialog || dialog.open) return;
    state.lastFocusedBeforeDialog = document.activeElement;
    dialog.showModal();
  }

  function closeDialog(dialog) {
    if (!dialog || !dialog.open) return;
    dialog.close();
    if (state.lastFocusedBeforeDialog && typeof state.lastFocusedBeforeDialog.focus === "function") {
      state.lastFocusedBeforeDialog.focus();
    }
  }

  function setupBackdropDismiss(dialog) {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) {
        closeDialog(dialog);
      }
    });
  }

  function openSearchOverlay(initialQuery = "") {
    const searchDialog = document.getElementById("search-dialog");
    const searchInput = document.getElementById("overlay-search-input");
    if (searchInput) searchInput.value = initialQuery;
    renderSearchResults(initialQuery);
    openDialog(searchDialog);
    searchInput?.focus();
  }

  function renderSearchResults(query) {
    const container = document.getElementById("overlay-search-results");
    if (!container) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.occasion.replace("-", " ").includes(q)
        )
      : PRODUCTS.filter((p) => p.bestseller).slice(0, 6);

    if (matches.length === 0) {
      container.innerHTML = `<p style="padding: 16px 0; color: var(--ink-muted); text-align: center;">No silver pieces found for &ldquo;${escapeHTML(query)}&rdquo;.</p>`;
      return;
    }

    container.innerHTML = matches
      .slice(0, 8)
      .map(
        (p) => `
      <a href="#/product/${escapeHTML(p.slug)}" class="search-result-row" data-close-search>
        <div class="search-result-thumb">${renderJewelleryScene(p, 0, "square")}</div>
        <div>
          <div class="search-result-name">${escapeHTML(p.name)}</div>
          <div class="search-result-cat">${escapeHTML(p.categoryLabel)} &middot; ${p.inStock ? "In stock" : "Sold out"}</div>
        </div>
        <div class="search-result-price">${formatINR(p.salePrice)}</div>
      </a>
    `
      )
      .join("");

    container.querySelectorAll("[data-close-search]").forEach((el) => {
      el.addEventListener("click", () => closeDialog(document.getElementById("search-dialog")));
    });
  }

  function openTrackOrderModal() {
    const dialog = document.getElementById("info-dialog");
    document.getElementById("info-dialog-title").textContent = "Track Your Order";
    const body = document.getElementById("info-dialog-body");
    body.innerHTML = `
      <p>Enter your ARGENT order number (for example, <strong>ARG-20481</strong>) to check dispatch and courier status.</p>
      <form id="track-order-form" style="display:flex; gap:8px;">
        <label class="visually-hidden" for="track-order-id">Order number</label>
        <input type="text" id="track-order-id" class="text-input" placeholder="e.g. ARG-20481" autocomplete="off">
        <button type="submit" class="btn-black">Track</button>
      </form>
      <p id="track-order-result" aria-live="polite"></p>
    `;
    document.getElementById("track-order-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (document.getElementById("track-order-id")?.value || "").trim();
      const res = document.getElementById("track-order-result");
      if (!val || val.length < 4) {
        res.textContent = "Please enter an order ID with at least 4 characters.";
        res.style.color = "var(--discount-red)";
        return;
      }
      res.textContent = `Order ${val.toUpperCase()} is quality-checked at our Bengaluru Atelier and scheduled for express dispatch today.`;
      res.style.color = "var(--stock-green)";
    });
    openDialog(dialog);
  }

  function openInfoModal(title, html) {
    const dialog = document.getElementById("info-dialog");
    document.getElementById("info-dialog-title").textContent = title;
    document.getElementById("info-dialog-body").innerHTML = html;
    openDialog(dialog);
  }

  /* ========================================================================
     Router
     ======================================================================== */

  function parseRoute() {
    const raw = window.location.hash || "#/";
    const withoutHash = raw.replace(/^#/, "");
    const [pathPart, queryPart] = withoutHash.split("?");
    const path = pathPart || "/";
    const params = new URLSearchParams(queryPart || "");
    return { path, params };
  }

  function updateDesktopNavActive(path, params) {
    document.querySelectorAll(".desktop-nav .nav-link").forEach((el) => el.classList.remove("is-active"));
    if (path === "/collection") {
      const cat = params.get("category");
      if (cat && !cat.includes(",")) {
        document.querySelector(`[data-nav="${cat}"]`)?.classList.add("is-active");
      } else if (params.get("sort") === "best-selling") {
        document.querySelector('[data-nav="bestsellers"]')?.classList.add("is-active");
      } else if (params.get("sort") === "date-new-old") {
        document.querySelector('[data-nav="new"]')?.classList.add("is-active");
      } else {
        document.querySelector('[data-nav="all"]')?.classList.add("is-active");
      }
    }
  }

  function clearPageTimers() {
    if (state.heroTimer) {
      window.clearInterval(state.heroTimer);
      state.heroTimer = null;
    }
    if (state.brandTimer) {
      window.clearInterval(state.brandTimer);
      state.brandTimer = null;
    }
  }

  function handleRoute() {
    clearPageTimers();

    const { path, params } = parseRoute();
    updateDesktopNavActive(path, params);

    if (path === "/" || path === "") {
      document.title = "ARGENT \u2014 Pure 925 Sterling Silver Jewellery";
      renderHomeView();
    } else if (path === "/collection") {
      state.collectionFilters = {
        inStock: params.get("stock") === "in",
        outOfStock: params.get("stock") === "out",
        priceFrom: params.get("minPrice") || "",
        priceTo: params.get("maxPrice") || "",
        categories: params.get("category") ? params.get("category").split(",") : [],
        occasion: params.get("occasion") || "",
        query: params.get("q") || "",
        sort: params.get("sort") || "featured",
      };
      document.title = `${getCollectionHeading()} \u2014 ARGENT`;
      renderCollectionView();
    } else if (path.startsWith("/product/")) {
      const slug = decodeURIComponent(path.slice("/product/".length));
      const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
      document.title = `${product.name} \u2014 ARGENT`;
      renderProductView(product.slug);
    } else {
      document.title = "ARGENT \u2014 Pure 925 Sterling Silver Jewellery";
      renderHomeView();
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ========================================================================
     Announcement Bar & Global Wiring
     ======================================================================== */

  function initAnnouncementBar() {
    const textEl = document.getElementById("announcement-text");
    const update = (idx) => {
      state.announcementIdx = (idx + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length;
      if (textEl) textEl.textContent = ANNOUNCEMENTS[state.announcementIdx];
    };

    document.getElementById("announcement-prev")?.addEventListener("click", () => update(state.announcementIdx - 1));
    document.getElementById("announcement-next")?.addEventListener("click", () => update(state.announcementIdx + 1));

    if (!prefersReducedMotion()) {
      state.announcementTimer = window.setInterval(() => update(state.announcementIdx + 1), 5000);
    }
  }

  function initGlobalEvents() {
    // Delegated Add to Cart on product cards across views
    document.getElementById("main-content")?.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-to-cart]");
      if (addBtn && !addBtn.disabled) {
        addToCart(addBtn.dataset.addToCart, 1);
      }
    });

    // Dialog backdrop dismiss
    ["mobile-drawer", "filter-drawer", "cart-drawer", "search-dialog", "info-dialog"].forEach((id) => {
      const dlg = document.getElementById(id);
      if (dlg) setupBackdropDismiss(dlg);
    });

    // Mobile drawer
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileOpenBtn = document.getElementById("open-mobile-drawer");
    mobileOpenBtn?.addEventListener("click", () => {
      openDialog(mobileDrawer);
      mobileOpenBtn.setAttribute("aria-expanded", "true");
    });
    mobileDrawer?.addEventListener("close", () => {
      mobileOpenBtn?.setAttribute("aria-expanded", "false");
    });
    document.getElementById("close-mobile-drawer")?.addEventListener("click", () => closeDialog(mobileDrawer));
    mobileDrawer?.querySelectorAll("[data-close-drawer]").forEach((el) => {
      el.addEventListener("click", () => closeDialog(mobileDrawer));
    });
    document.getElementById("drawer-track-btn")?.addEventListener("click", () => {
      closeDialog(mobileDrawer);
      openTrackOrderModal();
    });
    document.getElementById("drawer-search-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = (document.getElementById("drawer-search-input")?.value || "").trim();
      closeDialog(mobileDrawer);
      if (q) {
        window.location.hash = `#/collection?q=${encodeURIComponent(q)}`;
      } else {
        window.location.hash = "#/collection";
      }
    });

    // Desktop centered pill search -> opens search overlay cleanly
    const desktopSearchForm = document.getElementById("desktop-search-form");
    const desktopSearchInput = document.getElementById("desktop-search-input");
    desktopSearchInput?.addEventListener("click", () => {
      openSearchOverlay(desktopSearchInput.value.trim());
    });
    desktopSearchForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      openSearchOverlay((desktopSearchInput?.value || "").trim());
    });

    // Filter drawer (no sort inside drawer)
    const filterDrawer = document.getElementById("filter-drawer");
    document.getElementById("close-filter-drawer")?.addEventListener("click", () => closeDialog(filterDrawer));
    document.getElementById("filter-clear-btn")?.addEventListener("click", () => {
      resetCollectionFilters();
      syncFilterDrawerControls();
      closeDialog(filterDrawer);
    });
    document.getElementById("filter-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.collectionFilters.inStock = document.getElementById("filter-in-stock").checked;
      state.collectionFilters.outOfStock = document.getElementById("filter-out-of-stock").checked;
      state.collectionFilters.priceFrom = document.getElementById("filter-price-from").value.trim();
      state.collectionFilters.priceTo = document.getElementById("filter-price-to").value.trim();
      state.collectionFilters.categories = Array.from(
        document.querySelectorAll('#filter-category-chips input[type="checkbox"]:checked')
      ).map((cb) => cb.value);
      closeDialog(filterDrawer);
      renderCollectionView();
    });

    // Cart drawer
    const cartDrawer = document.getElementById("cart-drawer");
    document.getElementById("open-cart")?.addEventListener("click", () => {
      renderCartDrawer();
      openDialog(cartDrawer);
    });
    document.getElementById("close-cart-drawer")?.addEventListener("click", () => closeDialog(cartDrawer));
    document.getElementById("cart-checkout-btn")?.addEventListener("click", () => {
      const count = state.cart.reduce((s, i) => s + i.qty, 0);
      closeDialog(cartDrawer);
      showToast(`Order preview confirmed for ${count} piece${count === 1 ? "" : "s"} (demo storefront)`);
    });

    // Search overlay
    const searchDialog = document.getElementById("search-dialog");
    const searchInput = document.getElementById("overlay-search-input");
    document.getElementById("open-search")?.addEventListener("click", () => {
      openSearchOverlay("");
    });
    document.getElementById("close-search-dialog")?.addEventListener("click", () => closeDialog(searchDialog));
    searchInput?.addEventListener("input", () => renderSearchResults(searchInput.value));

    // Info modal & Header/Footer actions
    const infoDialog = document.getElementById("info-dialog");
    document.getElementById("close-info-dialog")?.addEventListener("click", () => closeDialog(infoDialog));
    document.getElementById("desktop-track-btn")?.addEventListener("click", openTrackOrderModal);
    document.getElementById("open-account")?.addEventListener("click", () => {
      openInfoModal(
        "ARGENT Member Atelier",
        `<p>Sign in to view saved sterling wishlists, warranty cards, and past orders.</p>
         <p style="font-size:13px; color:var(--ink-muted);">This is a self-contained static storefront demonstration \u2014 no external login or data storage is active.</p>`
      );
    });

    document.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.action === "track") openTrackOrderModal();
        if (btn.dataset.action === "care") {
          openInfoModal(
            "925 Silver Care Guide",
            `<p><strong>Everyday Shine:</strong> Wipe your sterling silver gently with a soft lint-free cloth after wearing to remove skin oils and lotions.</p>
             <p><strong>Safe Storage:</strong> Store each piece flat inside its anti-tarnish ARGENT suede pouch away from direct sunlight.</p>
             <p><strong>6-Month Warranty:</strong> Every purchase includes complimentary rhodium refresh and clasp servicing within six months.</p>`
          );
        }
      });
    });

    // Floating chat button
    document.getElementById("floating-chat-btn")?.addEventListener("click", () => {
      showToast("ARGENT Stylist Desk is available Mon\u2013Sat, 10 AM \u2013 7 PM IST.");
    });

    window.addEventListener("hashchange", handleRoute);
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */

  initAnnouncementBar();
  initGlobalEvents();
  handleRoute();
})();
