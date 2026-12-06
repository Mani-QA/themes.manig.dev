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
    { maxPrice: 1999, label: "Under \u20B91999", kicker: "Everyday Essentials", cls: "budget-tile-1", cat: "toe-rings" },
    { maxPrice: 2999, label: "Under \u20B92999", kicker: "Thoughtful Gifts", cls: "budget-tile-2", cat: "earrings" },
    { maxPrice: 4999, label: "Under \u20B94999", kicker: "Statement Pieces", cls: "budget-tile-3", cat: "bracelets" },
    { maxPrice: 7999, label: "Under \u20B97999", kicker: "Atelier Editions", cls: "budget-tile-4", cat: "necklaces" },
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

  const TESTIMONIALS = [
    {
      name: "Meera Subramanian",
      city: "Chennai",
      product: "Luna Box Chain Bracelet",
      rating: 5,
      quote: "Featherlight on the wrist and has not lost a hint of shine after three months of daily wear. The rhodium coat feels genuinely luxe.",
    },
    {
      name: "Ananya Deshmukh",
      city: "Pune",
      product: "Clover Bead Adjustable Toe Rings",
      rating: 5,
      quote: "Finally found toe rings that never pinch inside closed shoes. The subtle beadwork catches sunlight without looking bulky.",
    },
    {
      name: "Rhea Chatterjee",
      city: "Kolkata",
      product: "Aurora Pearl Bar Necklace",
      rating: 5,
      quote: "Wore this to a work summit and an evening dinner back-to-back. Packaging arrived with a crisp 925 certificate and polishing cloth.",
    },
    {
      name: "Kavita Nair",
      city: "Kochi",
      product: "Whisper Bell Silver Anklet",
      rating: 5,
      quote: "Soft musical chime rather than loud clinking, and the lobster clasp locks securely. Ordered a second pair for my sister the same week.",
    },
    {
      name: "Nidhi Malhotra",
      city: "Gurugram",
      product: "Aria Solitaire Promise Ring",
      rating: 5,
      quote: "The prong setting sits low so it never snags on knits. Everyone at the studio thought it was white gold until I told them it is sterling silver.",
    },
    {
      name: "Divya Kulkarni",
      city: "Bengaluru",
      product: "Tiny Star Kids Silver Anklets",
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
      histogram: [112, 12, 3, 1, 0],
      reviews: [
        { author: "Meera S.", date: "22 Nov 2026", rating: 5, title: "Effortless daily staple", body: "Sits flat on my wrist even while typing all day. The extender makes it easy to layer next to my watch." },
        { author: "Tanvi R.", date: "14 Nov 2026", rating: 5, title: "True mirror shine", body: "Came in a suede pouch with a 925 stamp clearly visible near the clasp. Zero skin redness." },
        { author: "Shruti K.", date: "03 Nov 2026", rating: 4, title: "Delicate and neat", body: "Subtle sheen and great gift box. Took one day longer than estimated to reach Jaipur, still worth it." },
      ],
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
      histogram: [69, 11, 3, 1, 0],
      reviews: [
        { author: "Pallavi M.", date: "28 Nov 2026", rating: 5, title: "Sculptural elegance", body: "Looks substantial without feeling heavy. Slides on easily and holds its shape." },
        { author: "Aarohi V.", date: "19 Nov 2026", rating: 5, title: "Office favorite", body: "Pairs with both tailored blazers and linen kurtas. Very clean finish along the inner edges." },
        { author: "Sneha D.", date: "09 Nov 2026", rating: 4, title: "Polished look", body: "Slightly snug for wider wrists initially, gently adjusted once and now fits comfortably." },
      ],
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
      histogram: [50, 5, 1, 0, 0],
      reviews: [
        { author: "Roshni B.", date: "01 Dec 2026", rating: 5, title: "Safe smooth edges", body: "Bought for my niece's fourth birthday. No sharp corners anywhere and the charm discs are adorable." },
        { author: "Neha P.", date: "24 Nov 2026", rating: 5, title: "Grows with her", body: "Love the extra jump rings so we won't outgrow it in six months." },
        { author: "Lakshmi T.", date: "16 Nov 2026", rating: 5, title: "Sweet gift wrap", body: "Arrived ready to gift in a soft blush box." },
      ],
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
      histogram: [173, 16, 4, 1, 0],
      reviews: [
        { author: "Ishita G.", date: "29 Nov 2026", rating: 5, title: "Zero earlobe irritation", body: "My ears react to plated brass within an hour, yet I have worn these five days straight with total comfort." },
        { author: "Swati J.", date: "17 Nov 2026", rating: 5, title: "Subtle sparkle", body: "Just the right size for daily office wear. Catches light beautifully on video calls." },
        { author: "Preeti L.", date: "08 Nov 2026", rating: 5, title: "Secure backs", body: "Extra silicone backs included in the box were a thoughtful touch." },
      ],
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
      histogram: [92, 14, 4, 2, 0],
      reviews: [
        { author: "Ritu A.", date: "01 Dec 2026", rating: 5, title: "Featherlight bold hoop", body: "No pulling on the lobe at all. The hinge clicks firmly shut every time." },
        { author: "Aditi S.", date: "25 Nov 2026", rating: 5, title: "Instant polish", body: "Elevates a plain white tee in two seconds. Love the tapered silhouette." },
        { author: "Sonal M.", date: "12 Nov 2026", rating: 4, title: "Great everyday diameter", body: "22 mm is the sweet spot—noticeable without getting caught in scarves." },
      ],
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
      histogram: [59, 6, 2, 0, 0],
      reviews: [
        { author: "Charu N.", date: "20 Nov 2026", rating: 5, title: "Showstopper pair", body: "Wore them to a reception and received compliments all evening. Surprisingly light for the length." },
        { author: "Malavika P.", date: "11 Nov 2026", rating: 5, title: "Clean craftsmanship", body: "Even the back of the lattice is smoothly finished so it doesn't snag hair." },
        { author: "Deepa R.", date: "02 Nov 2026", rating: 5, title: "Worth waiting for restock", body: "Grabbed these last month before they sold out. True heirloom sparkle." },
      ],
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
      histogram: [193, 17, 4, 1, 0],
      reviews: [
        { author: "Ananya D.", date: "30 Nov 2026", rating: 5, title: "Zero pinching", body: "Wear them every day with running shoes and slides alike. The open ends are completely smooth." },
        { author: "Bhavna K.", date: "21 Nov 2026", rating: 5, title: "Stays bright", body: "Waterproof as promised—survived monsoons and beach walks with zero dullness." },
        { author: "Hema C.", date: "10 Nov 2026", rating: 5, title: "Dainty detailing", body: "Delicate beadwork looks authentic and refined." },
      ],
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
      histogram: [72, 13, 4, 2, 0],
      reviews: [
        { author: "Radhika V.", date: "27 Nov 2026", rating: 5, title: "Festive charm", body: "Wore them with silk sarees during family celebrations. Crisp floral carving." },
        { author: "Meenal S.", date: "18 Nov 2026", rating: 5, title: "Great fit", body: "Holds adjustment firmly once set to size." },
        { author: "Gauri T.", date: "06 Nov 2026", rating: 4, title: "Slightly bold motif", body: "A bit wider than minimalist bands, ideal for festive outfits." },
      ],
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
      histogram: [52, 8, 2, 1, 0],
      reviews: [
        { author: "Nandini K.", date: "15 Nov 2026", rating: 5, title: "Sleek and modern", body: "Does not look overly traditional—goes seamlessly with western outfits too." },
        { author: "Pooja B.", date: "04 Nov 2026", rating: 5, title: "Super comfortable", body: "Forget I even have them on." },
        { author: "Rekha M.", date: "24 Oct 2026", rating: 4, title: "Nice polish", body: "Clean finish and speedy shipping." },
      ],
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
        "Size": "Adjustable US 6\u20138 (Comfort Split)",
        "Finish": "Platinum-tone Rhodium Plating",
        "Certification": "ARGENT 925 Authenticity Card",
      },
      histogram: [158, 13, 4, 1, 0],
      reviews: [
        { author: "Nidhi M.", date: "30 Nov 2026", rating: 5, title: "Looks like white gold", body: "The cathedral prongs let light pass right through the stone. Worn daily for weeks without any dulling." },
        { author: "Sanya K.", date: "23 Nov 2026", rating: 5, title: "Perfect travel ring", body: "Bought this as a worry-free travel solitaire and ended up wearing it everywhere." },
        { author: "Kriti P.", date: "13 Nov 2026", rating: 5, title: "Sparkle is unreal", body: "Very neatly balanced band width and smooth inside." },
      ],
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
        "Size": "Adjustable US 5.5\u20138",
        "Finish": "High-gloss Rhodium Coat",
        "Certification": "ARGENT 925 Authenticity Card",
      },
      histogram: [86, 13, 4, 1, 0],
      reviews: [
        { author: "Tanya W.", date: "02 Dec 2026", rating: 5, title: "Stacks seamlessly", body: "Nests right underneath my Aria solitaire ring like a custom bridal set." },
        { author: "Isha R.", date: "26 Nov 2026", rating: 5, title: "Minimal perfection", body: "Super sleek on the index finger too." },
        { author: "Mitali J.", date: "19 Nov 2026", rating: 4, title: "Dainty silhouette", body: "Delicate profile and true-to-photo lustre." },
      ],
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
        "Size": "Adjustable US 6\u20138.5",
        "Finish": "Triple Rhodium Mirror Finish",
        "Certification": "ARGENT 925 Authenticity Card",
      },
      histogram: [44, 4, 1, 0, 0],
      reviews: [
        { author: "Devika S.", date: "01 Dec 2026", rating: 5, title: "Art Deco vibe", body: "The step-cut facets reflect soft hall-of-mirrors flashes instead of harsh glare. Gorgeous piece." },
        { author: "Roshni M.", date: "23 Nov 2026", rating: 5, title: "Luxury weight", body: "Feels substantial and sits squarely without spinning." },
        { author: "Anjali H.", date: "14 Nov 2026", rating: 5, title: "Evening standout", body: "Arrived in a velvet presentation case." },
      ],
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
      histogram: [145, 13, 3, 1, 0],
      reviews: [
        { author: "Rhea C.", date: "29 Nov 2026", rating: 5, title: "Boardroom to dinner", body: "Sits cleanly at the collarbone and never flips upside down. The pearls have a lovely soft lustre." },
        { author: "Nisha V.", date: "20 Nov 2026", rating: 5, title: "Gift hit", body: "Gifted this for my mother's anniversary and she wears it every weekend." },
        { author: "Smita P.", date: "11 Nov 2026", rating: 5, title: "Tangle-free chain", body: "Fine yet sturdy chain links with an easy-to-hook extender." },
      ],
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
      histogram: [73, 11, 3, 1, 0],
      reviews: [
        { author: "Aakanksha T.", date: "02 Dec 2026", rating: 5, title: "Zero tangling", body: "Pre-layered spacing is spot-on so both chains stay distinct throughout the evening." },
        { author: "Zoya F.", date: "24 Nov 2026", rating: 5, title: "Shimmers softly", body: "The satellite beads catch candle light wonderfully." },
        { author: "Vidya R.", date: "16 Nov 2026", rating: 4, title: "Very chic", body: "Looks great over scoop and V-neck tops." },
      ],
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
      histogram: [40, 1, 0, 0, 0],
      reviews: [
        { author: "Sanjana K.", date: "03 Dec 2026", rating: 5, title: "Pure liquid silver", body: "Reflects light like a ribbon of mercury. Arrived flat in a dedicated keepsake box." },
        { author: "Trisha N.", date: "28 Nov 2026", rating: 5, title: "Worth every rupee", body: "Heirloom heft and impeccable clasp tension." },
        { author: "Madhuri B.", date: "21 Nov 2026", rating: 5, title: "Timeless statement", body: "Needs no other necklace—carries an entire outfit effortlessly." },
      ],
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
      histogram: [131, 13, 3, 1, 0],
      reviews: [
        { author: "Kavita N.", date: "29 Nov 2026", rating: 5, title: "Gentle musical chime", body: "Soft whisper sound rather than loud clinking. Worn in the shower daily with zero tarnish." },
        { author: "Priya E.", date: "19 Nov 2026", rating: 5, title: "Sturdy chain", body: "Feels secure and doesn't pull at ankle hair." },
        { author: "Arpita S.", date: "07 Nov 2026", rating: 5, title: "Ordered a second one", body: "Loved wearing one so much I came back to make it a pair." },
      ],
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
      histogram: [67, 6, 1, 0, 0],
      reviews: [
        { author: "Divya K.", date: "28 Nov 2026", rating: 5, title: "Baby-soft finish", body: "Checked every star edge by hand—totally smooth and gentle." },
        { author: "Sushma R.", date: "17 Nov 2026", rating: 5, title: "Stays fastened", body: "My active 3-year-old wears them all day without the clasp opening." },
        { author: "Anitha M.", date: "05 Nov 2026", rating: 5, title: "Adorable keepsake", body: "Came with a cute care pouch and authenticity card." },
      ],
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
      histogram: [43, 7, 2, 0, 0],
      reviews: [
        { author: "Vanshika G.", date: "22 Nov 2026", rating: 5, title: "Resort-ready shine", body: "Glitters softly against tanned ankles and layers cleanly in one clasp." },
        { author: "Komal A.", date: "13 Nov 2026", rating: 5, title: "Zero snagging", body: "Bezel settings keep the stones completely smooth against hems." },
        { author: "Ritika P.", date: "01 Nov 2026", rating: 4, title: "Stunning drape", body: "Hope it restocks soon—my friend wants one too." },
      ],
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
    announcementTimer: null,
    testimonialIdx: 0,
    cart: [], // [{ slug, qty }]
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
      out += `<svg width="14" height="14" viewBox="0 0 24 24" fill="${filled}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z"/></svg>`;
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

  function renderJewelleryScene(product, slideIdx = 0) {
    const uid = ++svgUid;
    const bgId = `bg-${uid}`;
    const metalId = `mt-${uid}`;
    const accentId = `ac-${uid}`;
    const palette = product.palettes[slideIdx % product.palettes.length];
    const glyph = jewelleryGlyphPaths(product.category, product.glyphStyle, metalId, accentId);

    let extraFrame = "";
    let transform = "";

    if (slideIdx === 1) {
      extraFrame = `<path d="M0 246 Q160 206 320 250 L320 320 L0 320 Z" fill="#ffffff" opacity="0.45"/>`;
      transform = `transform="translate(160 160) rotate(-6) scale(1.04) translate(-160 -160)"`;
    } else if (slideIdx === 2) {
      extraFrame = `
        <circle cx="160" cy="160" r="118" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.7"/>
        <circle cx="160" cy="160" r="96" fill="#ffffff" opacity="0.24"/>
      `;
      transform = `transform="translate(160 160) scale(1.16) translate(-160 -160)"`;
    } else if (slideIdx === 3) {
      extraFrame = `
        <rect x="34" y="34" width="252" height="252" rx="22" fill="#ffffff" opacity="0.58" stroke="#ffffff" stroke-width="2"/>
        <rect x="52" y="52" width="216" height="216" rx="16" fill="url(#${bgId})" opacity="0.72"/>
        <text x="160" y="270" text-anchor="middle" font-family="Georgia, serif" font-size="11" letter-spacing="4" fill="#595b67">ARGENT GIFT BOX</text>
      `;
      transform = `transform="translate(160 154) scale(0.86) translate(-160 -160)"`;
    } else if (slideIdx === 4) {
      extraFrame = `
        <rect x="26" y="26" width="268" height="268" rx="18" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.8"/>
        <g transform="translate(242, 62)">
          <circle cx="0" cy="0" r="24" fill="#ffffff" opacity="0.92"/>
          <circle cx="0" cy="0" r="20" fill="none" stroke="#d63d66" stroke-width="1"/>
          <text x="0" y="3" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="700" fill="#17171c">925</text>
        </g>
        <text x="160" y="282" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="600" letter-spacing="2.5" fill="#4a4d57">HALLMARKED STERLING SILVER</text>
      `;
      transform = `transform="translate(160 156) scale(0.92) translate(-160 -160)"`;
    } else {
      extraFrame = `<ellipse cx="160" cy="242" rx="84" ry="14" fill="#242833" opacity="0.07"/>`;
    }

    return `
      <svg viewBox="0 0 320 320" role="img" aria-label="${escapeHTML(product.name)} studio illustration">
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
        <rect width="320" height="320" fill="url(#${bgId})"/>
        <circle cx="62" cy="58" r="54" fill="#ffffff" opacity="0.28"/>
        <circle cx="272" cy="264" r="68" fill="#ffffff" opacity="0.2"/>
        ${extraFrame}
        <g ${transform}>
          ${glyph}
        </g>
        <path d="M242 96 L245 104 L253 107 L245 110 L242 118 L239 110 L231 107 L239 104 Z" fill="#ffffff" opacity="0.88"/>
        <path d="M84 222 L86 227 L91 229 L86 231 L84 236 L82 231 L77 229 L82 227 Z" fill="#ffffff" opacity="0.72"/>
      </svg>
    `;
  }

  function renderBudgetGlyph(catSlug) {
    const uid = ++svgUid;
    const sample = PRODUCTS.find((p) => p.category === catSlug) || PRODUCTS[0];
    const metalId = `bmt-${uid}`;
    const accentId = `bac-${uid}`;
    const glyph = jewelleryGlyphPaths(catSlug, sample.glyphStyle, metalId, accentId);

    return `
      <svg viewBox="0 0 320 320" aria-hidden="true">
        <defs>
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
        <g transform="translate(160 160) scale(1.06) translate(-160 -160)">
          ${glyph}
        </g>
      </svg>
    `;
  }

  function renderCategoryGlyph(cat) {
    const uid = ++svgUid;
    const sample = PRODUCTS.find((p) => p.category === cat.slug) || PRODUCTS[0];
    const bgId = `cbg-${uid}`;
    const metalId = `cmt-${uid}`;
    const accentId = `cac-${uid}`;
    const glyph = jewelleryGlyphPaths(cat.slug, sample.glyphStyle, metalId, accentId);

    return `
      <svg viewBox="0 0 320 320" aria-hidden="true">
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
        <rect width="320" height="320" fill="url(#${bgId})"/>
        <g transform="translate(160 160) scale(1.06) translate(-160 -160)">
          ${glyph}
        </g>
      </svg>
    `;
  }

  function renderHeroArt(slideIdx) {
    const uid = ++svgUid;
    const mId = `hm-${uid}`;
    const aId = `ha-${uid}`;
    const configs = [
      { cat: "necklaces", variant: 0, ring: "#f2a7be" },
      { cat: "rings", variant: 0, ring: "#b5bcd4" },
      { cat: "bracelets", variant: 1, ring: "#e5b8b4" },
    ];
    const cfg = configs[slideIdx % configs.length];
    const glyph = jewelleryGlyphPaths(cfg.cat, cfg.variant, mId, aId);

    return `
      <svg viewBox="0 0 360 300" aria-hidden="true">
        <defs>
          <linearGradient id="${mId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="35%" stop-color="#dce1eb"/>
            <stop offset="72%" stop-color="#8791a4"/>
            <stop offset="100%" stop-color="#f2f5fa"/>
          </linearGradient>
          <radialGradient id="${aId}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="60%" stop-color="#f8dce7"/>
            <stop offset="100%" stop-color="#c3cbd9"/>
          </radialGradient>
        </defs>
        <rect x="20" y="16" width="320" height="268" rx="28" fill="#ffffff" opacity="0.46"/>
        <circle cx="180" cy="150" r="108" fill="#ffffff" opacity="0.58"/>
        <circle cx="180" cy="150" r="120" fill="none" stroke="${cfg.ring}" stroke-width="1.6" stroke-dasharray="5 6"/>
        <g transform="translate(20, -10)">
          ${glyph}
        </g>
        <path d="M274 72 L277 82 L287 85 L277 88 L274 98 L271 88 L261 85 L271 82 Z" fill="#ffffff"/>
        <path d="M84 212 L86 218 L92 220 L86 222 L84 228 L82 222 L76 220 L82 218 Z" fill="#ffffff" opacity="0.85"/>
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
      <svg viewBox="0 0 320 240" aria-hidden="true">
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

  function renderBrandBannerArt() {
    const uid = ++svgUid;
    const mId = `bm-${uid}`;
    return `
      <svg viewBox="0 0 260 220" aria-hidden="true">
        <defs>
          <linearGradient id="${mId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="45%" stop-color="#d8dee9"/>
            <stop offset="100%" stop-color="#9ca6b8"/>
          </linearGradient>
        </defs>
        <circle cx="130" cy="110" r="90" fill="none" stroke="rgba(255,217,228,0.35)" stroke-width="1.5" stroke-dasharray="4 6"/>
        <circle cx="130" cy="110" r="70" fill="rgba(255,255,255,0.06)" stroke="url(#${mId})" stroke-width="2.5"/>
        <circle cx="130" cy="110" r="56" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
        <path d="M130 62 L134 73 L145 77 L134 81 L130 92 L126 81 L115 77 L126 73 Z" fill="#ffd9e4"/>
        <text x="130" y="122" text-anchor="middle" font-family="Georgia, serif" font-size="30" font-weight="600" letter-spacing="4" fill="#ffffff">925</text>
        <text x="130" y="143" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="600" letter-spacing="2.5" fill="#ffd9e4">STERLING SILVER</text>
      </svg>
    `;
  }

  /* ========================================================================
     Shared Component Renderers
     ======================================================================== */

  function renderProductCard(product) {
    const pct = discountPercent(product);
    const badgeHTML = product.bestseller
      ? `<span class="bestseller-badge">BESTSELLER</span>`
      : "";
    const ctaHTML = product.inStock
      ? `<button type="button" class="btn-pink product-card-cta" data-add-to-cart="${escapeHTML(product.slug)}">ADD TO CART</button>`
      : `<button type="button" class="btn-pink product-card-cta" disabled>SOLD OUT</button>`;

    return `
      <article class="product-card">
        <a href="#/product/${escapeHTML(product.slug)}" class="product-media-link" aria-label="View ${escapeHTML(product.name)}">
          ${badgeHTML}
          ${renderJewelleryScene(product, 0)}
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
     HOME VIEW (10 Sections in Exact Brief Order)
     ======================================================================== */

  function renderHomeView() {
    const bestSellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 8);
    const newArrivals = [...PRODUCTS]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 4);

    const heroSlides = [
      {
        cls: "hero-slide-1",
        eyebrow: "PURE 925 STERLING SILVER",
        heading: "Luminous Silver, Crafted for Every Day",
        copy: "Hallmarked rhodium-finished silhouettes designed to move effortlessly from sunlit mornings to evening celebrations.",
        ctaLabel: "SHOP NOW",
        ctaHref: "#/collection",
      },
      {
        cls: "hero-slide-2",
        eyebrow: "THE SOLITAIRE EDIT",
        heading: "Modern Rings That Stack With Ease",
        copy: "Low-profile prongs, whisper-smooth shanks, and diamond-grade sparkle engineered for effortless comfort.",
        ctaLabel: "SHOP RINGS",
        ctaHref: "#/collection?category=rings",
      },
      {
        cls: "hero-slide-3",
        eyebrow: "GIFTING ATELIER",
        heading: "Keepsake Silver Gifts Under \u20B92,999",
        copy: "Every piece arrives in our signature blush box with a 925 authenticity card and complimentary polishing cloth.",
        ctaLabel: "EXPLORE GIFTS",
        ctaHref: "#/collection?maxPrice=2999",
      },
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
      <!-- 1. Hero Carousel -->
      <section class="hero-section" aria-label="Featured highlights" id="hero-carousel">
        <div class="hero-track" id="hero-track">
          ${heroSlides
            .map(
              (slide, i) => `
            <div class="hero-slide ${slide.cls}" role="group" aria-roledescription="slide" aria-label="Slide ${i + 1} of ${heroSlides.length}">
              <div class="hero-slide-inner">
                <div class="hero-card">
                  <span class="hero-eyebrow">${slide.eyebrow}</span>
                  ${i === 0 ? `<h1 class="hero-heading">${slide.heading}</h1>` : `<h2 class="hero-heading">${slide.heading}</h2>`}
                  <p class="hero-copy">${slide.copy}</p>
                  <a href="${slide.ctaHref}" class="btn-pill-black">${slide.ctaLabel}</a>
                </div>
                <div class="hero-artwork">
                  ${renderHeroArt(i)}
                </div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
        <button type="button" class="hero-arrow hero-arrow-prev" id="hero-prev" aria-label="Previous slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button type="button" class="hero-arrow hero-arrow-next" id="hero-next" aria-label="Next slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
        </button>
        <div class="hero-dots" role="tablist" aria-label="Hero slide controls">
          ${heroSlides
            .map(
              (_, i) =>
                `<button type="button" class="hero-dot" role="tab" data-hero-dot="${i}" aria-label="Go to slide ${i + 1}" aria-selected="${i === 0 ? "true" : "false"}"></button>`
            )
            .join("")}
        </div>
      </section>

      <!-- 2. Category Circles -->
      <section class="section-block" aria-labelledby="cat-heading">
        <div class="container">
          <div class="section-header section-header-center">
            <h2 class="section-title" id="cat-heading">Shop by Category</h2>
            <p class="section-subtitle">Explore hallmarked 925 sterling silver across six signature silhouettes</p>
          </div>
          <div class="category-grid">
            ${CATEGORIES.map(
              (cat) => `
              <a href="#/collection?category=${cat.slug}" class="category-circle-card">
                <div class="category-ring">
                  <div class="category-circle-inner">
                    ${renderCategoryGlyph(cat)}
                  </div>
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
            <div>
              <h2 class="section-title" id="bestsellers-heading">Best Sellers</h2>
            </div>
            <a href="#/collection?sort=best-selling" class="section-link">View all</a>
          </div>
          <div class="product-grid">
            ${bestSellers.map(renderProductCard).join("")}
          </div>
        </div>
      </section>

      <!-- 4. Trust Bar -->
      <section class="trust-bar-section" aria-label="Atelier guarantees">
        <div class="container">
          <ul class="trust-bar-grid">
            ${trustItems
              .map(
                (item) => `
              <li class="trust-bar-item">
                <span class="trust-icon-circle" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${item.icon}</svg>
                </span>
                <span class="trust-bar-label">${item.label}</span>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      </section>

      <!-- 5. Shop Under Budget -->
      <section class="section-block" aria-labelledby="budget-heading">
        <div class="container">
          <div class="section-header section-header-center">
            <h2 class="section-title" id="budget-heading">Shop Under Budget</h2>
            <p class="section-subtitle">Curated pure silver finds thoughtfully priced for gifting and self-treats</p>
          </div>
          <div class="budget-grid">
            ${BUDGET_TIERS.map((tier) => `
                <a href="#/collection?maxPrice=${tier.maxPrice}" class="budget-tile ${tier.cls}">
                  <span class="budget-kicker">${tier.kicker}</span>
                  <div class="budget-svg-wrap">
                    ${renderBudgetGlyph(tier.cat)}
                  </div>
                  <span class="budget-price">${tier.label}</span>
                </a>
              `).join("")}
          </div>
        </div>
      </section>

      <!-- 6. New Arrivals -->
      <section class="section-block" style="padding-top: 0;" aria-labelledby="new-arrivals-heading">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title" id="new-arrivals-heading">New Arrivals</h2>
            </div>
            <a href="#/collection?sort=date-new-old" class="section-link">View all</a>
          </div>
          <div class="product-grid">
            ${newArrivals.map(renderProductCard).join("")}
          </div>
        </div>
      </section>

      <!-- 7. Brand Banner -->
      <section class="brand-banner-wrap" aria-labelledby="brand-banner-heading">
        <div class="container">
          <div class="brand-banner">
            <div>
              <p class="brand-banner-eyebrow">ARGENT SILVER ATELIER</p>
              <h2 class="brand-banner-title" id="brand-banner-heading">Pure 925 Sterling, Finished to Endure</h2>
              <p class="brand-banner-text">
                Every ARGENT piece begins with ethically refined 92.5% pure silver and receives a skin-safe rhodium finish that shrugs off daily humidity. Hallmarked, hypoallergenic, and designed to stay luminous season after season.
              </p>
              <a href="#/collection" class="btn-banner-light">Explore Collection</a>
            </div>
            <div class="brand-banner-art">
              ${renderBrandBannerArt()}
            </div>
          </div>
        </div>
      </section>

      <!-- 8. Shop By Occasion -->
      <section class="section-block" style="padding-top: var(--space-4);" aria-labelledby="occasion-heading">
        <div class="container">
          <div class="section-header section-header-center">
            <h2 class="section-title" id="occasion-heading">Shop By Occasion</h2>
            <p class="section-subtitle">Effortless sterling styles matched to every moment on your calendar</p>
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
                  <span aria-hidden="true">&rarr;</span>
                </div>
              </a>
            `
            ).join("")}
          </div>
        </div>
      </section>

      <!-- 9. Testimonials -->
      <section class="section-block testimonials-section" aria-labelledby="testimonials-heading">
        <div class="container">
          <div class="section-header section-header-center">
            <h2 class="section-title" id="testimonials-heading">Loved by Silver Collectors</h2>
            <div class="testimonial-summary">
              ${renderStarsHTML(5)}
              <span><strong>4.9 / 5</strong> &middot; Based on 1,240+ verified reviews</span>
            </div>
          </div>
          <div class="testimonial-controls">
            <button type="button" class="carousel-circle-btn" id="testimonial-prev" aria-label="Previous testimonials">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button type="button" class="carousel-circle-btn" id="testimonial-next" aria-label="Next testimonials">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
          <div class="testimonial-grid" id="testimonial-grid"></div>
        </div>
      </section>

      <!-- 10. SEO Text Block -->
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
    state.testimonialIdx = 0;
    bindHomeCarousels();
    renderTestimonialCards();
  }

  function bindHomeCarousels() {
    const track = document.getElementById("hero-track");
    const prevBtn = document.getElementById("hero-prev");
    const nextBtn = document.getElementById("hero-next");
    const dots = document.querySelectorAll("[data-hero-dot]");
    const section = document.getElementById("hero-carousel");
    const slideCount = 3;

    const updateHero = (idx) => {
      state.heroIdx = (idx + slideCount) % slideCount;
      if (track) {
        track.style.transform = `translateX(-${state.heroIdx * 100}%)`;
      }
      dots.forEach((dot, i) => {
        dot.setAttribute("aria-selected", i === state.heroIdx ? "true" : "false");
      });
    };

    prevBtn?.addEventListener("click", () => updateHero(state.heroIdx - 1));
    nextBtn?.addEventListener("click", () => updateHero(state.heroIdx + 1));
    dots.forEach((dot) => {
      dot.addEventListener("click", () => updateHero(Number(dot.dataset.heroDot)));
    });

    const startHeroTimer = () => {
      stopHeroTimer();
      if (prefersReducedMotion()) return;
      state.heroTimer = window.setInterval(() => updateHero(state.heroIdx + 1), 6000);
    };

    const stopHeroTimer = () => {
      if (state.heroTimer) {
        window.clearInterval(state.heroTimer);
        state.heroTimer = null;
      }
    };

    section?.addEventListener("pointerenter", stopHeroTimer);
    section?.addEventListener("pointerleave", startHeroTimer);
    section?.addEventListener("focusin", stopHeroTimer);
    section?.addEventListener("focusout", startHeroTimer);
    startHeroTimer();

    document.getElementById("testimonial-prev")?.addEventListener("click", () => {
      state.testimonialIdx = (state.testimonialIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      renderTestimonialCards();
    });

    document.getElementById("testimonial-next")?.addEventListener("click", () => {
      state.testimonialIdx = (state.testimonialIdx + 1) % TESTIMONIALS.length;
      renderTestimonialCards();
    });
  }

  function renderTestimonialCards() {
    const grid = document.getElementById("testimonial-grid");
    if (!grid) return;
    const isDesktop = window.innerWidth >= 820;
    const count = isDesktop ? 3 : 1;
    const items = [];
    for (let i = 0; i < count; i++) {
      items.push(TESTIMONIALS[(state.testimonialIdx + i) % TESTIMONIALS.length]);
    }
    grid.innerHTML = items
      .map(
        (t) => `
      <article class="testimonial-card">
        ${renderStarsHTML(t.rating)}
        <p class="testimonial-quote">&ldquo;${escapeHTML(t.quote)}&rdquo;</p>
        <div class="testimonial-author">
          <div>
            <div class="testimonial-name">${escapeHTML(t.name)}</div>
            <div class="testimonial-meta">${escapeHTML(t.city)} &middot; ${escapeHTML(t.product)}</div>
          </div>
          <span class="verified-tag">Verified</span>
        </div>
      </article>
    `
      )
      .join("");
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

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <section class="collection-page">
        <div class="container">
          <header class="collection-header">
            <h1 class="collection-title">${escapeHTML(heading)}</h1>
            <p class="collection-desc">Certified 925 sterling silver pieces finished with skin-safe rhodium coating and backed by our 6-month warranty.</p>
          </header>

          <div class="collection-toolbar">
            <button type="button" class="filter-trigger-btn" id="open-filter-drawer" aria-controls="filter-drawer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="4" y1="6" x2="20" y2="6"/>
                <circle cx="9" cy="6" r="2.2" fill="#ffffff"/>
                <line x1="4" y1="12" x2="20" y2="12"/>
                <circle cx="15" cy="12" r="2.2" fill="#ffffff"/>
                <line x1="4" y1="18" x2="20" y2="18"/>
                <circle cx="10" cy="18" r="2.2" fill="#ffffff"/>
              </svg>
              <span>Filter and sort</span>
            </button>
            <span class="collection-count" id="collection-count">${countLabel}</span>
          </div>

          ${renderActiveFilterPills()}

          ${
            filtered.length > 0
              ? `<div class="product-grid" id="collection-grid">${filtered.map(renderProductCard).join("")}</div>`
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
    document.getElementById("filter-sort-select").value = f.sort;

    const chipsWrap = document.getElementById("filter-category-chips");
    chipsWrap.innerHTML = CATEGORIES.map(
      (cat) => `
      <label class="filter-chip-label">
        <input type="checkbox" name="category" value="${cat.slug}" ${f.categories.includes(cat.slug) ? "checked" : ""}>
        <span>${cat.label}</span>
      </label>
    `
    ).join("");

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
      sort: "featured",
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

    const savings = product.comparePrice - product.salePrice;
    const related = [
      ...PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug),
      ...PRODUCTS.filter((p) => p.category !== product.category && p.bestseller),
    ].slice(0, 4);

    const totalHist = product.histogram.reduce((a, b) => a + b, 0) || 1;

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <article class="product-page">
        <div class="container">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="#/collection?category=${escapeHTML(product.category)}">${escapeHTML(product.categoryLabel)}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">${escapeHTML(product.name)}</span>
          </nav>

          <div class="pdp-grid">
            <!-- Left Column: Gallery -->
            <div class="pdp-gallery">
              <div class="pdp-stage-wrap">
                <button type="button" class="pdp-zoom-btn" id="pdp-zoom-btn" aria-label="Zoom product image">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7"/>
                    <path d="M21 21l-4.35-4.35"/>
                    <path d="M11 8v6M8 11h6"/>
                  </svg>
                </button>
                <div id="pdp-main-stage">${renderJewelleryScene(product, 0)}</div>
              </div>

              <div class="pdp-gallery-nav">
                <button type="button" class="gallery-arrow-btn" id="pdp-prev-slide" aria-label="Previous gallery image">&lsaquo;</button>
                <span class="pdp-gallery-counter" id="pdp-gallery-counter">1/5</span>
                <button type="button" class="gallery-arrow-btn" id="pdp-next-slide" aria-label="Next gallery image">&rsaquo;</button>
              </div>

              <div class="pdp-thumbs" role="tablist" aria-label="Product gallery views">
                ${[0, 1, 2, 3, 4]
                  .map(
                    (idx) => `
                  <button type="button" class="pdp-thumb-btn ${idx === 0 ? "is-active" : ""}" data-pdp-thumb="${idx}" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" aria-label="View angle ${idx + 1}">
                    ${renderJewelleryScene(product, idx)}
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

              <div class="pdp-trust-line">
                ${renderStarsHTML(product.rating)}
                <span class="tabular"><strong>${product.rating.toFixed(1)}</strong> (${product.reviewCount} reviews)</span>
                <span aria-hidden="true">&middot;</span>
                <a href="#pdp-reviews-anchor" id="jump-to-reviews">Read reviews</a>
              </div>

              <div class="pdp-price-block">
                <div class="pdp-price-row">
                  <span class="pdp-compare">${formatINR(product.comparePrice)}</span>
                  <span class="pdp-sale">${formatINR(product.salePrice)}</span>
                  <span class="pdp-save">(Save ${formatINR(savings)})</span>
                </div>
                <p class="pdp-tax-note">Taxes included.</p>
              </div>

              <div class="pdp-stock-row">
                <span class="stock-dot ${product.inStock ? "in-stock" : "out-of-stock"}" aria-hidden="true"></span>
                <span>${product.inStock ? "IN STOCK \u2014 READY TO SHIP" : "OUT OF STOCK \u2014 RESTOCKING SOON"}</span>
              </div>

              <!-- Trust Icons 2x2 Grid -->
              <div class="pdp-trust-grid" aria-label="Product guarantees">
                <div class="pdp-trust-cell">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h11a5 5 0 1 1 0 10H9"/><path d="M7 6l-4 4 4 4"/></svg>
                  <span>Easy 7 Day Return</span>
                </div>
                <div class="pdp-trust-cell">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="13" height="10" rx="1.5"/><path d="M15 9h4l3 3.5V16h-7V9Z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/></svg>
                  <span>Free Shipping</span>
                </div>
                <div class="pdp-trust-cell">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3Z"/><path d="M9 12l2 2 4-4"/></svg>
                  <span>6 Month Warranty</span>
                </div>
                <div class="pdp-trust-cell">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 5-8 13L4 8l8-5Z"/><path d="M4 8h16M9 8l3 13 3-13"/></svg>
                  <span>Certified 925 Silver</span>
                </div>
              </div>

              <!-- Quantity Selector -->
              <div class="pdp-qty-row">
                <span class="pdp-field-label" id="qty-label">Quantity</span>
                <div class="qty-stepper" role="group" aria-labelledby="qty-label">
                  <button type="button" class="qty-btn" id="pdp-qty-dec" aria-label="Decrease quantity" ${product.inStock ? "" : "disabled"}>&minus;</button>
                  <span class="qty-value" id="pdp-qty-val">1</span>
                  <button type="button" class="qty-btn" id="pdp-qty-inc" aria-label="Increase quantity" ${product.inStock ? "" : "disabled"}>+</button>
                </div>
              </div>

              <!-- Primary CTAs -->
              <div class="pdp-cta-stack">
                ${
                  product.inStock
                    ? `
                  <button type="button" class="btn-pink btn-full" id="pdp-add-to-cart">ADD TO CART</button>
                  <button type="button" class="btn-black btn-full" id="pdp-buy-now">Buy it now</button>
                `
                    : `
                  <button type="button" class="btn-pink btn-full" disabled>SOLD OUT</button>
                  <button type="button" class="btn-black btn-full" disabled>Currently unavailable</button>
                `
                }
              </div>

              <!-- Check Delivery Date -->
              <div class="delivery-checker">
                <label class="pdp-field-label" for="delivery-pincode">Check Delivery Date</label>
                <form class="delivery-form" id="delivery-form" novalidate>
                  <input type="text" id="delivery-pincode" class="text-input" inputmode="numeric" maxlength="6" placeholder="Enter 6-digit pincode" autocomplete="postal-code">
                  <button type="submit" class="btn-outline">Check</button>
                </form>
                <p class="delivery-result" id="delivery-result" aria-live="polite"></p>
              </div>

              <!-- OFFERS FOR YOU -->
              <section class="offers-panel" aria-labelledby="offers-panel-title">
                <h2 class="offers-heading" id="offers-panel-title">OFFERS FOR YOU</h2>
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

              <!-- Native Accordions -->
              <div class="pdp-accordions" aria-label="Product information">
                <details class="pdp-accordion-item" open>
                  <summary>
                    <span>Description</span>
                    <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                  </summary>
                  <div class="pdp-accordion-content">
                    <p>${escapeHTML(product.description)}</p>
                  </div>
                </details>

                <details class="pdp-accordion-item">
                  <summary>
                    <span>Product details</span>
                    <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                  </summary>
                  <div class="pdp-accordion-content">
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
                    <span>Delivery &amp; Returns</span>
                    <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                  </summary>
                  <div class="pdp-accordion-content">
                    <p>Orders dispatch from our Bengaluru studio within 24 business hours via insured express courier. Shipping is complimentary on orders above &#8377;1,499. Enjoy effortless 7-day returns and exchanges on unworn pieces in original packaging, plus a 6-month finish and rhodium warranty.</p>
                  </div>
                </details>
              </div>
            </div>
          </div>

          <!-- Reviews Section -->
          <section class="pdp-reviews-section" id="pdp-reviews-anchor" aria-labelledby="reviews-heading">
            <div class="section-header">
              <h2 class="section-title" id="reviews-heading">Customer Reviews</h2>
            </div>

            <div class="reviews-overview">
              <div class="reviews-score-box">
                <div class="reviews-big-score">${product.rating.toFixed(1)}</div>
                ${renderStarsHTML(product.rating)}
                <p class="reviews-total-label">Based on ${product.reviewCount} verified reviews</p>
              </div>

              <div class="histogram-list" aria-label="Rating breakdown">
                ${[5, 4, 3, 2, 1]
                  .map((star, idx) => {
                    const count = product.histogram[idx] || 0;
                    const pct = Math.round((count / totalHist) * 100);
                    return `
                    <div class="histogram-row">
                      <span>${star} &#9733;</span>
                      <div class="histogram-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${star} star ratings: ${pct}%">
                        <div class="histogram-fill" style="width: ${pct}%;"></div>
                      </div>
                      <span class="histogram-count">${count}</span>
                    </div>
                  `;
                  })
                  .join("")}
              </div>
            </div>

            <div class="review-cards-grid">
              ${product.reviews
                .map(
                  (rev) => `
                <article class="review-card">
                  <div class="review-card-top">
                    ${renderStarsHTML(rev.rating)}
                    <span class="review-date">${escapeHTML(rev.date)}</span>
                  </div>
                  <h3 class="review-title">${escapeHTML(rev.title)}</h3>
                  <p class="review-body">${escapeHTML(rev.body)}</p>
                  <div class="review-author">
                    ${escapeHTML(rev.author)} <span class="verified-tag">Verified Buyer</span>
                  </div>
                </article>
              `
                )
                .join("")}
            </div>
          </section>

          <!-- You May Also Like -->
          <section class="related-section" aria-labelledby="related-heading">
            <div class="section-header">
              <h2 class="section-title" id="related-heading">You may also like</h2>
              <a href="#/collection" class="section-link">Explore all</a>
            </div>
            <div class="product-grid">
              ${related.map(renderProductCard).join("")}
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
      const counter = document.getElementById("pdp-gallery-counter");
      if (stage) stage.innerHTML = renderJewelleryScene(product, state.pdpSlideIdx);
      if (counter) counter.textContent = `${state.pdpSlideIdx + 1}/5`;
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

    document.getElementById("pdp-zoom-btn")?.addEventListener("click", () => {
      renderZoomModal(product);
      openDialog(document.getElementById("zoom-dialog"));
    });

    document.getElementById("jump-to-reviews")?.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("pdp-reviews-anchor")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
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

    document.getElementById("pdp-add-to-cart")?.addEventListener("click", () => {
      addToCart(product.slug, state.pdpQty);
    });

    document.getElementById("pdp-buy-now")?.addEventListener("click", () => {
      addToCart(product.slug, state.pdpQty, false);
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
      const days = firstDigit === 5 || firstDigit === 4 || firstDigit === 1 ? 3 : 5;
      const eta = new Date(2026, 11, 6 + days);
      const formatted = eta.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });
      result.textContent = `Estimated delivery to ${pin} by ${formatted} \u00B7 Free insured shipping & COD available.`;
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
  }

  function renderZoomModal(product) {
    const stage = document.getElementById("zoom-stage");
    const counter = document.getElementById("zoom-counter");
    if (stage) stage.innerHTML = renderJewelleryScene(product, state.pdpSlideIdx);
    if (counter) counter.textContent = `${state.pdpSlideIdx + 1} / 5`;
  }

  /* ========================================================================
     Cart & Toast System
     ======================================================================== */

  function addToCart(slug, qty = 1, notify = true) {
    const product = PRODUCTS.find((p) => p.slug === slug);
    if (!product || !product.inStock) return;
    const existing = state.cart.find((item) => item.slug === slug);
    if (existing) {
      existing.qty = Math.min(20, existing.qty + qty);
    } else {
      state.cart.push({ slug, qty });
    }
    updateCartBadge();
    if (notify) {
      showToast(`Added "${product.name}" to your bag`);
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
        subtotal += product.salePrice * entry.qty;
        return `
          <div class="cart-item">
            <div class="cart-thumb">${renderJewelleryScene(product, 0)}</div>
            <div class="cart-item-info">
              <a href="#/product/${escapeHTML(product.slug)}" class="cart-item-title" data-cart-nav>${escapeHTML(product.name)}</a>
              <div class="cart-item-price">${formatINR(product.salePrice * entry.qty)}</div>
              <div class="cart-item-controls">
                <div class="cart-mini-qty">
                  <button type="button" data-cart-dec="${escapeHTML(product.slug)}" aria-label="Decrease quantity">&minus;</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-cart-inc="${escapeHTML(product.slug)}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-cart-remove="${escapeHTML(product.slug)}">Remove</button>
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
        const item = state.cart.find((c) => c.slug === btn.dataset.cartDec);
        if (!item) return;
        item.qty -= 1;
        if (item.qty <= 0) state.cart = state.cart.filter((c) => c.slug !== item.slug);
        updateCartBadge();
        renderCartDrawer();
      });
    });
    body.querySelectorAll("[data-cart-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.cart.find((c) => c.slug === btn.dataset.cartInc);
        if (!item) return;
        item.qty = Math.min(20, item.qty + 1);
        updateCartBadge();
        renderCartDrawer();
      });
    });
    body.querySelectorAll("[data-cart-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cart = state.cart.filter((c) => c.slug !== btn.dataset.cartRemove);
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

    // Keep at most 2 stacked toasts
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
        <div class="search-result-thumb">${renderJewelleryScene(p, 0)}</div>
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
      if (params.get("sort") === "best-selling") {
        document.querySelector('[data-nav="bestsellers"]')?.classList.add("is-active");
      } else if (params.get("sort") === "date-new-old") {
        document.querySelector('[data-nav="new"]')?.classList.add("is-active");
      } else if (params.get("maxPrice") === "2999") {
        document.querySelector('[data-nav="gift"]')?.classList.add("is-active");
      } else {
        document.querySelector('[data-nav="category"]')?.classList.add("is-active");
      }
    }
  }

  function handleRoute() {
    if (state.heroTimer) {
      window.clearInterval(state.heroTimer);
      state.heroTimer = null;
    }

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
    // Delegated Add to Cart on product cards across all views
    document.getElementById("main-content")?.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-to-cart]");
      if (addBtn && !addBtn.disabled) {
        addToCart(addBtn.dataset.addToCart, 1);
      }
    });

    // Dialog backdrop dismiss
    ["mobile-drawer", "filter-drawer", "cart-drawer", "search-dialog", "zoom-dialog", "info-dialog"].forEach((id) => {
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

    // Filter drawer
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
      state.collectionFilters.sort = document.getElementById("filter-sort-select").value;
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
      if (searchInput) searchInput.value = "";
      renderSearchResults("");
      openDialog(searchDialog);
      searchInput?.focus();
    });
    document.getElementById("close-search-dialog")?.addEventListener("click", () => closeDialog(searchDialog));
    searchInput?.addEventListener("input", () => renderSearchResults(searchInput.value));

    // Zoom modal
    const zoomDialog = document.getElementById("zoom-dialog");
    document.getElementById("close-zoom-dialog")?.addEventListener("click", () => closeDialog(zoomDialog));
    document.getElementById("zoom-prev")?.addEventListener("click", () => {
      const product = PRODUCTS.find((p) => p.slug === state.activePdpSlug);
      if (!product) return;
      state.pdpSlideIdx = (state.pdpSlideIdx + 4) % 5;
      renderZoomModal(product);
    });
    document.getElementById("zoom-next")?.addEventListener("click", () => {
      const product = PRODUCTS.find((p) => p.slug === state.activePdpSlug);
      if (!product) return;
      state.pdpSlideIdx = (state.pdpSlideIdx + 1) % 5;
      renderZoomModal(product);
    });

    // Info modal & Header/Footer actions
    const infoDialog = document.getElementById("info-dialog");
    document.getElementById("close-info-dialog")?.addEventListener("click", () => closeDialog(infoDialog));
    document.getElementById("desktop-track-btn")?.addEventListener("click", openTrackOrderModal);
    document.getElementById("open-account")?.addEventListener("click", () => {
      openInfoModal(
        "ARGENT Member Atelier",
        `<p>Sign in to view saved sterling wishlists, warranty cards, and past orders.</p>
         <p style="font-size:13px; color:var(--ink-muted);">This is a self-contained static storefront demonstration — no external login or data storage is active.</p>`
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

    // Floating chat button (decorative with polite toast)
    document.getElementById("floating-chat-btn")?.addEventListener("click", () => {
      showToast("ARGENT Stylist Desk is available Mon\u2013Sat, 10 AM \u2013 7 PM IST.");
    });

    // Re-render testimonials grid cleanly across breakpoint changes
    let resizeRaf = null;
    window.addEventListener("resize", () => {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = null;
        renderTestimonialCards();
      });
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
