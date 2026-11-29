/* ==========================================================================
   Idea Ledger — Self-Contained Startup Idea Directory Application
   Zero external dependencies · LocalStorage persistence · Hash routing
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "idea-ledger-state-v1";
  const PAGE_SIZE = 20;

  /* ------------------------------------------------------------------------
     Original Placeholder Dataset: 1,982 Startup Ideas
     ------------------------------------------------------------------------ */
  const RAW_IDEAS = [
    {
      slug: "cold-chain-calibrator",
      title: "Cold-Chain Sensor Audit Trail for Independent Pharmacies",
      summary: "Automated freezer compliance logs and excursion alerts replacing handwritten clipboards in local compounding pharmacies.",
      market: "B2B",
      type: "SaaS",
      opportunity: 9.2,
      pain: 9.4,
      searchVolume: "24.6K/mo",
      searchNum: 24600,
      revenueRange: "$600K–$2.4M ARR",
      heat: 92,
      sparkline: [22, 26, 28, 35, 41, 49, 54, 62, 68, 76, 84, 92],
      sparkColor: "orange",
      difficulty: "Moderate",
      highlights: ["Regulatory Tailwind", "Recurring Revenue", "Workflow Lock-in"],
      founderFit: ["Solo Technical", "Ops & Systems"],
      createdAt: "2026-11-28",
      popularity: 98,
      baseSaves: 312,
      baseRating: 4.8,
      motif: "gauge",
      brief: {
        pitch: "Independent compounding and specialty pharmacies face surprise state board audits where a single missing temperature sheet can trigger spoiled-inventory write-offs. A lightweight compliance layer pairs off-the-shelf Bluetooth probes with inspection-ready PDF packets and SMS escalation.",
        whoFor: "Owners and lead pharmacists operating 1 to 12 independent or compounding pharmacy locations.",
        gap: "Hospital-grade telemetry suites cost five figures per year and require IT onboarding, leaving small shops stuck on paper binders.",
        whyNow: "Tighter cold-storage rules for biologic refills and GLP-1 prescriptions have doubled daily logging workload across neighborhood pharmacies.",
        addressableMarket: "$420M US/CA",
        pricing: "$119–$299/mo per site",
        yearOne: "$180K–$340K ARR",
        ceiling: "$12M ARR",
        incumbent: "Enterprise hospital telemetry vendors & paper logs",
        verdict: "Strong wedge — high urgency, low churn, straightforward cold outreach."
      }
    },
    {
      slug: "lien-waiver-desk",
      title: "Subcontractor Lien Waiver Chase & Payout Desk",
      summary: "Collects signed conditional waivers, verifies insurance certificates, and unlocks progress draws for regional builders.",
      market: "B2B",
      type: "Platform",
      opportunity: 9.0,
      pain: 9.1,
      searchVolume: "19.8K/mo",
      searchNum: 19800,
      revenueRange: "$850K–$3.5M ARR",
      heat: 88,
      sparkline: [30, 32, 36, 40, 44, 52, 57, 63, 70, 74, 81, 88],
      sparkColor: "orange",
      difficulty: "Moderate",
      highlights: ["Workflow Lock-in", "Recurring Revenue", "Underserved Niche"],
      founderFit: ["Domain Operator", "Ops & Systems"],
      createdAt: "2026-11-26",
      popularity: 94,
      baseSaves: 284,
      baseRating: 4.7,
      motif: "ledger",
      brief: {
        pitch: "Regional general contractors lose three to five days every draw cycle chasing PDFs across text messages and email attachments. Lien Waiver Desk automates SMS reminders, validates policy dates, and assembles lender-ready draw packets.",
        whoFor: "Controllers and project accountants at commercial builders doing $5M–$60M in annual volume.",
        gap: "Full construction ERPs bury lien tracking behind rigid permissions and steep per-seat minimums.",
        whyNow: "Higher commercial lending scrutiny has made banks reject incomplete draw packages immediately instead of granting grace periods.",
        addressableMarket: "$780M North America",
        pricing: "$249/mo + $3 per packet",
        yearOne: "$220K–$420K ARR",
        ceiling: "$28M ARR",
        incumbent: "Spreadsheet trackers & heavyweight construction ERPs",
        verdict: "High retention B2B financial workflow with immediate payback."
      }
    },
    {
      slug: "quiet-clinic-intake",
      title: "Voice-to-Chart Pre-Visit Intake for Speech & OT Clinics",
      summary: "Lets parents complete pediatric therapy histories by voice memo and outputs structured evaluation drafts before arrival.",
      market: "B2B2C",
      type: "SaaS",
      opportunity: 8.8,
      pain: 8.9,
      searchVolume: "16.2K/mo",
      searchNum: 16200,
      revenueRange: "$400K–$1.6M ARR",
      heat: 84,
      sparkline: [18, 24, 29, 31, 39, 44, 51, 56, 65, 72, 79, 84],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["Low CAC Wedge", "Recurring Revenue", "High Margin"],
      founderFit: ["Solo Technical", "Design-Led"],
      createdAt: "2026-11-25",
      popularity: 89,
      baseSaves: 256,
      baseRating: 4.9,
      motif: "wave",
      brief: {
        pitch: "Pediatric speech and occupational therapists spend two unpaid hours nightly transcribing 14-page parent intake packets. A guided mobile voice interview turns a 7-minute parent walkthrough into structured developmental milestones ready for review.",
        whoFor: "Private pediatric speech, OT, and feeding therapy practices with 3 to 25 clinicians.",
        gap: "Practice management suites ship clunky PDF forms that parents leave half-blank on phones.",
        whyNow: "Insurance reimbursement rates have stayed flat while clinician burnout pushes clinics to adopt time-saving intake tools.",
        addressableMarket: "$310M US clinics",
        pricing: "$89/mo + $19 per clinician",
        yearOne: "$140K–$260K ARR",
        ceiling: "$9M ARR",
        incumbent: "Fillable PDF packets & generic form builders",
        verdict: "Clear before-and-after demo that sells in a single 15-minute call."
      }
    },
    {
      slug: "surplus-pallet-exchange",
      title: "Regional Surplus Packaging & Corrugated Box Exchange",
      summary: "Connects mid-size food makers holding misprinted or overstocked cartons with local e-commerce packers at 45% off.",
      market: "B2B",
      type: "Marketplace",
      opportunity: 8.5,
      pain: 8.2,
      searchVolume: "14.5K/mo",
      searchNum: 14500,
      revenueRange: "$500K–$2.2M GMV fee",
      heat: 79,
      sparkline: [25, 29, 34, 38, 42, 47, 50, 58, 63, 69, 73, 79],
      sparkColor: "blue",
      difficulty: "Moderate",
      highlights: ["Underserved Niche", "Low CAC Wedge"],
      founderFit: ["Domain Operator", "Growth Marketer"],
      createdAt: "2026-11-24",
      popularity: 82,
      baseSaves: 198,
      baseRating: 4.5,
      motif: "blocks",
      brief: {
        pitch: "Every packaging rebrand leaves warehouses sitting on 30 pallets of usable corrugated boxes they pay to haul to recycling. A metro-focused brokerage matches excess dimensions to nearby fulfillment teams looking to cut box spend.",
        whoFor: "3PL warehouse managers, CPG operations leads, and regional e-commerce shippers.",
        gap: "Liquidation brokers only touch full truckloads and ignore 5-to-20 pallet lots.",
        whyNow: "Corrugated kraft board prices have climbed three quarters straight while sustainable reuse mandates gain traction.",
        addressableMarket: "$610M regional packaging",
        pricing: "12% marketplace take rate",
        yearOne: "$160K–$300K net rev",
        ceiling: "$15M net rev",
        incumbent: "Local scrap haulers & ad-hoc LinkedIn posts",
        verdict: "Start in one dense logistics corridor before expanding city by city."
      }
    },
    {
      slug: "hoa-reserve-copilot",
      title: "HOA Reserve Study Simulator & Assessment Planner",
      summary: "Turns static 80-page engineering reserve reports into interactive 20-year cash-flow boards for volunteer condo boards.",
      market: "B2B2C",
      type: "SaaS",
      opportunity: 8.7,
      pain: 9.0,
      searchVolume: "21.3K/mo",
      searchNum: 21300,
      revenueRange: "$500K–$2.0M ARR",
      heat: 86,
      sparkline: [20, 23, 27, 34, 43, 50, 56, 61, 69, 75, 82, 86],
      sparkColor: "orange",
      difficulty: "Low",
      highlights: ["Regulatory Tailwind", "High Margin", "Underserved Niche"],
      founderFit: ["Solo Technical", "Design-Led"],
      createdAt: "2026-11-22",
      popularity: 87,
      baseSaves: 241,
      baseRating: 4.6,
      motif: "bars",
      brief: {
        pitch: "Volunteer condo treasurers inherit impenetrable PDF reserve studies and face angry owners whenever a roof assessment hits. Upload a reserve schedule to test dues trajectories, inflation sensitivity, and clear visual handouts for annual meetings.",
        whoFor: "Self-managed condo associations, HOA treasurers, and boutique property management firms.",
        gap: "Engineering firms sell one-off PDF updates every three years with zero interactive modeling between cycles.",
        whyNow: "Post-inspection state reserve laws now require formal multi-year funding disclosures in coastal and mid-rise buildings.",
        addressableMarket: "$390M US associations",
        pricing: "$49/mo per association",
        yearOne: "$130K–$270K ARR",
        ceiling: "$11M ARR",
        incumbent: "Static PDF reserve reports & fragile Excel sheets",
        verdict: "Compelling bottom-up wedge with strong word-of-mouth among property managers."
      }
    },
    {
      slug: "permit-expediter-radar",
      title: "Municipal Permit Queue Tracker for Solar & HVAC Installers",
      summary: "Scrapes county permit portals and emails crews when inspection windows open, preventing idle truck rolls.",
      market: "B2B",
      type: "SaaS",
      opportunity: 8.9,
      pain: 8.8,
      searchVolume: "17.9K/mo",
      searchNum: 17900,
      revenueRange: "$700K–$2.8M ARR",
      heat: 85,
      sparkline: [24, 28, 33, 37, 45, 51, 59, 64, 70, 76, 80, 85],
      sparkColor: "orange",
      difficulty: "Moderate",
      highlights: ["Workflow Lock-in", "Recurring Revenue", "Regulatory Tailwind"],
      founderFit: ["Solo Technical", "Ops & Systems"],
      createdAt: "2026-11-21",
      popularity: 91,
      baseSaves: 263,
      baseRating: 4.7,
      motif: "radar",
      brief: {
        pitch: "Residential trade installers lose thousands weekly waiting on opaque city inspection portals that never send webhooks. Permit Queue Tracker normalizes status changes across top counties into a single dispatch board.",
        whoFor: "Permit coordinators at regional solar, heat-pump, roofing, and ADU builders.",
        gap: "Field service CRMs track jobs internally but stay blind to municipal portal status changes.",
        whyNow: "Electrification rebates have flooded city building departments, stretching approval lead times by 3x.",
        addressableMarket: "$540M trade ops",
        pricing: "$179–$499/mo per branch",
        yearOne: "$200K–$380K ARR",
        ceiling: "$18M ARR",
        incumbent: "Manual portal refreshing & outsourced permit runners",
        verdict: "Defensible data moat once you cover the top 40 metro jurisdictions."
      }
    },
    {
      slug: "craft-roaster-cupping-log",
      title: "Batch Roast Curve & Wholesale Reorder Portal for Micro-Roasters",
      summary: "Pairs roast batch tasting notes with one-tap cafe standing orders and automated bag-label nutrition sheets.",
      market: "B2B",
      type: "Platform",
      opportunity: 7.8,
      pain: 7.6,
      searchVolume: "11.4K/mo",
      searchNum: 11400,
      revenueRange: "$250K–$1.1M ARR",
      heat: 71,
      sparkline: [32, 34, 36, 39, 43, 47, 50, 54, 59, 63, 68, 71],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["Recurring Revenue", "Workflow Lock-in"],
      founderFit: ["Design-Led", "Solo Technical"],
      createdAt: "2026-11-20",
      popularity: 76,
      baseSaves: 154,
      baseRating: 4.4,
      motif: "grid",
      brief: {
        pitch: "Small specialty roasters juggle roast telemetry in one tool, wholesale texts in another, and spreadsheets for green bean inventory. A calm unified portal ties weekly roast batches directly to cafe standing orders.",
        whoFor: "Independent coffee roasters shipping 400 to 6,000 pounds per week to local cafes.",
        gap: "Legacy roastery software looks dated and lacks clean self-serve wholesale ordering for busy cafe managers.",
        whyNow: "Green coffee price volatility makes yield tracking and batch margin visibility essential for survival.",
        addressableMarket: "$160M specialty coffee",
        pricing: "$79–$189/mo",
        yearOne: "$95K–$180K ARR",
        ceiling: "$5M ARR",
        incumbent: "Legacy desktop roast logs & text-message orders",
        verdict: "Focused lifestyle-to-midsize SaaS with loyal community distribution."
      }
    },
    {
      slug: "freight-detention-receipt",
      title: "GPS-Stamped Detention Fee Recovery for Small Trucking Fleets",
      summary: "Automatically compiles geofenced dock wait timestamps into dispute-proof detention invoices for 5-to-40 truck carriers.",
      market: "B2B",
      type: "Mobile app",
      opportunity: 8.6,
      pain: 9.2,
      searchVolume: "15.7K/mo",
      searchNum: 15700,
      revenueRange: "$450K–$1.9M ARR",
      heat: 83,
      sparkline: [21, 25, 30, 36, 41, 46, 52, 59, 67, 73, 78, 83],
      sparkColor: "orange",
      difficulty: "Moderate",
      highlights: ["Low CAC Wedge", "High Margin", "Underserved Niche"],
      founderFit: ["Solo Technical", "Domain Operator"],
      createdAt: "2026-11-19",
      popularity: 85,
      baseSaves: 229,
      baseRating: 4.6,
      motif: "route",
      brief: {
        pitch: "Small fleets forfeit over $1,200 per truck every year in unpaid dock detention because drivers forget arrival photos or miss broker notice windows. A driver-friendly companion app timestamps arrivals via geofence and emails clean proof packets automatically.",
        whoFor: "Dispatchers and owner-operators running 3 to 40 dry-van or reefer tractors.",
        gap: "ELD telematics portals log raw coordinates but never assemble broker-accepted detention claims.",
        whyNow: "Tight spot freight margins mean recovering 6 hours of detention per week can double net profit per truck.",
        addressableMarket: "$340M US small fleets",
        pricing: "$18/truck/mo or 10% recovered",
        yearOne: "$150K–$310K ARR",
        ceiling: "$14M ARR",
        incumbent: "Driver texts & ignored paper BOL timestamps",
        verdict: "ROI is measurable on week one — easy performance-based pilot."
      }
    },
    {
      slug: "sensory-toy-rotation-club",
      title: "Occupational-Therapist Curated Sensory Gear Rental Box",
      summary: "Monthly rotating weighted vests, balance boards, and tactile kits sanitized and matched to sensory profiles.",
      market: "D2C",
      type: "Ecommerce",
      opportunity: 7.9,
      pain: 8.1,
      searchVolume: "28.4K/mo",
      searchNum: 28400,
      revenueRange: "$350K–$1.5M ARR",
      heat: 77,
      sparkline: [29, 31, 35, 42, 46, 51, 55, 61, 64, 70, 73, 77],
      sparkColor: "blue",
      difficulty: "Moderate",
      highlights: ["Recurring Revenue", "Underserved Niche"],
      founderFit: ["Domain Operator", "Growth Marketer"],
      createdAt: "2026-11-18",
      popularity: 80,
      baseSaves: 176,
      baseRating: 4.5,
      motif: "blocks",
      brief: {
        pitch: "Parents of neurodivergent kids routinely buy $150 sensory tools their child ignores after ten minutes. A sanitized try-and-swap membership lets families test therapist-vetted gear before committing to keep favorites.",
        whoFor: "Parents of children ages 3–11 working with occupational therapists or school support plans.",
        gap: "Standard toy rental clubs target infants and lack clinical sensory categorization.",
        whyNow: "Rising early OT evaluations and growing parent communities make specialist curation highly shareable.",
        addressableMarket: "$280M US families",
        pricing: "$44/mo subscription + buyout",
        yearOne: "$180K–$360K revenue",
        ceiling: "$8M revenue",
        incumbent: "One-off online specialty stores",
        verdict: "Strong word-of-mouth through OT clinic referral cards."
      }
    },
    {
      slug: "micro-grant-watchdog",
      title: "Local Utility & City Rebate Finder for Commercial Kitchens",
      summary: "Matches restaurant equipment replacements to municipal energy grants and prepares rebate paperwork for a flat success fee.",
      market: "B2B",
      type: "Service",
      opportunity: 8.3,
      pain: 8.4,
      searchVolume: "13.1K/mo",
      searchNum: 13100,
      revenueRange: "$300K–$1.2M ARR",
      heat: 74,
      sparkline: [19, 22, 26, 30, 35, 41, 45, 52, 57, 62, 68, 74],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["Low CAC Wedge", "Regulatory Tailwind", "High Margin"],
      founderFit: ["Growth Marketer", "Ops & Systems"],
      createdAt: "2026-11-17",
      popularity: 74,
      baseSaves: 162,
      baseRating: 4.4,
      motif: "ledger",
      brief: {
        pitch: "Regional utilities offer $2,500–$18,000 rebates for high-efficiency dishwashers, induction ranges, and walk-in compressors, yet independent restaurants leave 80% unclaimed due to confusing forms.",
        whoFor: "Independent restaurateurs, bakery owners, and commercial kitchen equipment dealers.",
        gap: "Equipment dealers know specs but hate chasing utility post-installation inspections.",
        whyNow: "Municipal decarbonization funds have expanded commercial kitchen incentives across 26 states.",
        addressableMarket: "$220M rebate advisory",
        pricing: "15% of approved rebate",
        yearOne: "$140K–$290K revenue",
        ceiling: "$6M revenue",
        incumbent: "Manual utility PDF portals",
        verdict: "Partner with kitchen equipment wholesalers for zero-CAC deal flow."
      }
    },
    {
      slug: "quiet-desk-co2-puck",
      title: "E-Ink Air Quality & Focus Cadence Desk Puck",
      summary: "A silent, matte-ceramic e-ink desk display tracking CO2, humidity, and deep-work intervals without glowing screens.",
      market: "D2C",
      type: "Hardware",
      opportunity: 8.1,
      pain: 7.4,
      searchVolume: "31.5K/mo",
      searchNum: 31500,
      revenueRange: "$450K–$2.1M rev",
      heat: 82,
      sparkline: [26, 31, 35, 40, 48, 53, 58, 63, 69, 74, 79, 82],
      sparkColor: "orange",
      difficulty: "High",
      highlights: ["High Margin", "Low CAC Wedge"],
      founderFit: ["Hardware / IoT", "Design-Led"],
      createdAt: "2026-11-16",
      popularity: 93,
      baseSaves: 305,
      baseRating: 4.8,
      motif: "gauge",
      brief: {
        pitch: "Home office workers experience afternoon cognitive fog when room CO2 crosses 1,200 ppm, yet existing air monitors look like clunky hospital plastic. A warm, battery-sipping e-ink puck doubles as a quiet Pomodoro cadence timer.",
        whoFor: "Remote engineers, writers, and design-conscious desk setup enthusiasts.",
        gap: "Industrial CO2 meters have harsh LEDs and loud buzzers; desk timers lack environmental sensing.",
        whyNow: "Lower-cost photoacoustic CO2 sensors and crisp matte e-paper modules make sub-$119 retail viable.",
        addressableMarket: "$490M desk accessories",
        pricing: "$119 retail (no subscription)",
        yearOne: "$250K–$520K gross rev",
        ceiling: "$14M gross rev",
        incumbent: "Plastic industrial air monitors",
        verdict: "Natural crowdfunding launch with strong organic desk-tour virality."
      }
    },
    {
      slug: "estate-sale-cataloger",
      title: "Snap-to-Lot Pricing & Inventory App for Estate Sale Liquidators",
      summary: "Turns walkthrough room photos into priced lot sheets, barcode tags, and buyer preview galleries in an afternoon.",
      market: "B2B",
      type: "Mobile app",
      opportunity: 8.4,
      pain: 8.7,
      searchVolume: "16.8K/mo",
      searchNum: 16800,
      revenueRange: "$400K–$1.7M ARR",
      heat: 80,
      sparkline: [20, 24, 27, 33, 38, 44, 50, 56, 62, 68, 74, 80],
      sparkColor: "blue",
      difficulty: "Moderate",
      highlights: ["Workflow Lock-in", "Underserved Niche", "Recurring Revenue"],
      founderFit: ["Solo Technical", "Design-Led"],
      createdAt: "2026-11-15",
      popularity: 84,
      baseSaves: 214,
      baseRating: 4.6,
      motif: "grid",
      brief: {
        pitch: "Boutique estate sale operators spend three days manually researching mid-century furniture and kitchenware before opening doors. Rapid photo-batching produces sold-comp bands, printable thermal stickers, and an instant client settlement ledger.",
        whoFor: "Independent estate sale companies running 2 to 6 weekend sales per month.",
        gap: "Listing marketplaces focus on buyer traffic, not back-office tagging and family payout accounting.",
        whyNow: "A historic wave of household downsizing is keeping regional liquidators booked months ahead.",
        addressableMarket: "$260M estate liquidation",
        pricing: "$129/mo per crew",
        yearOne: "$135K–$260K ARR",
        ceiling: "$10M ARR",
        incumbent: "Handwritten price stickers & manual web searches",
        verdict: "Tangible 12-hour labor savings per house makes trials sticky."
      }
    },
    {
      slug: "veterinary-dental-estimate",
      title: "Interactive Visual Treatment Estimates for Independent Vet Clinics",
      summary: "Replaces cryptic itemized invoices with plain-English care comparisons that improve pet-owner approval rates.",
      market: "B2B2C",
      type: "SaaS",
      opportunity: 8.2,
      pain: 8.5,
      searchVolume: "12.9K/mo",
      searchNum: 12900,
      revenueRange: "$350K–$1.4M ARR",
      heat: 76,
      sparkline: [18, 22, 25, 30, 34, 40, 46, 51, 58, 64, 70, 76],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["High Margin", "Recurring Revenue"],
      founderFit: ["Design-Led", "Domain Operator"],
      createdAt: "2026-11-14",
      popularity: 78,
      baseSaves: 171,
      baseRating: 4.5,
      motif: "bars",
      brief: {
        pitch: "Pet owners often decline recommended dental or diagnostic work simply because printed clinic estimates read like raw billing codes. Visual mobile proposals explain necessity, range, and phased options cleanly.",
        whoFor: "Independent veterinary hospitals competing with private-equity clinic chains.",
        gap: "Veterinary practice software treats treatment plans as ugly thermal receipts.",
        whyNow: "Rising vet costs have pushed pet owners to scrutinize care plans before signing off.",
        addressableMarket: "$290M vet software",
        pricing: "$99–$199/mo per clinic",
        yearOne: "$110K–$230K ARR",
        ceiling: "$9M ARR",
        incumbent: "Legacy PIMS printout templates",
        verdict: "Direct lift in treatment acceptance pays for the tool in one visit."
      }
    },
    {
      slug: "civic-zoning-digest",
      title: "County Zoning & Planning Board Minutes Briefing",
      summary: "Weekly searchable digests of county council agendas, land-use variances, and commercial build permits for developers.",
      market: "B2B",
      type: "Content",
      opportunity: 8.6,
      pain: 8.3,
      searchVolume: "14.2K/mo",
      searchNum: 14200,
      revenueRange: "$350K–$1.5M ARR",
      heat: 81,
      sparkline: [23, 27, 30, 36, 42, 47, 54, 60, 66, 71, 76, 81],
      sparkColor: "orange",
      difficulty: "Low",
      highlights: ["High Margin", "Recurring Revenue", "Low CAC Wedge"],
      founderFit: ["Solo Technical", "Growth Marketer"],
      createdAt: "2026-11-13",
      popularity: 86,
      baseSaves: 233,
      baseRating: 4.7,
      motif: "ledger",
      brief: {
        pitch: "Commercial brokers, civil engineers, and land buyers miss deals buried in 200-page scanned planning commission packets. Structured weekly metro briefings flag rezonings, warehouse applications, and utility expansions before public listings.",
        whoFor: "Commercial real estate brokers, land acquisition teams, and local site contractors.",
        gap: "National data brokers focus on closed transactions rather than early public-hearing signals.",
        whyNow: "Automated OCR and summarization make covering 50 suburban municipalities feasible for a two-person team.",
        addressableMarket: "$330M CRE intelligence",
        pricing: "$149/mo per metro seat",
        yearOne: "$160K–$320K ARR",
        ceiling: "$12M ARR",
        incumbent: "Manual PDF reading & local rumors",
        verdict: "Classic paid-intelligence newsletter that scales metro by metro."
      }
    },
    {
      slug: "indie-game-loc-qa",
      title: "Context-Aware Localization QA Bench for Indie Game Studios",
      summary: "Flags truncated UI strings, broken placeholders, and tone drift across 12 languages directly from game build screenshots.",
      market: "B2B",
      type: "SaaS",
      opportunity: 8.0,
      pain: 8.0,
      searchVolume: "10.8K/mo",
      searchNum: 10800,
      revenueRange: "$250K–$1.1M ARR",
      heat: 73,
      sparkline: [21, 25, 29, 34, 38, 43, 49, 55, 60, 64, 69, 73],
      sparkColor: "blue",
      difficulty: "Moderate",
      highlights: ["High Margin", "Underserved Niche"],
      founderFit: ["Solo Technical", "Design-Led"],
      createdAt: "2026-11-12",
      popularity: 77,
      baseSaves: 168,
      baseRating: 4.6,
      motif: "grid",
      brief: {
        pitch: "Small game studios lose launch-week reviews in German, Japanese, and Portuguese because translated text overflows dialogue boxes or misses gender context. Upload CSV keys plus UI screenshots to catch layout breaks before certification.",
        whoFor: "Indie game teams of 2 to 20 shipping simultaneously on PC and console storefronts.",
        gap: "Enterprise localization portals are built for web apps and ignore fixed-width HUD dialogue constraints.",
        whyNow: "Over half of indie PC revenue now comes from non-English storefronts, making launch-day polish decisive.",
        addressableMarket: "$190M game tooling",
        pricing: "$79/mo or $299 per title",
        yearOne: "$95K–$210K ARR",
        ceiling: "$6M ARR",
        incumbent: "Spreadsheet string tables & manual playtesting",
        verdict: "Passionate developer community with clear showcase demos."
      }
    },
    {
      slug: "backflow-cert-dispatch",
      title: "Annual Backflow Assembly Testing & City Filing Desk",
      summary: "Automates yearly renewal reminders, mobile gauge capture, and water-district form uploads for plumbing testers.",
      market: "B2B",
      type: "SaaS",
      opportunity: 8.9,
      pain: 9.0,
      searchVolume: "18.6K/mo",
      searchNum: 18600,
      revenueRange: "$550K–$2.1M ARR",
      heat: 87,
      sparkline: [25, 30, 34, 40, 47, 52, 58, 64, 71, 77, 82, 87],
      sparkColor: "orange",
      difficulty: "Low",
      highlights: ["Regulatory Tailwind", "Recurring Revenue", "Workflow Lock-in"],
      founderFit: ["Solo Technical", "Ops & Systems"],
      createdAt: "2026-11-11",
      popularity: 88,
      baseSaves: 247,
      baseRating: 4.8,
      motif: "route",
      brief: {
        pitch: "Every commercial building must test backflow preventers annually, yet certified testers spend evenings re-typing serial numbers into clunky city water portals. Mobile field capture generates city-formatted PDFs and queues next year's route automatically.",
        whoFor: "Certified backflow testing contractors and mid-size commercial plumbing shops.",
        gap: "Generic plumbing CRMs don't support serial-number test logs or municipal water-purveyor forms.",
        whyNow: "Water districts are shifting from mailed postcards to strict electronic portal deadlines with shutoff fines.",
        addressableMarket: "$280M US compliance ops",
        pricing: "$139/mo + $1 per filed test",
        yearOne: "$170K–$340K ARR",
        ceiling: "$13M ARR",
        incumbent: "Carbon-copy test pads & desktop file folders",
        verdict: "Boring, mandatory annual compliance — textbook vertical SaaS."
      }
    },
    {
      slug: "solo-landlord-turnover",
      title: "Deposit-Safe Move-In & Move-Out Inspection Ledger",
      summary: "Timestamped room-by-room photo walkthroughs signed by both landlord and tenant to stop security-deposit disputes.",
      market: "B2C",
      type: "Mobile app",
      opportunity: 7.7,
      pain: 8.2,
      searchVolume: "26.1K/mo",
      searchNum: 26100,
      revenueRange: "$300K–$1.2M ARR",
      heat: 75,
      sparkline: [28, 30, 34, 39, 43, 47, 52, 58, 62, 67, 71, 75],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["Low CAC Wedge", "High Margin"],
      founderFit: ["Design-Led", "Growth Marketer"],
      createdAt: "2026-11-10",
      popularity: 79,
      baseSaves: 185,
      baseRating: 4.3,
      motif: "ledger",
      brief: {
        pitch: "Independent landlords and renters routinely clash at lease end over pre-existing scuffs and missing receipts. A shared tamper-evident photo report locks in condition on day one and compares side-by-side at move-out.",
        whoFor: "Small landlords owning 1 to 15 doors and renters protecting large urban deposits.",
        gap: "Enterprise inspection apps price for 200-unit portfolios and feel hostile to individual renters.",
        whyNow: "Stricter state laws now require itemized photo evidence before withholding any deposit dollars.",
        addressableMarket: "$240M residential rentals",
        pricing: "$19 per turnover or $9/mo",
        yearOne: "$90K–$200K ARR",
        ceiling: "$6M ARR",
        incumbent: "Camera roll folders & emailed checklists",
        verdict: "Strong SEO acquisition around lease-end checklists."
      }
    },
    {
      slug: "private-chef-prep-sheet",
      title: "Allergen-Safe Menu & Grocery Scaling Sheet for Personal Chefs",
      summary: "Generates multi-family weekly prep lists, aisle-grouped shopping runs, and macro/allergen reheating cards automatically.",
      market: "B2B",
      type: "SaaS",
      opportunity: 7.5,
      pain: 7.8,
      searchVolume: "9.4K/mo",
      searchNum: 9400,
      revenueRange: "$180K–$750K ARR",
      heat: 68,
      sparkline: [22, 24, 27, 30, 35, 39, 43, 47, 52, 58, 63, 68],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["High Margin", "Underserved Niche"],
      founderFit: ["Design-Led", "Solo Technical"],
      createdAt: "2026-11-09",
      popularity: 69,
      baseSaves: 132,
      baseRating: 4.5,
      motif: "grid",
      brief: {
        pitch: "Independent weekly meal-prep chefs juggle 6 to 12 households with overlapping dietary restrictions, wasting Sunday nights reconciling grocery lists. One workspace combines recipe scaling, allergen flags, and printable container labels.",
        whoFor: "Solo personal chefs, postpartum meal services, and boutique supper clubs.",
        gap: "Restaurant back-of-house systems assume fixed menus and commercial food-distributor EDI.",
        whyNow: "Dual-income families increasingly hire weekly in-home cooks over high-markup delivery apps.",
        addressableMarket: "$110M personal culinary",
        pricing: "$39–$79/mo",
        yearOne: "$75K–$160K ARR",
        ceiling: "$4M ARR",
        incumbent: "Google Docs & manual grocery calculators",
        verdict: "Ideal calm bootstrapped SaaS with low support burden."
      }
    },
    {
      slug: "lab-reagent-swap",
      title: "Verified Unopened Reagent & Consumable Exchange for Biotech Labs",
      summary: "Helps university and seed-stage wet labs trade surplus pipettes, plates, and unopened kits before expiration dates.",
      market: "B2B",
      type: "Marketplace",
      opportunity: 8.4,
      pain: 8.3,
      searchVolume: "11.2K/mo",
      searchNum: 11200,
      revenueRange: "$400K–$1.8M net rev",
      heat: 78,
      sparkline: [19, 23, 28, 32, 37, 43, 48, 55, 61, 67, 73, 78],
      sparkColor: "blue",
      difficulty: "High",
      highlights: ["Underserved Niche", "High Margin"],
      founderFit: ["Domain Operator", "Ops & Systems"],
      createdAt: "2026-11-08",
      popularity: 81,
      baseSaves: 189,
      baseRating: 4.5,
      motif: "blocks",
      brief: {
        pitch: "Early biotech startups routinely pivot assays and discard thousands in unopened cold-stored kits and sterile plastics. A verified lot-number exchange pairs biotech clusters (Boston, Bay Area, Raleigh) for same-day courier transfer.",
        whoFor: "Lab managers at seed-to-Series-B biotechs and university incubator cores.",
        gap: "General used-equipment brokers handle $50K centrifuges, not $400 consumable cases.",
        whyNow: "Tighter biotech funding runways have made lab managers aggressive about trimming consumable burn.",
        addressableMarket: "$450M lab consumables",
        pricing: "14% transaction fee",
        yearOne: "$150K–$320K net rev",
        ceiling: "$16M net rev",
        incumbent: "Building Slack channels & bio-waste bins",
        verdict: "Density inside two biotech incubators validates liquidity quickly."
      }
    },
    {
      slug: "marine-slip-telemetry",
      title: "Shore-Power & Bilge Pump Alert Node for Liveaboard & Marina Boats",
      summary: "Cellular micro-sensor that alerts boat owners the minute dock power trips or bilge pump cycles spike unexpectedly.",
      market: "D2C",
      type: "Hardware",
      opportunity: 8.3,
      pain: 8.9,
      searchVolume: "15.1K/mo",
      searchNum: 15100,
      revenueRange: "$500K–$2.3M rev",
      heat: 84,
      sparkline: [24, 28, 33, 39, 44, 51, 56, 62, 68, 74, 79, 84],
      sparkColor: "orange",
      difficulty: "High",
      highlights: ["Recurring Revenue", "Underserved Niche", "High Margin"],
      founderFit: ["Hardware / IoT", "Domain Operator"],
      createdAt: "2026-11-07",
      popularity: 83,
      baseSaves: 219,
      baseRating: 4.7,
      motif: "gauge",
      brief: {
        pitch: "Most marina sinkings happen silently at the dock when a tripped breaker drains batteries and stops bilge pumps. A weatherproof 20-minute clamp-on node texts owners and dockmasters instantly with battery voltage and pump duty cycles.",
        whoFor: "Mid-size sailboat and cruiser owners (28–55 ft) keeping vessels in unattended slips.",
        gap: "Yacht security suites cost $1,800+ installed and require marine electricians.",
        whyNow: "Marine insurers increasingly grant premium credits for active bilge and shore-power telemetry.",
        addressableMarket: "$360M recreational marine",
        pricing: "$199 hardware + $12/mo SIM",
        yearOne: "$220K–$480K revenue",
        ceiling: "$15M revenue",
        incumbent: "High-end yacht alarm installers",
        verdict: "Hardware + sticky annual SIM recurring revenue with high willingness to pay."
      }
    },
    {
      slug: "youth-league-ref-scheduler",
      title: "SMS Referee Auto-Fill & Instant Payouts for Youth Sports Leagues",
      summary: "Replaces Sunday-night referee spreadsheets with shift claiming by text, rainout broadcasts, and automatic 1099 payouts.",
      market: "B2B2C",
      type: "Platform",
      opportunity: 8.5,
      pain: 8.9,
      searchVolume: "22.9K/mo",
      searchNum: 22900,
      revenueRange: "$500K–$2.2M ARR",
      heat: 85,
      sparkline: [27, 30, 35, 41, 47, 53, 60, 65, 72, 77, 81, 85],
      sparkColor: "orange",
      difficulty: "Moderate",
      highlights: ["Workflow Lock-in", "Recurring Revenue", "Low CAC Wedge"],
      founderFit: ["Ops & Systems", "Solo Technical"],
      createdAt: "2026-11-06",
      popularity: 87,
      baseSaves: 244,
      baseRating: 4.6,
      motif: "route",
      brief: {
        pitch: "Youth soccer, baseball, and lacrosse assignors scramble every Friday night when teenage referees cancel, then spend weeks cutting paper checks. SMS shift swaps and instant post-game payouts keep fields covered.",
        whoFor: "Regional referee assignors, travel tournament directors, and municipal rec leagues.",
        gap: "Legacy assigning portals feel built in 2004 and still leave leagues handling cash envelopes at fields.",
        whyNow: "A nationwide youth-official shortage makes fast, frictionless payouts a major retention lever.",
        addressableMarket: "$410M youth sports ops",
        pricing: "$1.50 per assigned game",
        yearOne: "$160K–$340K ARR",
        ceiling: "$16M ARR",
        incumbent: "Paper checks & legacy desktop assignors",
        verdict: "Tournament directors adopt fast when one rainout weekend proves the value."
      }
    },
    {
      slug: "custom-millwork-bid-calc",
      title: "Sheet-Goods Waste & Bid Estimator for Custom Cabinet Shops",
      summary: "Turns rough kitchen measurements into plywood yield sheets, hardware BOMs, and branded client proposals in ten minutes.",
      market: "B2B",
      type: "SaaS",
      opportunity: 8.4,
      pain: 8.6,
      searchVolume: "16.4K/mo",
      searchNum: 16400,
      revenueRange: "$450K–$1.8M ARR",
      heat: 80,
      sparkline: [21, 25, 29, 35, 41, 46, 52, 57, 63, 69, 75, 80],
      sparkColor: "blue",
      difficulty: "Moderate",
      highlights: ["High Margin", "Workflow Lock-in", "Underserved Niche"],
      founderFit: ["Solo Technical", "Domain Operator"],
      createdAt: "2026-11-05",
      popularity: 82,
      baseSaves: 204,
      baseRating: 4.7,
      motif: "bars",
      brief: {
        pitch: "Small custom cabinetry shops underbid jobs when walnut plywood and soft-close hinge prices shift mid-month. A browser estimator ties current supplier price lists to linear-foot templates and exports crisp client quotes.",
        whoFor: "Owner-operated cabinet, closet, and architectural millwork shops with 2 to 15 makers.",
        gap: "Full CAD/CAM nesting suites cost $8,000 upfront and require a dedicated drafter just to quote a pantry.",
        whyNow: "Custom remodel lead volume demands faster quoting turnaround to win homeowners before competitors reply.",
        addressableMarket: "$310M millwork shops",
        pricing: "$99–$229/mo per shop",
        yearOne: "$140K–$280K ARR",
        ceiling: "$11M ARR",
        incumbent: "Custom Excel spreadsheets & napkin math",
        verdict: "High willingness to pay when one saved misquote covers three years of software."
      }
    },
    {
      slug: "podcast-sponsor-proof",
      title: "Automated Host-Read Ad Verification for Independent Podcast Networks",
      summary: "Monitors RSS feeds after episodes drop, verifies read duration and promo codes, and sends clean airchecks to sponsors.",
      market: "B2B",
      type: "SaaS",
      opportunity: 7.9,
      pain: 8.0,
      searchVolume: "10.5K/mo",
      searchNum: 10500,
      revenueRange: "$250K–$1.0M ARR",
      heat: 72,
      sparkline: [17, 21, 24, 29, 34, 39, 44, 50, 55, 61, 66, 72],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["High Margin", "Recurring Revenue"],
      founderFit: ["Solo Technical", "Growth Marketer"],
      createdAt: "2026-11-04",
      popularity: 75,
      baseSaves: 148,
      baseRating: 4.4,
      motif: "wave",
      brief: {
        pitch: "Boutique podcast agencies manually scrub through 40 episodes a week to clip MP3 airchecks proving sponsors got their mid-roll read. Automatic feed transcription extracts timestamps, talking-point compliance, and shareable proof links.",
        whoFor: "Independent podcast ad reps, boutique networks, and newsletter-podcast bundles.",
        gap: "Enterprise attribution suites focus on pixel tracking while ignoring simple creative-proof workflows.",
        whyNow: "Direct-response brands demand tighter proof-of-performance before renewing quarterly host-read buys.",
        addressableMarket: "$170M audio ad ops",
        pricing: "$129–$399/mo per agency",
        yearOne: "$110K–$220K ARR",
        ceiling: "$6M ARR",
        incumbent: "Junior coordinators clipping audio manually",
        verdict: "Crisp automation product that can be shipped as a lean v1 in three weeks."
      }
    },
    {
      slug: "elder-home-safety-audit",
      title: "Aging-in-Place Home Safety Audit & Contractor Match Service",
      summary: "Licensed OT remote video walkthroughs producing prioritized grab-bar, lighting, and threshold checklists with vetted local installers.",
      market: "B2C",
      type: "Service",
      opportunity: 8.6,
      pain: 8.8,
      searchVolume: "29.2K/mo",
      searchNum: 29200,
      revenueRange: "$600K–$2.5M rev",
      heat: 86,
      sparkline: [26, 30, 36, 41, 47, 54, 59, 66, 72, 77, 82, 86],
      sparkColor: "orange",
      difficulty: "Moderate",
      highlights: ["Underserved Niche", "Low CAC Wedge"],
      founderFit: ["Domain Operator", "Growth Marketer"],
      createdAt: "2026-11-03",
      popularity: 89,
      baseSaves: 252,
      baseRating: 4.8,
      motif: "radar",
      brief: {
        pitch: "Adult children living out of state panic after a parent's first fall and don't know which home modifications actually matter. A $195 guided video audit yields a room-by-room safety plan and fixed-price local installation.",
        whoFor: "Adult children ages 42–62 coordinating safe independent living for aging parents.",
        gap: "General handymen guess placement; stairlift salespeople push $12,000 remodels nobody needs yet.",
        whyNow: "Demographic aging combined with high assisted-living costs is surging demand for safe home adaptation.",
        addressableMarket: "$920M home modification",
        pricing: "$195 audit + 15% install referral",
        yearOne: "$240K–$480K revenue",
        ceiling: "$22M revenue",
        incumbent: "Ad-hoc handymen & discharge pamphlets",
        verdict: "Deep emotional urgency with trustworthy clinical differentiation."
      }
    },
    {
      slug: "saas-renewal-calendar",
      title: "Auto-Cancel & Seat-Reclaim Desk for 20-to-150 Person Agencies",
      summary: "Extracts auto-renewal notice dates from vendor PDFs and flags dormant seats 45 days before annual lock-in.",
      market: "B2B",
      type: "SaaS",
      opportunity: 8.2,
      pain: 8.4,
      searchVolume: "23.5K/mo",
      searchNum: 23500,
      revenueRange: "$450K–$1.9M ARR",
      heat: 79,
      sparkline: [29, 32, 36, 40, 45, 51, 56, 61, 66, 71, 75, 79],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["Recurring Revenue", "High Margin", "Low CAC Wedge"],
      founderFit: ["Solo Technical", "Ops & Systems"],
      createdAt: "2026-11-02",
      popularity: 84,
      baseSaves: 211,
      baseRating: 4.5,
      motif: "ledger",
      brief: {
        pitch: "Mid-size creative and consulting agencies bleed $18K–$50K yearly on forgotten 60-day auto-renewal clauses after client retainers end. Forward contracts to one inbox to trigger Slack renewal reviews and seat cleanup.",
        whoFor: "Finance leads and COOs at 20-to-150 person agencies and studios.",
        gap: "Enterprise SaaS procurement suites start at $25,000/year — more than an agency's wasted spend.",
        whyNow: "Software vendors have tightened auto-renewal windows and moved aggressively to annual billing.",
        addressableMarket: "$460M SMB spend ops",
        pricing: "$99–$249/mo flat",
        yearOne: "$150K–$300K ARR",
        ceiling: "$12M ARR",
        incumbent: "Forgotten calendar invites & spreadsheets",
        verdict: "Pays for itself on the very first caught annual contract."
      }
    },
    {
      slug: "architectural-sample-library",
      title: "Shared Material Sample Exchange for Boutique Interior Studios",
      summary: "Lets local interior designers borrow discontinued tile, stone, and fabric swatches from neighboring studios instead of overnighting new cuts.",
      market: "B2B",
      type: "Marketplace",
      opportunity: 7.6,
      pain: 7.5,
      searchVolume: "8.9K/mo",
      searchNum: 8900,
      revenueRange: "$200K–$850K ARR",
      heat: 67,
      sparkline: [20, 23, 25, 29, 33, 38, 42, 47, 51, 56, 62, 67],
      sparkColor: "blue",
      difficulty: "Moderate",
      highlights: ["Low CAC Wedge", "Underserved Niche"],
      founderFit: ["Design-Led", "Domain Operator"],
      createdAt: "2026-11-01",
      popularity: 71,
      baseSaves: 139,
      baseRating: 4.3,
      motif: "blocks",
      brief: {
        pitch: "Small design studios overflow with boxes of expensive stone and textile samples used once for a pitch deck. A city-based shared library catalogs surplus swatches with same-day messenger checkout.",
        whoFor: "Boutique residential and hospitality interior design practices in major design districts.",
        gap: "Manufacturer sample aggregators ship new waste every time and struggle with bespoke artisan lines.",
        whyNow: "Studio rent pressures and sustainability pledges make shared physical libraries attractive.",
        addressableMarket: "$140M design ops",
        pricing: "$69/mo studio membership",
        yearOne: "$80K–$170K ARR",
        ceiling: "$4.5M ARR",
        incumbent: "Overstuffed studio closets & overnight couriers",
        verdict: "Best launched inside one dense design district like Brooklyn or Austin."
      }
    },
    {
      slug: "school-bus-sub-roster",
      title: "CDL Substitute Driver Dispatch & Route Handoff for Charter Schools",
      summary: "Matches vetted part-time CDL drivers to morning absence gaps with turn-by-turn student stop cards.",
      market: "B2B",
      type: "Platform",
      opportunity: 8.7,
      pain: 9.3,
      searchVolume: "14.9K/mo",
      searchNum: 14900,
      revenueRange: "$650K–$2.6M ARR",
      heat: 88,
      sparkline: [24, 28, 35, 42, 48, 55, 61, 67, 74, 79, 84, 88],
      sparkColor: "orange",
      difficulty: "High",
      highlights: ["Regulatory Tailwind", "Workflow Lock-in", "Underserved Niche"],
      founderFit: ["Ops & Systems", "Domain Operator"],
      createdAt: "2026-10-30",
      popularity: 85,
      baseSaves: 227,
      baseRating: 4.7,
      motif: "route",
      brief: {
        pitch: "At 5:45 AM when a school bus driver calls out sick, transportation directors scramble through phone trees while parents wait at dark corners. Digital route cards plus a vetted sub pool fill gaps in minutes.",
        whoFor: "Transportation coordinators at charter school networks, private academies, and small rural districts.",
        gap: "District routing software maps permanent routes but has no substitute dispatch or mobile turn-by-turn handoff.",
        whyNow: "Persistent CDL driver shortages have turned morning route cancellations into weekly parent crises.",
        addressableMarket: "$510M student transport",
        pricing: "$299/mo per school + sub fee",
        yearOne: "$190K–$390K ARR",
        ceiling: "$19M ARR",
        incumbent: "5 AM phone trees & laminated paper route binders",
        verdict: "Acute daily operational pain with multi-year school budget stickiness."
      }
    },
    {
      slug: "artisan-ferment-kit",
      title: "Regional Heritage Sourdough & Koji Culture Subscription",
      summary: "Ships live regionally sourced starter cultures with printed fermentation field notes and QR troubleshooting timers.",
      market: "D2C",
      type: "Ecommerce",
      opportunity: 7.4,
      pain: 7.1,
      searchVolume: "34.8K/mo",
      searchNum: 34800,
      revenueRange: "$280K–$1.1M rev",
      heat: 73,
      sparkline: [34, 37, 40, 44, 48, 52, 55, 59, 63, 67, 70, 73],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["High Margin", "Recurring Revenue"],
      founderFit: ["Growth Marketer", "Design-Led"],
      createdAt: "2026-10-29",
      popularity: 79,
      baseSaves: 173,
      baseRating: 4.5,
      motif: "wave",
      brief: {
        pitch: "Home bakers and fermenters love experimenting with miso, shio koji, and rye starters but hit dead ends with vague blog ratios. Bi-monthly culture drops pair shelf-stable spores with beautifully printed kitchen cards.",
        whoFor: "Dedicated home cooks, bread bakers, and culinary gift buyers.",
        gap: "Bulk brewing suppliers sell industrial packets without approachable recipes or seasonal curation.",
        whyNow: "Gut-health interest and tactile analog hobbies have made craft fermentation a durable gift category.",
        addressableMarket: "$210M specialty pantry",
        pricing: "$34/bi-monthly box",
        yearOne: "$140K–$300K revenue",
        ceiling: "$6M revenue",
        incumbent: "Generic dried yeast packets",
        verdict: "High gifting retention around Q4 and strong visual storytelling."
      }
    },
    {
      slug: "b2b-rfp-security-vault",
      title: "Plain-English Security Packet Builder for 5-Person Dev Agencies",
      summary: "Generates buyer-ready architecture diagrams, access policies, and questionnaire answers for small B2B vendors closing enterprise pilots.",
      market: "B2B",
      type: "SaaS",
      opportunity: 8.5,
      pain: 8.8,
      searchVolume: "20.4K/mo",
      searchNum: 20400,
      revenueRange: "$450K–$1.8M ARR",
      heat: 83,
      sparkline: [25, 29, 34, 39, 44, 50, 56, 62, 68, 74, 79, 83],
      sparkColor: "orange",
      difficulty: "Low",
      highlights: ["Low CAC Wedge", "High Margin", "Recurring Revenue"],
      founderFit: ["Solo Technical", "Ops & Systems"],
      createdAt: "2026-10-27",
      popularity: 90,
      baseSaves: 274,
      baseRating: 4.8,
      motif: "radar",
      brief: {
        pitch: "Micro-SaaS founders and boutique dev shops stall for six weeks when their first enterprise buyer drops a 180-row security spreadsheet. A lightweight trust packet answers common controls honestly without forcing a $25K audit prematurely.",
        whoFor: "Bootstrapped B2B software founders and 3-to-25 person technical consultancies.",
        gap: "Full compliance automation suites price and scope for Series A companies chasing SOC 2 Type II.",
        whyNow: "Even 200-person buyers now mandate vendor security reviews before signing a $10K contract.",
        addressableMarket: "$380M SMB trust ops",
        pricing: "$69/mo or $390/year",
        yearOne: "$160K–$330K ARR",
        ceiling: "$11M ARR",
        incumbent: "Copy-pasting old spreadsheets in panic",
        verdict: "Founders buy immediately the day a prospect sends a security questionnaire."
      }
    },
    {
      slug: "trail-gear-repair-pass",
      title: "Mail-In Technical Outerwear & Tent Repair Concierge",
      summary: "Flat-rate Gore-Tex patching, zipper replacements, and DWR reproofing with prepaid mailers and 7-day turnaround.",
      market: "D2C",
      type: "Service",
      opportunity: 7.8,
      pain: 7.9,
      searchVolume: "25.3K/mo",
      searchNum: 25300,
      revenueRange: "$350K–$1.4M rev",
      heat: 75,
      sparkline: [22, 26, 31, 35, 40, 44, 49, 55, 60, 65, 70, 75],
      sparkColor: "blue",
      difficulty: "Moderate",
      highlights: ["Low CAC Wedge", "Underserved Niche"],
      founderFit: ["Ops & Systems", "Growth Marketer"],
      createdAt: "2026-10-25",
      popularity: 77,
      baseSaves: 165,
      baseRating: 4.6,
      motif: "route",
      brief: {
        pitch: "Outdoor enthusiasts own $500 shell jackets and tents sidelined by a busted zipper or campfire pinhole, yet brand warranty centers take 8 to 12 weeks. Standardized online menus and prepaid bags make technical repairs effortless.",
        whoFor: "Backpackers, skiers, trail runners, and outfitters extending gear lifespan.",
        gap: "Local dry cleaners refuse waterproof seam-tape jobs; brand warranty queues crawl.",
        whyNow: "Technical jacket prices have jumped 30% while repair-over-replace ethos leads outdoor communities.",
        addressableMarket: "$260M outdoor repair",
        pricing: "$38–$95 per repair",
        yearOne: "$180K–$360K revenue",
        ceiling: "$9M revenue",
        incumbent: "Slow brand warranty centers & duct tape",
        verdict: "Expand into B2B fleet contracts with guide services and university rec rentals."
      }
    },
    {
      slug: "dental-lab-shade-sync",
      title: "Color-Calibrated Crown Shade Photo Sync for Dental Labs",
      summary: "Standardizes chairside tooth-shade photography with a pocket calibration card so prosthetic labs cut remake rates in half.",
      market: "B2B",
      type: "Mobile app",
      opportunity: 8.6,
      pain: 9.0,
      searchVolume: "13.6K/mo",
      searchNum: 13600,
      revenueRange: "$500K–$2.1M ARR",
      heat: 84,
      sparkline: [19, 24, 29, 35, 40, 47, 53, 59, 66, 72, 78, 84],
      sparkColor: "orange",
      difficulty: "Moderate",
      highlights: ["Workflow Lock-in", "High Margin", "Underserved Niche"],
      founderFit: ["Solo Technical", "Hardware / IoT"],
      createdAt: "2026-10-24",
      popularity: 83,
      baseSaves: 209,
      baseRating: 4.7,
      motif: "gauge",
      brief: {
        pitch: "Crown shade mismatches cost dental labs $250+ per remake and force patients back into the chair. A printed neutral-gray reference card plus a guided phone capture corrects operatory lighting and attaches calibrated images directly to lab cases.",
        whoFor: "Independent crown-and-bridge dental labs serving 40 to 250 local dentists.",
        gap: "Dedicated spectrophotometer wands cost $4,000+ per clinic, so most offices snap uncalibrated phone photos.",
        whyNow: "Modern smartphone RAW sensors paired with inexpensive calibration targets achieve lab-grade color consistency.",
        addressableMarket: "$340M dental lab tech",
        pricing: "$199/mo per lab (unlimited dentists)",
        yearOne: "$150K–$320K ARR",
        ceiling: "$13M ARR",
        incumbent: "Uncalibrated texted photos & costly wands",
        verdict: "Sell to labs once, and they distribute the free app to every dentist they serve."
      }
    },
    {
      slug: "solo-tutor-progress-brief",
      title: "Parent Progress Briefs & Session Billing for Independent Tutors",
      summary: "Turns 60-second post-lesson voice notes into polished weekly parent updates and automatic Stripe/ACH session billing.",
      market: "B2B2C",
      type: "SaaS",
      opportunity: 7.9,
      pain: 8.1,
      searchVolume: "19.1K/mo",
      searchNum: 19100,
      revenueRange: "$300K–$1.3M ARR",
      heat: 76,
      sparkline: [23, 27, 30, 35, 40, 45, 50, 56, 61, 66, 71, 76],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["Recurring Revenue", "Low CAC Wedge", "High Margin"],
      founderFit: ["Solo Technical", "Design-Led"],
      createdAt: "2026-10-22",
      popularity: 80,
      baseSaves: 182,
      baseRating: 4.5,
      motif: "wave",
      brief: {
        pitch: "Private math, reading, and test-prep tutors keep families longer when parents see tangible weekly gains, yet writing updates after six back-to-back lessons never happens. Speak a 30-second recap to send a clean report and log the session fee.",
        whoFor: "Solo academic tutors and small test-prep boutiques charging $65–$160/hour.",
        gap: "Large tutoring marketplaces take 25% cuts; generic invoicing tools don't build parent trust.",
        whyNow: "Post-pandemic private academic support remains elevated across math and reading specialists.",
        addressableMarket: "$250M private tutoring",
        pricing: "$29–$69/mo",
        yearOne: "$100K–$210K ARR",
        ceiling: "$7M ARR",
        incumbent: "Texted Venmo reminders & scattered notes",
        verdict: "Delightful, low-churn micro-SaaS with viral parent-visible footer branding."
      }
    },
    {
      slug: "trade-show-lead-cleanup",
      title: "Badge-Scan Enrichment & 24-Hour Follow-Up Desk for Industrial Exhibitors",
      summary: "Cleans messy expo badge CSVs overnight, attaches firmographics and booth notes, and queues tailored rep sequences before Monday.",
      market: "B2B",
      type: "Service",
      opportunity: 8.1,
      pain: 8.3,
      searchVolume: "12.4K/mo",
      searchNum: 12400,
      revenueRange: "$350K–$1.4M rev",
      heat: 74,
      sparkline: [21, 24, 28, 33, 38, 42, 48, 53, 58, 63, 69, 74],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["High Margin", "Low CAC Wedge"],
      founderFit: ["Growth Marketer", "Ops & Systems"],
      createdAt: "2026-10-20",
      popularity: 76,
      baseSaves: 159,
      baseRating: 4.4,
      motif: "bars",
      brief: {
        pitch: "Manufacturing and logistics firms spend $45,000 on a trade-show booth, then let 400 badge scans sit untouched in a messy spreadsheet for two weeks. A fixed-price 24-hour sprint cleans, routes, and drafts personalized follow-ups.",
        whoFor: "Marketing managers and VP Sales at mid-market industrial and packaging exhibitors.",
        gap: "Event lead-retrieval apps export bare names with zero CRM hygiene or rep context.",
        whyNow: "In-person industry expos are back at record budgets while lean marketing teams lack ops bandwidth.",
        addressableMarket: "$290M B2B event ops",
        pricing: "$1,450 per show or $9K/yr pass",
        yearOne: "$160K–$350K revenue",
        ceiling: "$8M revenue",
        incumbent: "Stale CRM imports two weeks late",
        verdict: "Easy productized service to launch first, then convert repeat buyers into software."
      }
    },
    {
      slug: "modular-acoustic-booth-kit",
      title: "Flat-Pack Felt & Birch Phone Booth Kit for Small Studios",
      summary: "Tool-free interlocking acoustic call nook that ships via parcel freight and assembles in 30 minutes for under $1,900.",
      market: "B2B",
      type: "Hardware",
      opportunity: 8.0,
      pain: 8.2,
      searchVolume: "27.6K/mo",
      searchNum: 27600,
      revenueRange: "$600K–$3.0M rev",
      heat: 81,
      sparkline: [25, 29, 34, 38, 43, 49, 55, 61, 66, 71, 76, 81],
      sparkColor: "orange",
      difficulty: "High",
      highlights: ["High Margin", "Low CAC Wedge"],
      founderFit: ["Hardware / IoT", "Design-Led"],
      createdAt: "2026-10-18",
      popularity: 86,
      baseSaves: 221,
      baseRating: 4.6,
      motif: "blocks",
      brief: {
        pitch: "Small offices and coworking lofts desperately need quiet video-call booths, yet commercial pods cost $7,500+ and require freight elevators. Recycled PET felt panels and CNC birch ribs create a warm, flat-pack acoustic nook.",
        whoFor: "10-to-40 person studios, architecture offices, and boutique coworking operators.",
        gap: "Commercial glass pods are priced for venture-backed HQs; foam desk shields look amateurish.",
        whyNow: "Hybrid return-to-office teams spend half their workday on video calls in open floor plans.",
        addressableMarket: "$580M office acoustics",
        pricing: "$1,890 flat-pack kit",
        yearOne: "$320K–$680K revenue",
        ceiling: "$18M revenue",
        incumbent: "$8,000 glass office pods",
        verdict: "Strong visual differentiation and repeatable multi-unit office orders."
      }
    },
    {
      slug: "municipal-rfp-playbook",
      title: "City & School District RFP Tear-Down Library",
      summary: "Annotated winning public-sector proposals, scoring rubrics, and compliance checklists for SMB service contractors.",
      market: "B2B",
      type: "Content",
      opportunity: 8.2,
      pain: 8.1,
      searchVolume: "17.2K/mo",
      searchNum: 17200,
      revenueRange: "$280K–$1.2M ARR",
      heat: 77,
      sparkline: [20, 23, 28, 32, 37, 43, 49, 54, 60, 66, 72, 77],
      sparkColor: "blue",
      difficulty: "Low",
      highlights: ["High Margin", "Recurring Revenue", "Low CAC Wedge"],
      founderFit: ["Domain Operator", "Growth Marketer"],
      createdAt: "2026-10-16",
      popularity: 78,
      baseSaves: 187,
      baseRating: 4.5,
      motif: "ledger",
      brief: {
        pitch: "Small IT, landscaping, and design firms lose public-sector bids on silly formatting technicalities because they have never seen a real winning response. Curated FOIA-obtained winning bids annotated by rubric show exactly what scorers reward.",
        whoFor: "Small B2B service firms chasing $50K–$500K municipal and university contracts.",
        gap: "Bid alert aggregators send thousands of raw links without teaching how to actually score points.",
        whyNow: "Local infrastructure and modernization grants have expanded mid-sized municipal bidding.",
        addressableMarket: "$210M govcon enablement",
        pricing: "$59/mo or $490/yr library",
        yearOne: "$110K–$240K ARR",
        ceiling: "$6M ARR",
        incumbent: "Expensive proposal consultants ($5K/bid)",
        verdict: "High-trust editorial moat built from public records."
      }
    },
    {
      slug: "orchard-frost-sentinel",
      title: "Micro-Climate Frost & Spray Window Log for Boutique Vineyards & Orchards",
      summary: "Combines low-cost LoRa block sensors with state pesticide-application log exports for 10-to-150 acre growers.",
      market: "B2B",
      type: "Platform",
      opportunity: 8.4,
      pain: 8.7,
      searchVolume: "11.9K/mo",
      searchNum: 11900,
      revenueRange: "$400K–$1.7M ARR",
      heat: 79,
      sparkline: [18, 22, 26, 31, 37, 43, 49, 54, 61, 67, 73, 79],
      sparkColor: "orange",
      difficulty: "High",
      highlights: ["Regulatory Tailwind", "Workflow Lock-in", "Underserved Niche"],
      founderFit: ["Hardware / IoT", "Ops & Systems"],
      createdAt: "2026-10-14",
      popularity: 75,
      baseSaves: 164,
      baseRating: 4.6,
      motif: "radar",
      brief: {
        pitch: "A single missed 3 AM spring frost pocket can wipe out 40% of a family orchard's harvest, while county agricultural inspectors demand exact spray-wind logs. Block-level sensors pair frost alarms with one-tap compliance reporting.",
        whoFor: "Estate vineyards, apple/cherry orchards, and berry farms across 15 to 200 acres.",
        gap: "Precision ag platforms are built for 5,000-acre row-crop farms and ignore specialty fruit blocks.",
        whyNow: "Erratic spring freezes and stricter drift documentation rules raise the cost of guesswork.",
        addressableMarket: "$290M specialty agtech",
        pricing: "$149/mo + sensor kit",
        yearOne: "$130K–$290K ARR",
        ceiling: "$11M ARR",
        incumbent: "Manual block thermometers & paper clipboards",
        verdict: "Concentrated wine/orchard regions allow direct valley-by-valley sales."
      }
    }
  ];

  /* ------------------------------------------------------------------------
     Trends & Niches Tab Data (Original Placeholder Content)
     ------------------------------------------------------------------------ */
  /* Expand the hand-written seeds to the full 1,982-entry catalogue with
     deterministic original placeholder entries in the same shape. */
  (() => {
    const TOTAL_IDEAS = 1982;
    const qualifiers = ["Smart", "Lightweight", "Guided", "Automated", "Shared", "Local", "Mobile-first", "Weekly", "Instant", "Trusted", "Simple", "Focused"];
    const workflows = ["Booking Desk", "Reminder Loop", "Quote Board", "Stock Watch", "Review Inbox", "Shift Planner", "Cost Tracker", "Intake Form", "Loyalty Card", "Route Planner", "Warranty Vault", "Class Pass", "Repair Tracker", "Menu Planner", "Permit Helper", "Feedback Board", "Training Log", "Delivery Board", "Member Directory", "Season Planner", "Safety Checklist", "Price Watch", "Group Order", "Care Calendar", "Tool Library", "Event Roster", "Homework Board", "Clinic Queue", "Studio Pass", "Market Stall"];
    const audiences = ["Independent Clinics", "Family Cafes", "Local Tutors", "Pet Groomers", "Small Landlords", "Weekend Markets", "Therapy Practices", "Bike Shops", "Dance Studios", "Home Cleaners", "Youth Clubs", "Bakeries", "Farm Stands", "Repair Shops", "Language Schools", "Care Homes", "Fitness Coaches", "Book Clubs", "Garden Centres", "Music Teachers", "Food Trucks", "Dental Practices", "Craft Sellers", "Community Halls"];
    const domains = ["appointments", "inventory", "invoicing", "staffing", "reviews", "deliveries", "memberships", "maintenance", "bookings", "training", "supplies", "events"];
    const markets = ["B2B", "B2C", "B2B2C", "D2C"];
    const types = ["SaaS", "Platform", "Service", "Mobile app", "Marketplace", "Hardware", "Ecommerce", "Content"];
    const difficulties = ["Low", "Moderate", "High"];
    const highlightPool = ["High Margin", "Low CAC Wedge", "Recurring Revenue", "Regulatory Tailwind", "Underserved Niche", "Workflow Lock-in"];
    const fitPool = ["Design-Led", "Domain Operator", "Growth Marketer", "Hardware / IoT", "Ops & Systems", "Solo Technical"];
    const motifs = ["bars", "blocks", "gauge", "grid", "ledger", "radar", "route", "wave"];
    const seedRand = (n) => {
      let x = (n * 2654435761) % 4294967296;
      return () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; };
    };
    for (let i = RAW_IDEAS.length; i < TOTAL_IDEAS; i += 1) {
      const rand = seedRand(i + 7);
      const qualifier = qualifiers[i % qualifiers.length];
      const workflow = workflows[Math.floor(i / qualifiers.length) % workflows.length];
      const audience = audiences[Math.floor(i / (qualifiers.length * workflows.length)) % audiences.length];
      const domain = domains[i % domains.length];
      const heat = 35 + Math.floor(rand() * 63);
      const sparkline = Array.from({ length: 12 }, (_, k) => Math.max(8, Math.min(98, Math.round(heat - (11 - k) * (1 + rand() * 3) + rand() * 6))));
      const searchNum = 4000 + Math.floor(rand() * 240000);
      const searchVolume = searchNum >= 100000 ? `${Math.round(searchNum / 1000)}K/mo` : `${(searchNum / 1000).toFixed(1)}K/mo`;
      const month = String(1 + (i % 11)).padStart(2, "0");
      const day = String(1 + (i % 27)).padStart(2, "0");
      RAW_IDEAS.push({
        slug: `ledger-idea-${i + 1}`,
        title: `${qualifier} ${workflow} for ${audience}`,
        summary: `A focused ${domain} workflow that helps ${audience.toLowerCase()} replace spreadsheets and message threads with one weekly routine.`,
        market: markets[i % markets.length],
        type: types[Math.floor(rand() * types.length)],
        opportunity: Math.round((5 + rand() * 4.9) * 10) / 10,
        pain: Math.round((5 + rand() * 4.9) * 10) / 10,
        searchVolume,
        searchNum,
        revenueRange: `$${120 + Math.floor(rand() * 480)}K–$${700 + Math.floor(rand() * 1800)}K ARR`,
        heat,
        sparkline,
        sparkColor: rand() > 0.5 ? "orange" : "blue",
        difficulty: difficulties[Math.floor(rand() * difficulties.length)],
        highlights: [highlightPool[i % highlightPool.length], highlightPool[(i + 2) % highlightPool.length]],
        founderFit: [fitPool[i % fitPool.length], fitPool[(i + 3) % fitPool.length]],
        createdAt: `2026-${month}-${day}`,
        popularity: Math.floor(rand() * 100),
        baseSaves: Math.floor(rand() * 320),
        baseRating: Math.round((3.6 + rand() * 1.4) * 10) / 10,
        motif: motifs[i % motifs.length],
        brief: {
          pitch: `${audience} lose hours each week coordinating ${domain} across chats, paper notes, and spreadsheets. This product turns that work into a single guided routine with reminders, records, and a weekly summary.`,
          whoFor: `${audience} with small teams and repeat weekly ${domain} work.`,
          gap: `General-purpose tools are built for larger organisations and leave the weekly ${domain} routine to manual follow-up.`,
          whyNow: `Rising costs and leaner teams make ${audience.toLowerCase()} receptive to tools that save a few hours every week.`,
          addressableMarket: `$${120 + Math.floor(rand() * 900)}M`,
          pricing: `$${9 + Math.floor(rand() * 60)}/mo`,
          yearOne: `$${60 + Math.floor(rand() * 300)}K ARR`,
          ceiling: `$${2 + Math.floor(rand() * 14)}M ARR`,
          incumbent: "Spreadsheets, message threads, and generic suites",
          verdict: "Test with a narrow first audience and a clear weekly time saving."
        }
      });
    }
  })();

  const TRENDS_DATA = [
    {
      id: "t1",
      title: "Cold-chain pharmacy telemetry",
      category: "Healthcare Ops",
      note: "Driven by refrigerated biologic dispensing at independent neighborhood pharmacies.",
      searches: "41.8K/mo",
      growth: "+214%",
      sparkColor: "orange",
      sparkline: [18, 22, 25, 31, 38, 45, 52, 60, 68, 76, 85, 94],
      query: "pharmacy"
    },
    {
      id: "t2",
      title: "Municipal permit expediting software",
      category: "GovTech & Trades",
      note: "Heat-pump and solar installers tracking county review queues across suburbs.",
      searches: "33.4K/mo",
      growth: "+178%",
      sparkColor: "orange",
      sparkline: [20, 24, 28, 34, 41, 47, 54, 62, 69, 75, 81, 88],
      query: "permit"
    },
    {
      id: "t3",
      title: "HOA reserve study calculators",
      category: "Property Compliance",
      note: "State condo inspection mandates pushing volunteer boards toward live planning.",
      searches: "29.7K/mo",
      growth: "+162%",
      sparkColor: "blue",
      sparkline: [19, 23, 27, 33, 39, 46, 53, 58, 65, 72, 79, 84],
      query: "HOA"
    },
    {
      id: "t4",
      title: "Voice-to-chart pediatric intake",
      category: "Allied Health",
      note: "Speech and OT clinics replacing 14-page PDFs with structured parent voice memos.",
      searches: "24.1K/mo",
      growth: "+149%",
      sparkColor: "blue",
      sparkline: [16, 20, 25, 29, 36, 42, 49, 56, 63, 70, 76, 82],
      query: "intake"
    },
    {
      id: "t5",
      title: "Aging-in-place home safety audits",
      category: "Elder Care",
      note: "Remote OT walkthroughs replacing reactive post-fall remodels.",
      searches: "38.2K/mo",
      growth: "+134%",
      sparkColor: "orange",
      sparkline: [24, 28, 33, 37, 44, 50, 56, 61, 68, 74, 80, 86],
      query: "safety"
    },
    {
      id: "t6",
      title: "Backflow test portal automation",
      category: "Field Compliance",
      note: "Water districts moving from postcards to strict digital submission windows.",
      searches: "21.9K/mo",
      growth: "+126%",
      sparkColor: "orange",
      sparkline: [22, 25, 30, 35, 40, 46, 53, 59, 65, 71, 77, 83],
      query: "backflow"
    },
    {
      id: "t7",
      title: "E-ink CO2 desk monitors",
      category: "Calm Hardware",
      note: "Remote workers trading glowing LED air meters for matte e-paper desk tools.",
      searches: "46.5K/mo",
      growth: "+118%",
      sparkColor: "blue",
      sparkline: [28, 31, 36, 42, 47, 51, 57, 63, 68, 73, 78, 82],
      query: "CO2"
    },
    {
      id: "t8",
      title: "Subcontractor lien waiver workflows",
      category: "Construction FinTech",
      note: "Commercial banks tightening draw verification before releasing monthly funds.",
      searches: "27.3K/mo",
      growth: "+109%",
      sparkColor: "orange",
      sparkline: [25, 29, 32, 37, 42, 48, 54, 60, 66, 72, 78, 84],
      query: "lien"
    },
    {
      id: "t9",
      title: "Technical outdoor gear mail-in repair",
      category: "Circular D2C",
      note: "Rising shell jacket prices driving rapid growth in flat-rate seam and zip repair.",
      searches: "31.0K/mo",
      growth: "+96%",
      sparkColor: "blue",
      sparkline: [24, 27, 30, 34, 39, 44, 49, 55, 60, 65, 70, 75],
      query: "repair"
    },
    {
      id: "t10",
      title: "SMB security questionnaire vaults",
      category: "B2B Trust Ops",
      note: "Boutique software vendors adopting lightweight trust packets ahead of full audits.",
      searches: "25.6K/mo",
      growth: "+91%",
      sparkColor: "blue",
      sparkline: [21, 25, 29, 34, 38, 43, 49, 54, 60, 65, 71, 76],
      query: "security"
    }
  ];

  const NICHES_DATA = [
    {
      id: "n1",
      title: "Independent Compounding & Specialty Pharmacies",
      audience: "22,000+ neighborhood pharmacy owners navigating biologic cold-chain audits and PBM margin pressure.",
      motif: "gauge",
      pain: 9.3,
      opportunity: 9.1,
      revenue: 8.6,
      query: "pharmacy"
    },
    {
      id: "n2",
      title: "Regional Commercial General Contractors",
      audience: "Mid-size builders ($5M–$60M revenue) drowning in draw packets, COIs, and subcontractor waivers.",
      motif: "ledger",
      pain: 9.0,
      opportunity: 8.9,
      revenue: 9.2,
      query: "lien"
    },
    {
      id: "n3",
      title: "Pediatric Speech & Occupational Therapy Clinics",
      audience: "Clinician-owned outpatient practices seeking faster parent intake and cleaner documentation.",
      motif: "wave",
      pain: 8.8,
      opportunity: 8.7,
      revenue: 7.9,
      query: "clinic"
    },
    {
      id: "n4",
      title: "Certified Backflow & Plumbing Compliance Shops",
      audience: "Trade specialists submitting thousands of recurring annual municipal water-safety tests.",
      motif: "route",
      pain: 9.1,
      opportunity: 8.8,
      revenue: 8.4,
      query: "backflow"
    },
    {
      id: "n5",
      title: "Small Trucking Fleets (3–40 Power Units)",
      audience: "Dispatchers and owner-operators recovering dock detention and managing tight spot margins.",
      motif: "route",
      pain: 9.2,
      opportunity: 8.5,
      revenue: 8.3,
      query: "fleet"
    },
    {
      id: "n6",
      title: "Volunteer Condo & Townhome HOA Boards",
      audience: "Self-managed associations facing mandatory multi-year reserve funding disclosures.",
      motif: "bars",
      pain: 8.7,
      opportunity: 8.6,
      revenue: 8.0,
      query: "HOA"
    },
    {
      id: "n7",
      title: "Independent Crown-and-Bridge Dental Labs",
      audience: "Regional prosthetic labs trying to cut costly chairside shade remakes across dentist accounts.",
      motif: "gauge",
      pain: 8.9,
      opportunity: 8.6,
      revenue: 8.7,
      query: "dental"
    },
    {
      id: "n8",
      title: "Charter School & Private Academy Transport Ops",
      audience: "Coordinators solving 5:30 AM CDL driver absences and manual route handoffs.",
      motif: "radar",
      pain: 9.4,
      opportunity: 8.8,
      revenue: 8.5,
      query: "bus"
    }
  ];

  const POPULAR_SEARCHES = [
    { label: "Regulatory compliance SaaS", query: "compliance", meta: "6 high-retention B2B ideas" },
    { label: "Field ops & dispatch wedges", query: "route", meta: "Trade, fleet & school ops" },
    { label: "Independent clinics & care", query: "clinic", meta: "High-pain outpatient tools" },
    { label: "Calm & connected hardware", query: "sensor", meta: "Telemetry & desk devices" }
  ];

  /* ------------------------------------------------------------------------
     Filter Facet Configuration
     ------------------------------------------------------------------------ */
  const FILTER_GROUPS = [
    {
      key: "market",
      label: "Market",
      options: ["B2B", "B2C", "B2B2C", "D2C"]
    },
    {
      key: "type",
      label: "Type",
      options: ["SaaS", "Platform", "Service", "Mobile app", "Marketplace", "Hardware", "Ecommerce", "Content"]
    },
    {
      key: "scores",
      label: "Scores",
      options: ["Opportunity 8.5+", "Pain 8.5+", "Heat 80+", "High Search (15K+)"]
    },
    {
      key: "difficulty",
      label: "Build Difficulty",
      options: ["Low", "Moderate", "High"]
    },
    {
      key: "highlights",
      label: "Highlights",
      options: ["Recurring Revenue", "Regulatory Tailwind", "Low CAC Wedge", "Workflow Lock-in", "High Margin", "Underserved Niche"]
    },
    {
      key: "founderFit",
      label: "Founder Fit",
      options: ["Solo Technical", "Domain Operator", "Growth Marketer", "Design-Led", "Ops & Systems", "Hardware / IoT"]
    }
  ];

  /* ------------------------------------------------------------------------
     State & Persistence
     ------------------------------------------------------------------------ */
  function loadPersistedState() {
    const fallback = {
      saved: {},
      votes: {},
      hidden: {},
      ratings: {},
      projects: [
        { id: "proj-field-ops", name: "Field Service Ops", color: "#157a4c", note: "Tracking backflow, permit queues, and trade wedges." }
      ],
      feedbackNotes: []
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        saved: parsed.saved || {},
        votes: parsed.votes || {},
        hidden: parsed.hidden || {},
        ratings: parsed.ratings || {},
        projects: Array.isArray(parsed.projects) && parsed.projects.length ? parsed.projects : fallback.projects,
        feedbackNotes: Array.isArray(parsed.feedbackNotes) ? parsed.feedbackNotes : []
      };
    } catch {
      return fallback;
    }
  }

  function savePersistedState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  const persisted = loadPersistedState();

  const ui = {
    activeTab: "ideas", // "ideas" | "trends" | "niches" | "for-you"
    searchQuery: "",
    sortBy: "newest",
    savedOnly: false,
    voteFilter: "all", // "all" | "interested" | "not_interested" | "building" | "hidden"
    facets: {
      market: new Set(),
      type: new Set(),
      scores: new Set(),
      difficulty: new Set(),
      highlights: new Set(),
      founderFit: new Set()
    },
    expandedSlugs: new Set(),
    page: 1,
    activeNav: "browse",
    reportSlug: null
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const els = {
    appShell: document.getElementById("app-shell"),
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    sidebarToggle: document.getElementById("sidebar-toggle"),
    sidebarCloseMobile: document.getElementById("sidebar-close-mobile"),
    brandLink: document.getElementById("brand-link"),
    savedNavCount: document.getElementById("saved-nav-count"),
    projectList: document.getElementById("project-list"),
    addProjectBtn: document.getElementById("add-project-btn"),
    topbarBreadcrumb: document.getElementById("topbar-breadcrumb"),
    topbarSearchBtn: document.getElementById("topbar-search-btn"),
    updatesBtn: document.getElementById("updates-btn"),
    updatesBadge: document.getElementById("updates-badge"),
    newEntryBtn: document.getElementById("new-entry-btn"),
    claimProBtn: document.getElementById("claim-pro-btn"),
    avatarBtn: document.getElementById("avatar-btn"),
    browseView: document.getElementById("browse-view"),
    reportView: document.getElementById("report-view"),
    browseSubtitle: document.getElementById("browse-subtitle"),
    openSearchBtn: document.getElementById("open-search-btn"),
    openFilterBtn: document.getElementById("open-filter-btn"),
    filterCountBadge: document.getElementById("filter-count-badge"),
    savedOnlyBtn: document.getElementById("saved-only-btn"),
    votesFilterBtn: document.getElementById("votes-filter-btn"),
    votesActiveDot: document.getElementById("votes-active-dot"),
    votesPopover: document.getElementById("votes-popover"),
    activeFiltersBar: document.getElementById("active-filters-bar"),
    activeChips: document.getElementById("active-chips"),
    clearAllInlineBtn: document.getElementById("clear-all-inline-btn"),
    resultCount: document.getElementById("result-count"),
    sortWrap: document.getElementById("sort-wrap"),
    sortSelect: document.getElementById("sort-select"),
    ideaList: document.getElementById("idea-list"),
    pagination: document.getElementById("pagination"),
    prevPageBtn: document.getElementById("prev-page-btn"),
    nextPageBtn: document.getElementById("next-page-btn"),
    pageIndicator: document.getElementById("page-indicator"),
    searchModal: document.getElementById("search-modal"),
    searchModalInput: document.getElementById("search-modal-input"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    searchCloseBtn: document.getElementById("search-close-btn"),
    searchLiveResultsWrap: document.getElementById("search-live-results-wrap"),
    searchLiveCount: document.getElementById("search-live-count"),
    searchApplyBtn: document.getElementById("search-apply-btn"),
    searchResultsList: document.getElementById("search-results-list"),
    popularSearchGrid: document.getElementById("popular-search-grid"),
    filterDialog: document.getElementById("filter-dialog"),
    filterGroupsContainer: document.getElementById("filter-groups-container"),
    filterClearAllBtn: document.getElementById("filter-clear-all-btn"),
    filterCloseBtn: document.getElementById("filter-close-btn"),
    filterDoneBtn: document.getElementById("filter-done-btn"),
    drawerMatchCount: document.getElementById("drawer-match-count"),
    feedbackOpenBtn: document.getElementById("feedback-open-btn"),
    feedbackDialog: document.getElementById("feedback-dialog"),
    feedbackCloseBtn: document.getElementById("feedback-close-btn"),
    feedbackCancelBtn: document.getElementById("feedback-cancel-btn"),
    feedbackForm: document.getElementById("feedback-form"),
    feedbackTextarea: document.getElementById("feedback-textarea"),
    feedbackConfirm: document.getElementById("feedback-confirm"),
    feedbackConfirmCopy: document.getElementById("feedback-confirm-copy"),
    feedbackDoneBtn: document.getElementById("feedback-done-btn"),
    infoDialog: document.getElementById("info-dialog"),
    infoDialogEyebrow: document.getElementById("info-dialog-eyebrow"),
    infoDialogTitle: document.getElementById("info-dialog-title"),
    infoDialogBody: document.getElementById("info-dialog-body"),
    infoCloseBtn: document.getElementById("info-close-btn"),
    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2600);
  }

  function getIdeaRating(idea) {
    const userRating = persisted.ratings[idea.slug];
    if (userRating) {
      return Number(((idea.baseRating * 4 + userRating) / 5).toFixed(2));
    }
    return idea.baseRating;
  }

  function getIdeaSavesCount(idea) {
    return idea.baseSaves + (persisted.saved[idea.slug] ? 1 : 0);
  }

  /* ------------------------------------------------------------------------
     Inline SVG Art Generators (Self-contained, zero external URLs)
     ------------------------------------------------------------------------ */
  function renderSparklineSvg(series, color, width = 92, height = 34) {
    const stroke = color === "orange" ? "#e3651d" : "#2968e2";
    const fill = color === "orange" ? "rgba(227, 101, 29, 0.12)" : "rgba(41, 104, 226, 0.11)";
    const min = Math.min(...series);
    const max = Math.max(...series);
    const range = Math.max(1, max - min);
    const padX = 4;
    const padY = 5;
    const innerW = width - padX * 2;
    const innerH = height - padY * 2;

    const pts = series.map((v, i) => {
      const x = padX + (i / (series.length - 1)) * innerW;
      const y = padY + innerH - ((v - min) / range) * innerH;
      return [Number(x.toFixed(1)), Number(y.toFixed(1))];
    });

    const lineD = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
    const areaD = `${lineD} L${pts[pts.length - 1][0]} ${height - 2} L${pts[0][0]} ${height - 2} Z`;
    const [lastX, lastY] = pts[pts.length - 1];

    return `
      <svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" fill="none" aria-hidden="true">
        <path d="${areaD}" fill="${fill}" />
        <path d="${lineD}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="${lastX}" cy="${lastY}" r="2.6" fill="${stroke}" />
      </svg>
    `;
  }

  function renderConceptArtSvg(motif, colorTone = "orange", large = false) {
    const accent = colorTone === "orange" ? "#e3651d" : "#2968e2";
    const accentSoft = colorTone === "orange" ? "#fde7d6" : "#dde8ff";
    const green = "#157a4c";
    const greenSoft = "#dff2e7";
    const indigo = "#5b4cf0";
    const ink = "#161513";
    const paper = "#ffffff";
    const warm = "#f3efe6";

    let artwork = "";
    switch (motif) {
      case "gauge":
        artwork = `
          <rect x="0" y="0" width="160" height="104" fill="${warm}"/>
          <rect x="14" y="14" width="132" height="76" rx="10" fill="${paper}" stroke="#dfd8ca"/>
          <path d="M44 68 A36 36 0 0 1 116 68" stroke="#e8e2d7" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path d="M44 68 A36 36 0 0 1 106 42" stroke="${accent}" stroke-width="9" stroke-linecap="round" fill="none"/>
          <line x1="80" y1="68" x2="101" y2="48" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="80" cy="68" r="4.5" fill="${ink}"/>
          <rect x="30" y="75" width="38" height="6" rx="3" fill="${greenSoft}"/>
          <rect x="92" y="75" width="38" height="6" rx="3" fill="${accentSoft}"/>
        `;
        break;
      case "ledger":
        artwork = `
          <rect x="0" y="0" width="160" height="104" fill="${warm}"/>
          <rect x="16" y="12" width="128" height="80" rx="9" fill="${paper}" stroke="#dfd8ca"/>
          <rect x="26" y="22" width="44" height="8" rx="4" fill="${ink}"/>
          <rect x="108" y="22" width="26" height="8" rx="4" fill="${greenSoft}"/>
          <line x1="26" y1="38" x2="134" y2="38" stroke="#ebe6dc" stroke-width="1.2"/>
          <rect x="26" y="45" width="70" height="6" rx="3" fill="#dcd6ca"/>
          <rect x="108" y="45" width="26" height="6" rx="3" fill="${accentSoft}"/>
          <rect x="26" y="59" width="58" height="6" rx="3" fill="#dcd6ca"/>
          <rect x="108" y="59" width="26" height="6" rx="3" fill="${green}"/>
          <rect x="26" y="73" width="64" height="6" rx="3" fill="#dcd6ca"/>
          <rect x="108" y="73" width="26" height="6" rx="3" fill="${indigo}"/>
        `;
        break;
      case "wave":
        artwork = `
          <rect x="0" y="0" width="160" height="104" fill="${warm}"/>
          <rect x="14" y="14" width="132" height="76" rx="10" fill="${paper}" stroke="#dfd8ca"/>
          <rect x="30" y="46" width="7" height="16" rx="3.5" fill="${accentSoft}"/>
          <rect x="42" y="34" width="7" height="40" rx="3.5" fill="${accent}"/>
          <rect x="54" y="26" width="7" height="56" rx="3.5" fill="${ink}"/>
          <rect x="66" y="38" width="7" height="32" rx="3.5" fill="${indigo}"/>
          <rect x="78" y="30" width="7" height="48" rx="3.5" fill="${green}"/>
          <rect x="90" y="40" width="7" height="28" rx="3.5" fill="${accent}"/>
          <rect x="102" y="32" width="7" height="44" rx="3.5" fill="${ink}"/>
          <rect x="114" y="44" width="7" height="20" rx="3.5" fill="${accentSoft}"/>
          <rect x="126" y="48" width="7" height="12" rx="3.5" fill="#dfd8ca"/>
        `;
        break;
      case "blocks":
        artwork = `
          <rect x="0" y="0" width="160" height="104" fill="${warm}"/>
          <rect x="18" y="16" width="56" height="34" rx="7" fill="${paper}" stroke="#d9d2c5"/>
          <rect x="26" y="26" width="26" height="5" rx="2.5" fill="${ink}"/>
          <rect x="26" y="36" width="38" height="4" rx="2" fill="#d9d2c5"/>
          <rect x="84" y="16" width="58" height="34" rx="7" fill="${accentSoft}" stroke="#f2cfa9"/>
          <circle cx="113" cy="33" r="9" fill="${accent}"/>
          <rect x="18" y="58" width="66" height="30" rx="7" fill="${greenSoft}" stroke="#b9dfc8"/>
          <rect x="28" y="69" width="44" height="7" rx="3.5" fill="${green}"/>
          <rect x="92" y="58" width="50" height="30" rx="7" fill="${paper}" stroke="#d9d2c5"/>
          <rect x="102" y="69" width="30" height="7" rx="3.5" fill="${indigo}"/>
        `;
        break;
      case "bars":
        artwork = `
          <rect x="0" y="0" width="160" height="104" fill="${warm}"/>
          <rect x="14" y="14" width="132" height="76" rx="10" fill="${paper}" stroke="#dfd8ca"/>
          <rect x="28" y="56" width="14" height="22" rx="4" fill="#e2dcd1"/>
          <rect x="49" y="46" width="14" height="32" rx="4" fill="${accentSoft}"/>
          <rect x="70" y="38" width="14" height="40" rx="4" fill="${indigo}"/>
          <rect x="91" y="28" width="14" height="50" rx="4" fill="${green}"/>
          <rect x="112" y="22" width="14" height="56" rx="4" fill="${accent}"/>
          <line x1="24" y1="78" x2="136" y2="78" stroke="#d5cec1" stroke-width="1.4"/>
        `;
        break;
      case "radar":
        artwork = `
          <rect x="0" y="0" width="160" height="104" fill="${warm}"/>
          <rect x="14" y="14" width="132" height="76" rx="10" fill="${paper}" stroke="#dfd8ca"/>
          <circle cx="62" cy="52" r="28" stroke="#e7e1d5" stroke-width="1.3" fill="none"/>
          <circle cx="62" cy="52" r="18" stroke="#dfd8ca" stroke-width="1.3" fill="none"/>
          <circle cx="62" cy="52" r="8" fill="${accentSoft}" stroke="${accent}" stroke-width="1.5"/>
          <line x1="62" y1="52" x2="82" y2="34" stroke="${green}" stroke-width="2" stroke-linecap="round"/>
          <circle cx="82" cy="34" r="3.5" fill="${green}"/>
          <rect x="102" y="30" width="32" height="7" rx="3.5" fill="${ink}"/>
          <rect x="102" y="44" width="26" height="5" rx="2.5" fill="#d9d2c5"/>
          <rect x="102" y="55" width="30" height="5" rx="2.5" fill="${indigo}"/>
          <rect x="102" y="66" width="22" height="5" rx="2.5" fill="${accent}"/>
        `;
        break;
      case "route":
        artwork = `
          <rect x="0" y="0" width="160" height="104" fill="${warm}"/>
          <rect x="14" y="14" width="132" height="76" rx="10" fill="${paper}" stroke="#dfd8ca"/>
          <path d="M32 72 C52 72, 54 34, 80 34 C104 34, 102 64, 128 40" stroke="${accent}" stroke-width="3" stroke-linecap="round" fill="none" stroke-dasharray="5 4"/>
          <circle cx="32" cy="72" r="6" fill="${ink}"/>
          <circle cx="80" cy="34" r="6" fill="${green}"/>
          <circle cx="128" cy="40" r="6" fill="${indigo}"/>
          <rect x="26" y="24" width="32" height="6" rx="3" fill="#e5dfd3"/>
          <rect x="94" y="72" width="38" height="6" rx="3" fill="${greenSoft}"/>
        `;
        break;
      default:
        artwork = `
          <rect x="0" y="0" width="160" height="104" fill="${warm}"/>
          <rect x="16" y="14" width="128" height="76" rx="10" fill="${paper}" stroke="#dfd8ca"/>
          <rect x="26" y="24" width="48" height="24" rx="6" fill="${accentSoft}"/>
          <rect x="82" y="24" width="52" height="24" rx="6" fill="${warm}"/>
          <rect x="26" y="56" width="32" height="24" rx="6" fill="${greenSoft}"/>
          <rect x="64" y="56" width="70" height="24" rx="6" fill="#eeecfe"/>
          <circle cx="42" cy="68" r="5" fill="${green}"/>
          <rect x="74" y="65" width="48" height="6" rx="3" fill="${indigo}"/>
        `;
    }

    const attrs = large ? 'viewBox="0 0 160 104" preserveAspectRatio="xMidYMid slice"' : 'viewBox="0 0 160 104" width="94" height="62"';
    return `<svg ${attrs} fill="none" aria-hidden="true">${artwork}</svg>`;
  }

  function renderHeatMeter(heat) {
    return `
      <div class="heat-meter" aria-label="Market heat ${heat} out of 100">
        <span class="heat-top">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
            <path d="M8.8 1.5c.3 2.1-1.3 3.2-1.9 4.5-.5 1-.2 2 .5 2.5.4-1 1.4-1.5 2-2.4 1.5 1.1 2.4 2.7 2.4 4.4A4.4 4.4 0 0 1 7.4 15 4.4 4.4 0 0 1 3 10.6c0-2.6 1.7-4.8 3.6-6.7.8-.8 1.6-1.5 2.2-2.4Z"/>
          </svg>
          <span>${heat}</span>
        </span>
        <span class="heat-track" aria-hidden="true">
          <span class="heat-fill" style="width:${heat}%"></span>
        </span>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Filtering, Counting & Sorting
     ------------------------------------------------------------------------ */
  function matchesScoreChip(idea, chip) {
    if (chip === "Opportunity 8.5+") return idea.opportunity >= 8.5;
    if (chip === "Pain 8.5+") return idea.pain >= 8.5;
    if (chip === "Heat 80+") return idea.heat >= 80;
    if (chip === "High Search (15K+)") return idea.searchNum >= 15000;
    return true;
  }

  function matchesBaseFilters(idea, ignoreFacetKey = null) {
    const isHidden = Boolean(persisted.hidden[idea.slug]);
    if (ui.voteFilter === "hidden") {
      if (!isHidden) return false;
    } else {
      if (isHidden) return false;
      if (ui.voteFilter !== "all" && persisted.votes[idea.slug] !== ui.voteFilter) {
        return false;
      }
    }

    if (ui.savedOnly && !persisted.saved[idea.slug]) {
      return false;
    }

    if (ui.activeTab === "for-you") {
      const fitsSoloOrDesign = idea.founderFit.includes("Solo Technical") || idea.founderFit.includes("Design-Led") || idea.opportunity >= 8.6;
      if (!fitsSoloOrDesign) return false;
    }

    if (ui.searchQuery.trim() !== "") {
      const q = ui.searchQuery.trim().toLowerCase();
      const haystack = [
        idea.title,
        idea.summary,
        idea.market,
        idea.type,
        idea.difficulty,
        ...idea.highlights,
        ...idea.founderFit,
        idea.brief.pitch,
        idea.brief.whoFor,
        idea.brief.gap,
        idea.brief.incumbent
      ].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    if (ignoreFacetKey !== "market" && ui.facets.market.size > 0 && !ui.facets.market.has(idea.market)) {
      return false;
    }
    if (ignoreFacetKey !== "type" && ui.facets.type.size > 0 && !ui.facets.type.has(idea.type)) {
      return false;
    }
    if (ignoreFacetKey !== "difficulty" && ui.facets.difficulty.size > 0 && !ui.facets.difficulty.has(idea.difficulty)) {
      return false;
    }
    if (ignoreFacetKey !== "scores" && ui.facets.scores.size > 0) {
      for (const s of ui.facets.scores) {
        if (!matchesScoreChip(idea, s)) return false;
      }
    }
    if (ignoreFacetKey !== "highlights" && ui.facets.highlights.size > 0) {
      const hasMatch = idea.highlights.some((h) => ui.facets.highlights.has(h));
      if (!hasMatch) return false;
    }
    if (ignoreFacetKey !== "founderFit" && ui.facets.founderFit.size > 0) {
      const hasMatch = idea.founderFit.some((f) => ui.facets.founderFit.has(f));
      if (!hasMatch) return false;
    }

    return true;
  }

  function getFilteredIdeas() {
    const list = RAW_IDEAS.filter((idea) => matchesBaseFilters(idea));
    list.sort((a, b) => {
      switch (ui.sortBy) {
        case "popular":
          return b.popularity - a.popularity || b.heat - a.heat;
        case "saved":
          return getIdeaSavesCount(b) - getIdeaSavesCount(a);
        case "opportunity":
          return b.opportunity - a.opportunity || b.heat - a.heat;
        case "pain":
          return b.pain - a.pain || b.opportunity - a.opportunity;
        case "rated":
          return getIdeaRating(b) - getIdeaRating(a) || b.opportunity - a.opportunity;
        case "newest":
        default:
          return b.createdAt.localeCompare(a.createdAt) || b.opportunity - a.opportunity;
      }
    });
    return list;
  }

  function getActiveFacetCount() {
    let total = 0;
    for (const set of Object.values(ui.facets)) {
      total += set.size;
    }
    return total;
  }

  function clearAllFilters() {
    ui.searchQuery = "";
    ui.savedOnly = false;
    ui.voteFilter = "all";
    for (const set of Object.values(ui.facets)) {
      set.clear();
    }
    ui.page = 1;
    els.searchModalInput.value = "";
    renderAll();
  }

  /* ------------------------------------------------------------------------
     Render Sidebar Projects & Counts
     ------------------------------------------------------------------------ */
  function renderSidebarState() {
    const savedCount = Object.values(persisted.saved).filter(Boolean).length;
    els.savedNavCount.textContent = String(savedCount);

    els.projectList.innerHTML = persisted.projects.map((proj) => `
      <li>
        <button type="button" class="project-item-btn" data-project-id="${escapeHtml(proj.id)}">
          <span class="project-swatch" style="background:${escapeHtml(proj.color)}" aria-hidden="true"></span>
          <span class="project-label">${escapeHtml(proj.name)}</span>
        </button>
      </li>
    `).join("");

    document.querySelectorAll(".nav-item[data-nav]").forEach((btn) => {
      const isActive = btn.dataset.nav === ui.activeNav;
      btn.classList.toggle("is-active", isActive);
      if (isActive) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
  }

  function renderVoteCounts() {
    let activeTotal = 0;
    let interested = 0;
    let notInterested = 0;
    let building = 0;
    let hidden = 0;

    for (const idea of RAW_IDEAS) {
      if (persisted.hidden[idea.slug]) {
        hidden += 1;
      } else {
        activeTotal += 1;
        const v = persisted.votes[idea.slug];
        if (v === "interested") interested += 1;
        if (v === "not_interested") notInterested += 1;
        if (v === "building") building += 1;
      }
    }

    const counts = {
      all: activeTotal,
      interested,
      not_interested: notInterested,
      building,
      hidden
    };

    els.votesPopover.querySelectorAll("[data-vote-count]").forEach((node) => {
      node.textContent = String(counts[node.dataset.voteCount] ?? 0);
    });

    els.votesPopover.querySelectorAll(".popover-option").forEach((btn) => {
      const selected = btn.dataset.voteFilter === ui.voteFilter;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-checked", String(selected));
    });

    els.votesActiveDot.hidden = ui.voteFilter === "all";
    els.votesFilterBtn.classList.toggle("is-active", ui.voteFilter !== "all");
  }

  function renderActiveFilterChips() {
    const chips = [];
    if (ui.searchQuery.trim()) {
      chips.push({ label: `Search: "${ui.searchQuery.trim()}"`, type: "search", value: "" });
    }
    if (ui.savedOnly) {
      chips.push({ label: "Saved only", type: "saved", value: "" });
    }
    if (ui.voteFilter !== "all") {
      const names = {
        interested: "Vote: Interested",
        not_interested: "Vote: Not interested",
        building: "Vote: Building",
        hidden: "Showing Hidden"
      };
      chips.push({ label: names[ui.voteFilter], type: "vote", value: "" });
    }
    for (const [groupKey, set] of Object.entries(ui.facets)) {
      for (const val of set) {
        chips.push({ label: val, type: "facet", group: groupKey, value: val });
      }
    }

    const facetCount = getActiveFacetCount();
    els.filterCountBadge.textContent = String(facetCount);
    els.filterCountBadge.hidden = facetCount === 0;
    els.openFilterBtn.classList.toggle("is-active", facetCount > 0);
    els.openSearchBtn.classList.toggle("is-active", ui.searchQuery.trim() !== "");
    els.savedOnlyBtn.setAttribute("aria-pressed", String(ui.savedOnly));

    if (chips.length === 0) {
      els.activeFiltersBar.hidden = true;
      els.activeChips.innerHTML = "";
      return;
    }

    els.activeFiltersBar.hidden = false;
    els.activeChips.innerHTML = chips.map((c) => `
      <span class="active-chip">
        <span>${escapeHtml(c.label)}</span>
        <button type="button" aria-label="Remove ${escapeHtml(c.label)}" data-remove-type="${c.type}" data-remove-group="${c.group || ""}" data-remove-val="${escapeHtml(c.value)}">&times;</button>
      </span>
    `).join("");
  }

  function renderFilterDrawer() {
    const matchingNow = getFilteredIdeas().length;
    els.drawerMatchCount.textContent = `${matchingNow} matching idea${matchingNow === 1 ? "" : "s"}`;

    els.filterGroupsContainer.innerHTML = FILTER_GROUPS.map((group) => {
      const chipsHtml = group.options.map((opt) => {
        const isSelected = ui.facets[group.key].has(opt);
        const count = RAW_IDEAS.filter((idea) => {
          if (!matchesBaseFilters(idea, group.key)) return false;
          if (group.key === "market") return idea.market === opt;
          if (group.key === "type") return idea.type === opt;
          if (group.key === "difficulty") return idea.difficulty === opt;
          if (group.key === "scores") return matchesScoreChip(idea, opt);
          if (group.key === "highlights") return idea.highlights.includes(opt);
          if (group.key === "founderFit") return idea.founderFit.includes(opt);
          return false;
        }).length;

        return `
          <button type="button" class="chip-pill ${isSelected ? "is-selected" : ""}" aria-pressed="${isSelected}" data-facet-group="${group.key}" data-facet-val="${escapeHtml(opt)}">
            <span>${escapeHtml(opt)}</span>
            <span class="chip-count">${count}</span>
          </button>
        `;
      }).join("");

      return `
        <section class="filter-group" aria-label="${escapeHtml(group.label)}">
          <span class="eyebrow">${escapeHtml(group.label)}</span>
          <div class="filter-chips">${chipsHtml}</div>
        </section>
      `;
    }).join("");
  }

  /* ------------------------------------------------------------------------
     Render Browse List (Ideas / Trends / Niches / For You)
     ------------------------------------------------------------------------ */
  function renderIdeaBriefHtml(idea) {
    const isSaved = Boolean(persisted.saved[idea.slug]);
    const vote = persisted.votes[idea.slug] || "";
    const isHidden = Boolean(persisted.hidden[idea.slug]);
    const b = idea.brief;

    return `
      <div class="idea-brief" id="brief-${escapeHtml(idea.slug)}">
        <div class="brief-grid">
          <div class="brief-col">
            <span class="eyebrow">The Pitch</span>
            <p class="brief-pitch">${escapeHtml(b.pitch)}</p>
            <div class="brief-tags">
              ${idea.highlights.map((h) => `<span class="mini-tag">${escapeHtml(h)}</span>`).join("")}
              ${idea.founderFit.map((f) => `<span class="mini-tag">${escapeHtml(f)}</span>`).join("")}
            </div>
          </div>

          <div class="brief-col brief-col--stack">
            <div>
              <span class="eyebrow">Who It's For</span>
              <p class="brief-text">${escapeHtml(b.whoFor)}</p>
            </div>
            <div>
              <span class="eyebrow">The Gap</span>
              <p class="brief-text">${escapeHtml(b.gap)}</p>
            </div>
            <div>
              <span class="eyebrow">Why Now</span>
              <p class="brief-text">${escapeHtml(b.whyNow)}</p>
            </div>
          </div>

          <div class="brief-col">
            <span class="eyebrow">At a Glance</span>
            <dl class="glance-dl">
              <dt>Addressable market</dt><dd>${escapeHtml(b.addressableMarket)}</dd>
              <dt>Pricing</dt><dd>${escapeHtml(b.pricing)}</dd>
              <dt>Year-one estimate</dt><dd>${escapeHtml(b.yearOne)}</dd>
              <dt>Ceiling</dt><dd>${escapeHtml(b.ceiling)}</dd>
              <dt>Incumbent</dt><dd>${escapeHtml(b.incumbent)}</dd>
              <dt>Difficulty</dt><dd>${escapeHtml(idea.difficulty)}</dd>
              <dt>Verdict</dt><dd>${escapeHtml(b.verdict)}</dd>
            </dl>
          </div>
        </div>

        <div class="brief-actions">
          <div class="brief-action-group">
            <button type="button" class="vote-btn" data-action="vote" data-vote="interested" data-slug="${escapeHtml(idea.slug)}" aria-pressed="${vote === "interested"}" aria-label="Mark interested">
              <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true">
                <path d="M5.5 8.5v6.5H3.8a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1h1.7Zm0 0 2.3-4.6a1.1 1.1 0 0 1 2.1.6l-.4 2.7h3.5a1.2 1.2 0 0 1 1.1 1.6l-1 4.1a1.5 1.5 0 0 1-1.4 1.1H5.5" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
              </svg>
              <span>Interested</span>
            </button>

            <button type="button" class="vote-btn vote-btn--down" data-action="vote" data-vote="not_interested" data-slug="${escapeHtml(idea.slug)}" aria-pressed="${vote === "not_interested"}" aria-label="Mark not interested">
              <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true">
                <path d="M12.5 9.5V3h1.7a1 1 0 0 1 1 1v4.5a1 1 0 0 1-1 1h-1.7Zm0 0-2.3 4.6a1.1 1.1 0 0 1-2.1-.6l.4-2.7H5a1.2 1.2 0 0 1-1.1-1.6l1-4.1A1.5 1.5 0 0 1 6.3 4h6.2" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
              </svg>
              <span>Not interested</span>
            </button>

            <button type="button" class="vote-btn vote-btn--save" data-action="save" data-slug="${escapeHtml(idea.slug)}" aria-pressed="${isSaved}">
              <svg viewBox="0 0 18 18" width="14" height="14" fill="${isSaved ? "currentColor" : "none"}" aria-hidden="true">
                <path d="M5 3h8a1 1 0 0 1 1 1v11l-5-3.1L4 15V4a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
              </svg>
              <span>${isSaved ? "Saved" : "Save"}</span>
            </button>

            <button type="button" class="vote-btn" data-action="hide" data-slug="${escapeHtml(idea.slug)}">
              <span>${isHidden ? "Unhide" : "Hide"}</span>
            </button>
          </div>

          <div class="brief-action-group">
            <a class="btn btn--outline" href="#idea/${escapeHtml(idea.slug)}">View full report</a>
            <button type="button" class="btn btn--black" data-action="build" data-slug="${escapeHtml(idea.slug)}">
              ${vote === "building" ? "Building ✓" : "Build this idea"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderIdeasList() {
    els.sortWrap.hidden = false;
    const filtered = getFilteredIdeas();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (ui.page > totalPages) ui.page = totalPages;

    const startIdx = (ui.page - 1) * PAGE_SIZE;
    const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

    if (total === 0) {
      els.resultCount.textContent = "0 ideas";
      els.pagination.hidden = true;
      els.ideaList.innerHTML = `
        <div class="empty-state">
          <h2>No matching ideas in this view</h2>
          <p>Try clearing one of your active filters, switching vote status, or broadening your search term.</p>
          <button type="button" class="btn btn--black" id="empty-reset-btn">Reset filters</button>
        </div>
      `;
      const resetBtn = document.getElementById("empty-reset-btn");
      if (resetBtn) resetBtn.addEventListener("click", clearAllFilters);
      return;
    }

    const from = startIdx + 1;
    const to = Math.min(startIdx + PAGE_SIZE, total);
    els.resultCount.textContent = `${from}–${to} of ${total} idea${total === 1 ? "" : "s"}`;

    els.ideaList.innerHTML = pageItems.map((idea, idx) => {
      const rank = startIdx + idx + 1;
      const expanded = ui.expandedSlugs.has(idea.slug);
      const isSaved = Boolean(persisted.saved[idea.slug]);
      const isBuilding = persisted.votes[idea.slug] === "building";
      const showPainBadge = idea.pain >= 8.9;

      return `
        <article class="idea-entry ${expanded ? "is-expanded" : ""}" data-slug="${escapeHtml(idea.slug)}">
          <div class="idea-row">
            <span class="idea-rank">${rank}</span>
            <span class="idea-thumb">${renderConceptArtSvg(idea.motif, idea.sparkColor, false)}</span>

            <div class="idea-main">
              <button type="button" class="idea-title-btn" data-action="toggle-expand" data-slug="${escapeHtml(idea.slug)}" aria-expanded="${expanded}" aria-controls="brief-${escapeHtml(idea.slug)}">
                <span class="idea-title">${escapeHtml(idea.title)}</span>
                ${isBuilding ? '<span class="state-pill state-pill--building">Building</span>' : ""}
                ${isSaved && !isBuilding ? '<span class="state-pill state-pill--saved">Saved</span>' : ""}
              </button>
              <p class="idea-summary">${escapeHtml(idea.summary)}</p>
              <div class="idea-meta">
                <span class="meta-pill">${escapeHtml(idea.market)} &middot; ${escapeHtml(idea.type)}</span>
                <span class="meta-score">${idea.opportunity.toFixed(1)}/10</span>
                <span class="meta-dot" aria-hidden="true">&middot;</span>
                <span>${escapeHtml(idea.searchVolume)}</span>
                ${showPainBadge ? `<span class="meta-pain-badge">Pain ${Math.round(idea.pain)}</span>` : ""}
                <span class="meta-dot" aria-hidden="true">&middot;</span>
                <span>${escapeHtml(idea.revenueRange)}</span>
              </div>
            </div>

            <div class="idea-spark" aria-hidden="true">
              ${renderSparklineSvg(idea.sparkline, idea.sparkColor, 92, 34)}
            </div>

            ${renderHeatMeter(idea.heat)}

            <button type="button" class="expand-btn" data-action="toggle-expand" data-slug="${escapeHtml(idea.slug)}" aria-expanded="${expanded}" aria-controls="brief-${escapeHtml(idea.slug)}" aria-label="${expanded ? "Collapse" : "Expand"} brief for ${escapeHtml(idea.title)}">
              <svg viewBox="0 0 18 18" width="16" height="16" fill="none" aria-hidden="true">
                <path d="M4.5 6.8L9 11.3l4.5-4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
          ${expanded ? renderIdeaBriefHtml(idea) : ""}
        </article>
      `;
    }).join("");

    els.pagination.hidden = false;
    els.pageIndicator.textContent = `Page ${ui.page} of ${totalPages}`;
    els.prevPageBtn.disabled = ui.page <= 1;
    els.nextPageBtn.disabled = ui.page >= totalPages;
  }

  function renderTrendsTab() {
    els.sortWrap.hidden = true;
    els.pagination.hidden = true;
    els.resultCount.textContent = `1–${TRENDS_DATA.length} of ${TRENDS_DATA.length} emerging trends`;

    els.ideaList.innerHTML = TRENDS_DATA.map((tr, idx) => `
      <div class="trend-row">
        <span class="idea-rank">${idx + 1}</span>
        <div class="idea-spark">${renderSparklineSvg(tr.sparkline, tr.sparkColor, 108, 36)}</div>
        <div class="trend-info">
          <div class="trend-title-line">
            <h2 class="trend-title">${escapeHtml(tr.title)}</h2>
            <span class="meta-pill">${escapeHtml(tr.category)}</span>
          </div>
          <p class="trend-note">${escapeHtml(tr.note)}</p>
        </div>
        <div class="trend-stat">
          <span class="trend-stat-val">${escapeHtml(tr.searches)}</span>
          <span class="trend-stat-label">Searches / mo</span>
        </div>
        <span class="growth-pill" aria-label="12-month growth ${escapeHtml(tr.growth)}">${escapeHtml(tr.growth)}</span>
      </div>
    `).join("");
  }

  function renderNichesTab() {
    els.sortWrap.hidden = true;
    els.pagination.hidden = true;
    els.resultCount.textContent = `1–${NICHES_DATA.length} of ${NICHES_DATA.length} researched niches`;

    els.ideaList.innerHTML = NICHES_DATA.map((niche, idx) => `
      <div class="niche-row">
        <span class="idea-rank">${idx + 1}</span>
        <span class="niche-thumb">${renderConceptArtSvg(niche.motif, idx % 2 === 0 ? "orange" : "blue", false)}</span>
        <div class="trend-info">
          <h2 class="trend-title">${escapeHtml(niche.title)}</h2>
          <p class="trend-note">${escapeHtml(niche.audience)}</p>
        </div>
        <div class="niche-gauges">
          <div class="gauge-box">
            <div class="gauge-head">
              <span class="gauge-label">Pain</span>
              <span class="gauge-val">${niche.pain.toFixed(1)}</span>
            </div>
            <div class="gauge-bar"><div class="gauge-fill gauge-fill--pain" style="width:${niche.pain * 10}%"></div></div>
          </div>
          <div class="gauge-box">
            <div class="gauge-head">
              <span class="gauge-label">Opportunity</span>
              <span class="gauge-val">${niche.opportunity.toFixed(1)}</span>
            </div>
            <div class="gauge-bar"><div class="gauge-fill gauge-fill--opp" style="width:${niche.opportunity * 10}%"></div></div>
          </div>
          <div class="gauge-box">
            <div class="gauge-head">
              <span class="gauge-label">Revenue</span>
              <span class="gauge-val">${niche.revenue.toFixed(1)}</span>
            </div>
            <div class="gauge-bar"><div class="gauge-fill gauge-fill--rev" style="width:${niche.revenue * 10}%"></div></div>
          </div>
        </div>
      </div>
    `).join("");
  }

  /* ------------------------------------------------------------------------
     Render Full Report View (#idea/<slug>)
     ------------------------------------------------------------------------ */
  function renderReportView(slug) {
    const idea = RAW_IDEAS.find((item) => item.slug === slug);
    if (!idea) {
      window.location.hash = "#browse";
      return;
    }

    const b = idea.brief;
    const isSaved = Boolean(persisted.saved[idea.slug]);
    const vote = persisted.votes[idea.slug] || "";
    const isHidden = Boolean(persisted.hidden[idea.slug]);
    const userRating = persisted.ratings[idea.slug] || 0;
    const displayRating = getIdeaRating(idea);

    const engScore = idea.difficulty === "High" ? 86 : idea.difficulty === "Moderate" ? 64 : 38;
    const distScore = idea.market === "D2C" || idea.market === "B2C" ? 78 : 62;
    const domainScore = idea.highlights.includes("Regulatory Tailwind") ? 82 : 56;
    const capitalScore = idea.type === "Hardware" ? 84 : idea.type === "Marketplace" ? 66 : 28;

    const firstDollar = idea.difficulty === "Low" ? "3–5 weeks" : idea.difficulty === "Moderate" ? "6–10 weeks" : "3–5 months";
    const starterPrice = b.pricing.split(" ")[0];

    els.topbarBreadcrumb.innerHTML = `
      <button type="button" class="breadcrumb-link" id="report-back-crumb">Browse</button>
      <span class="breadcrumb-sep" aria-hidden="true">/</span>
      <span class="breadcrumb-current">${escapeHtml(idea.title)}</span>
    `;
    const backCrumb = document.getElementById("report-back-crumb");
    if (backCrumb) {
      backCrumb.addEventListener("click", () => {
        window.location.hash = "#browse";
      });
    }

    els.reportView.innerHTML = `
      <header class="report-header">
        <span class="eyebrow eyebrow--green">${escapeHtml(idea.market)} &middot; ${escapeHtml(idea.type)} &middot; Opportunity ${idea.opportunity.toFixed(1)}/10</span>
        <h1 class="report-title">${escapeHtml(idea.title)}</h1>
        <p class="report-summary">${escapeHtml(idea.summary)}</p>

        <div class="report-meta-row">
          <div class="idea-meta">
            <span class="meta-pill">${escapeHtml(idea.market)} &middot; ${escapeHtml(idea.type)}</span>
            <span class="meta-score">Opportunity ${idea.opportunity.toFixed(1)}</span>
            <span class="meta-dot" aria-hidden="true">&middot;</span>
            <span>Pain ${idea.pain.toFixed(1)}/10</span>
            <span class="meta-dot" aria-hidden="true">&middot;</span>
            <span>${escapeHtml(idea.searchVolume)} searches</span>
            <span class="meta-dot" aria-hidden="true">&middot;</span>
            <span>${escapeHtml(idea.revenueRange)}</span>
          </div>
          ${renderHeatMeter(idea.heat)}
        </div>
      </header>

      <section class="report-hero-grid" aria-label="Concept summary and market metrics">
        <div class="concept-panel">
          <div class="concept-art">
            ${renderConceptArtSvg(idea.motif, idea.sparkColor, true)}
          </div>
          <div class="concept-trend-strip">
            <div>
              <span class="eyebrow">12-Month Search Momentum</span>
              <div class="stat-note">${escapeHtml(idea.searchVolume)} current query interest &middot; Heat index ${idea.heat}/100</div>
            </div>
            <div class="concept-trend-svg">
              ${renderSparklineSvg(idea.sparkline, idea.sparkColor, 170, 44)}
            </div>
          </div>
        </div>

        <div class="stat-cards-grid">
          <div class="stat-card">
            <span class="eyebrow">Addressable Market</span>
            <div class="stat-big">${escapeHtml(b.addressableMarket)}</div>
            <p class="stat-note">Serviceable wedge across ${escapeHtml(idea.market)} buyers adopting ${escapeHtml(idea.type.toLowerCase())} workflows.</p>
          </div>

          <div class="stat-card">
            <span class="eyebrow">What It Demands</span>
            <div class="demand-bars">
              <div class="demand-item">
                <div class="demand-head"><span>Engineering</span><span>${engScore}%</span></div>
                <div class="demand-track"><div class="demand-fill" style="width:${engScore}%"></div></div>
              </div>
              <div class="demand-item">
                <div class="demand-head"><span>Distribution</span><span>${distScore}%</span></div>
                <div class="demand-track"><div class="demand-fill" style="width:${distScore}%"></div></div>
              </div>
              <div class="demand-item">
                <div class="demand-head"><span>Domain Depth</span><span>${domainScore}%</span></div>
                <div class="demand-track"><div class="demand-fill" style="width:${domainScore}%"></div></div>
              </div>
              <div class="demand-item">
                <div class="demand-head"><span>Upfront Capital</span><span>${capitalScore}%</span></div>
                <div class="demand-track"><div class="demand-fill" style="width:${capitalScore}%"></div></div>
              </div>
            </div>
          </div>

          <div class="stat-card">
            <span class="eyebrow">The Reality</span>
            <dl class="reality-list">
              <dt>Build difficulty</dt><dd>${escapeHtml(idea.difficulty)}</dd>
              <dt>First revenue</dt><dd>${firstDollar}</dd>
              <dt>Year-one target</dt><dd>${escapeHtml(b.yearOne)}</dd>
              <dt>Ceiling</dt><dd>${escapeHtml(b.ceiling)}</dd>
            </dl>
          </div>

          <div class="stat-card">
            <span class="eyebrow">Up Against</span>
            <div class="stat-big" style="font-size:1.15rem">${escapeHtml(b.incumbent)}</div>
            <p class="stat-note">Wedge advantage: faster setup, transparent pricing (${escapeHtml(b.pricing)}), and zero enterprise bloat.</p>
          </div>
        </div>
      </section>

      <section class="report-pitch-card" aria-label="Pitch overview">
        <div class="brief-grid">
          <div class="brief-col">
            <span class="eyebrow">The Pitch</span>
            <p class="brief-pitch">${escapeHtml(b.pitch)}</p>
          </div>
          <div class="brief-col brief-col--stack">
            <div>
              <span class="eyebrow">Who It's For</span>
              <p class="brief-text">${escapeHtml(b.whoFor)}</p>
            </div>
            <div>
              <span class="eyebrow">The Gap</span>
              <p class="brief-text">${escapeHtml(b.gap)}</p>
            </div>
          </div>
          <div class="brief-col">
            <span class="eyebrow">At a Glance</span>
            <dl class="glance-dl">
              <dt>Pricing</dt><dd>${escapeHtml(b.pricing)}</dd>
              <dt>Year one</dt><dd>${escapeHtml(b.yearOne)}</dd>
              <dt>Ceiling</dt><dd>${escapeHtml(b.ceiling)}</dd>
              <dt>Ledger rating</dt><dd>${displayRating.toFixed(1)} / 5.0</dd>
            </dl>
          </div>
        </div>
      </section>

      <div class="report-action-bar">
        <div class="brief-action-group">
          <button type="button" class="vote-btn" data-action="vote" data-vote="interested" data-slug="${escapeHtml(idea.slug)}" aria-pressed="${vote === "interested"}">Interested</button>
          <button type="button" class="vote-btn vote-btn--down" data-action="vote" data-vote="not_interested" data-slug="${escapeHtml(idea.slug)}" aria-pressed="${vote === "not_interested"}">Not interested</button>
          <button type="button" class="vote-btn vote-btn--save" data-action="save" data-slug="${escapeHtml(idea.slug)}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
          <button type="button" class="vote-btn" data-action="hide" data-slug="${escapeHtml(idea.slug)}">${isHidden ? "Unhide" : "Hide"}</button>
        </div>
        <div class="brief-action-group">
          <a class="btn btn--outline" href="#browse">Back to Browse</a>
          <button type="button" class="btn btn--black" data-action="build" data-slug="${escapeHtml(idea.slug)}">
            ${vote === "building" ? "Building ✓" : "Build this idea"}
          </button>
        </div>
      </div>

      <div class="report-sections">
        <section class="report-section">
          <span class="eyebrow">Why Now</span>
          <h2>Timing tailwinds behind this wedge</h2>
          <p>${escapeHtml(b.whyNow)}</p>
          <p>Operators in this segment no longer tolerate multi-month onboarding or disconnected paper handoffs. Lightweight browser-first and mobile-capture tools allow a lean team to ship a focused workflow in weeks and earn immediate trust.</p>
        </section>

        <section class="report-section">
          <span class="eyebrow">Market Snapshot</span>
          <h2>Sizing the reachable beachhead</h2>
          <p>Rather than chasing the entire ${escapeHtml(b.addressableMarket)} category on day one, start with a tight regional or vertical cohort of 150 operators experiencing the sharpest weekly friction.</p>
          <div class="snapshot-metrics">
            <div class="snapshot-box">
              <span class="eyebrow">Search Demand</span>
              <span class="snapshot-val">${escapeHtml(idea.searchVolume)}</span>
            </div>
            <div class="snapshot-box">
              <span class="eyebrow">Revenue Band</span>
              <span class="snapshot-val">${escapeHtml(idea.revenueRange)}</span>
            </div>
            <div class="snapshot-box">
              <span class="eyebrow">Year-One Target</span>
              <span class="snapshot-val">${escapeHtml(b.yearOne)}</span>
            </div>
          </div>
        </section>

        <section class="report-section">
          <span class="eyebrow">The Gap and the Wedge</span>
          <h2>Where incumbents leave money on the table</h2>
          <p>${escapeHtml(b.gap)}</p>
          <p>Your entry wedge is deliberately narrow: solve the single recurring bottleneck that costs the buyer hours or compliance risk every week, export clean audit-ready artifacts, and expand horizontally only after retention crosses 90%.</p>
        </section>

        <section class="report-section">
          <span class="eyebrow">Proof and Signals</span>
          <h2>Observed demand cues</h2>
          <ul class="signal-list">
            <li>Consistent 12-month upward search momentum reaching <strong>${escapeHtml(idea.searchVolume)}</strong> with a heat index of <strong>${idea.heat}/100</strong>.</li>
            <li>Pain severity scored at <strong>${idea.pain.toFixed(1)}/10</strong>, driven by direct revenue leakage or regulatory deadlines.</li>
            <li>Key structural strengths: ${idea.highlights.map((h) => `<strong>${escapeHtml(h)}</strong>`).join(", ")}.</li>
            <li>Buyers actively patch around <em>${escapeHtml(b.incumbent)}</em> using brittle spreadsheets and manual text reminders.</li>
          </ul>
        </section>

        <section class="report-section">
          <span class="eyebrow">The Verdict</span>
          <h2>Editorial assessment</h2>
          <p><strong>${escapeHtml(b.verdict)}</strong></p>
          <p>Opportunity stands at ${idea.opportunity.toFixed(1)}/10 against ${escapeHtml(idea.difficulty.toLowerCase())} build complexity. Pre-sell five founding accounts with a clickable prototype before writing secondary integrations.</p>
        </section>

        <section class="report-section">
          <span class="eyebrow">Founder Fit</span>
          <h2>Who has an unfair edge here</h2>
          <p>Best suited for builders combining product craft with direct customer interviews in the field. Primary archetypes:</p>
          <div class="brief-tags">
            ${idea.founderFit.map((f) => `<span class="mini-tag">${escapeHtml(f)}</span>`).join("")}
            ${idea.highlights.map((h) => `<span class="mini-tag">${escapeHtml(h)}</span>`).join("")}
          </div>
        </section>

        <section class="report-section">
          <span class="eyebrow">What You'd Sell</span>
          <h2>Suggested packaging and offer ladder</h2>
          <div class="offer-grid">
            <div class="offer-tier">
              <span class="eyebrow">Starter Pilot</span>
              <div class="offer-price">${escapeHtml(starterPrice)}</div>
              <p class="stat-note">Core workflow for a single site or crew with guided onboarding and CSV export.</p>
            </div>
            <div class="offer-tier">
              <span class="eyebrow">Operating Standard</span>
              <div class="offer-price">${escapeHtml(b.pricing)}</div>
              <p class="stat-note">Multi-location alerts, audit packets, automated reminders, and team roles.</p>
            </div>
            <div class="offer-tier">
              <span class="eyebrow">Concierge Migration</span>
              <div class="offer-price">$750 setup</div>
              <p class="stat-note">White-glove import of historical spreadsheets and custom regional templates.</p>
            </div>
          </div>
        </section>

        <section class="report-section">
          <span class="eyebrow">The Plan</span>
          <h2>90-day validation and launch ledger</h2>
          <div class="table-scroll">
            <table class="plan-table">
              <thead>
                <tr>
                  <th scope="col">Phase</th>
                  <th scope="col">Milestone</th>
                  <th scope="col">Target Metric</th>
                  <th scope="col">Window</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>01 · Discovery</strong></td>
                  <td>Interview operators dealing with ${escapeHtml(b.incumbent.toLowerCase())}</td>
                  <td>15 interviews, 5 LOIs</td>
                  <td>Weeks 1–2</td>
                </tr>
                <tr>
                  <td><strong>02 · Concierge v1</strong></td>
                  <td>Deliver core workflow manually + minimal web interface</td>
                  <td>3 paying design partners</td>
                  <td>Weeks 3–5</td>
                </tr>
                <tr>
                  <td><strong>03 · Self-Serve</strong></td>
                  <td>Automate recurring reports, alerts, and billing</td>
                  <td>12 active accounts</td>
                  <td>Weeks 6–9</td>
                </tr>
                <tr>
                  <td><strong>04 · Repeatability</strong></td>
                  <td>Publish vertical benchmark guide &amp; partner referrals</td>
                  <td>$5K+ MRR run-rate</td>
                  <td>Weeks 10–12</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="report-section" aria-label="Rate this research brief">
          <div class="rating-block">
            <div>
              <span class="eyebrow">Rate This Concept</span>
              <h2 style="margin-bottom:4px">How strong is this opportunity?</h2>
              <p class="stat-note" id="rating-status-text">
                ${userRating ? `You rated this ${userRating}/5 · Ledger average ${displayRating.toFixed(1)}/5` : `Current ledger average: ${displayRating.toFixed(1)}/5. Your vote updates the Best rated sort.`}
              </p>
            </div>
            <div class="rating-stars" role="group" aria-label="Star rating">
              ${[1, 2, 3, 4, 5].map((n) => `
                <button type="button" class="star-btn ${n <= userRating ? "is-filled" : ""}" data-action="rate" data-slug="${escapeHtml(idea.slug)}" data-rating="${n}" aria-label="Rate ${n} out of 5" aria-pressed="${n === userRating}">
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="${n <= userRating ? "currentColor" : "none"}" aria-hidden="true">
                    <path d="M10 2.5l2.3 4.7 5.2.8-3.8 3.6.9 5.2L10 14.3l-4.6 2.5.9-5.2L2.5 8l5.2-.8L10 2.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
                  </svg>
                </button>
              `).join("")}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Master Render & Routing
     ------------------------------------------------------------------------ */
  function renderBrowseView() {
    els.topbarBreadcrumb.innerHTML = `<span class="breadcrumb-current">Browse</span>`;

    document.querySelectorAll(".pill-tab[data-tab]").forEach((btn) => {
      const active = btn.dataset.tab === ui.activeTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const subtitles = {
      ideas: "Researched startup concepts scored by market pull, urgency, and buildable wedge.",
      trends: "Fast-rising search queries and operational shifts worth building ahead of.",
      niches: "Underserved buyer cohorts scored on pain severity, opportunity, and revenue depth.",
      "for-you": "Ranked for solo technical and design-led founders based on your ledger profile."
    };
    els.browseSubtitle.textContent = subtitles[ui.activeTab] || subtitles.ideas;

    renderVoteCounts();
    renderActiveFilterChips();
    renderFilterDrawer();

    if (ui.activeTab === "trends") {
      renderTrendsTab();
    } else if (ui.activeTab === "niches") {
      renderNichesTab();
    } else {
      renderIdeasList();
    }
  }

  function renderAll() {
    renderSidebarState();
    if (ui.reportSlug) {
      els.browseView.hidden = true;
      els.reportView.hidden = false;
      renderReportView(ui.reportSlug);
    } else {
      els.reportView.hidden = true;
      els.browseView.hidden = false;
      renderBrowseView();
    }
  }

  function syncRouteFromHash() {
    const hash = window.location.hash || "#browse";
    const match = hash.match(/^#idea\/([a-z0-9-]+)$/i);
    if (match) {
      const slug = match[1];
      if (RAW_IDEAS.some((i) => i.slug === slug)) {
        ui.reportSlug = slug;
        renderAll();
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
    }
    ui.reportSlug = null;
    renderAll();
  }

  /* ------------------------------------------------------------------------
     Search Modal Rendering & Logic
     ------------------------------------------------------------------------ */
  function renderPopularSearches() {
    els.popularSearchGrid.innerHTML = POPULAR_SEARCHES.map((item) => `
      <button type="button" class="popular-card" data-popular-query="${escapeHtml(item.query)}">
        <span class="popular-card-title">${escapeHtml(item.label)}</span>
        <span class="popular-card-meta">${escapeHtml(item.meta)}</span>
      </button>
    `).join("");
  }

  function updateSearchModalPreview() {
    const q = els.searchModalInput.value.trim();
    els.searchClearBtn.hidden = q === "";
    ui.searchQuery = q;
    ui.page = 1;
    if (!ui.reportSlug) {
      renderBrowseView();
    }

    if (!q) {
      els.searchLiveResultsWrap.hidden = true;
      return;
    }

    const matches = getFilteredIdeas().slice(0, 5);
    els.searchLiveResultsWrap.hidden = false;
    els.searchLiveCount.textContent = `${getFilteredIdeas().length} matching idea${getFilteredIdeas().length === 1 ? "" : "s"}`;

    if (matches.length === 0) {
      els.searchResultsList.innerHTML = `
        <li style="padding:12px 14px;color:var(--ink-muted);font-size:0.86rem;">No ideas match "${escapeHtml(q)}". Try another keyword.</li>
      `;
      return;
    }

    els.searchResultsList.innerHTML = matches.map((idea) => `
      <li>
        <button type="button" class="search-result-btn" data-jump-slug="${escapeHtml(idea.slug)}">
          <div>
            <div class="search-result-title">${escapeHtml(idea.title)}</div>
            <div class="search-result-sub">${escapeHtml(idea.market)} &middot; ${escapeHtml(idea.type)} &middot; ${idea.opportunity.toFixed(1)}/10</div>
          </div>
          <span class="meta-pill">${escapeHtml(idea.searchVolume)}</span>
        </button>
      </li>
    `).join("");
  }

  function openSearchModal() {
    if (ui.reportSlug) {
      window.location.hash = "#browse";
    }
    els.searchModalInput.value = ui.searchQuery;
    renderPopularSearches();
    els.searchModal.showModal();
    els.searchModalInput.focus();
    updateSearchModalPreview();
  }

  /* ------------------------------------------------------------------------
     Contextual Info / Project / Build Dialogs
     ------------------------------------------------------------------------ */
  function openInfoDialog(eyebrow, title, bodyHtml) {
    els.infoDialogEyebrow.textContent = eyebrow;
    els.infoDialogTitle.textContent = title;
    els.infoDialogBody.innerHTML = bodyHtml;
    els.infoDialog.showModal();
  }

  function openNewProjectDialog() {
    openInfoDialog(
      "Projects",
      "Create a workspace project",
      `
        <p class="modal-copy">Group ideas you are researching into a named project folder in your sidebar.</p>
        <form id="new-project-form">
          <label class="field-label" for="project-name-input">Project name</label>
          <input type="text" id="project-name-input" class="field-input" placeholder="e.g., Cold-Chain Pilots" required maxlength="36" autofocus>
          <div class="modal-actions">
            <button type="button" class="btn btn--outline" id="proj-cancel-btn">Cancel</button>
            <button type="submit" class="btn btn--indigo">Add project</button>
          </div>
        </form>
      `
    );

    const form = document.getElementById("new-project-form");
    const cancel = document.getElementById("proj-cancel-btn");
    if (cancel) cancel.addEventListener("click", () => els.infoDialog.close());
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("project-name-input");
        const name = input ? input.value.trim() : "";
        if (!name) return;
        const palette = ["#5b4cf0", "#e3651d", "#157a4c", "#2968e2", "#161513"];
        const color = palette[persisted.projects.length % palette.length];
        persisted.projects.push({
          id: `proj-${Date.now()}`,
          name,
          color,
          note: "Custom research project saved in local browser storage."
        });
        savePersistedState();
        renderSidebarState();
        els.infoDialog.close();
        showToast(`Added project "${name}"`);
      });
    }
  }

  function openBuildDialog(idea) {
    openInfoDialog(
      "Build Workspace",
      `Build: ${idea.title}`,
      `
        <p class="modal-copy">Marked as <strong>Building</strong> in your local ledger. Use this starter checklist to validate the wedge before writing production code.</p>
        <ul class="info-list">
          <li><strong>1. Customer discovery list</strong>Identify 15 buyers matching: ${escapeHtml(idea.brief.whoFor)}</li>
          <li><strong>2. Anchor offer</strong>Test willingness to pay around ${escapeHtml(idea.brief.pricing)} against ${escapeHtml(idea.brief.incumbent)}.</li>
          <li><strong>3. First proof artifact</strong>Ship one automated output that solves: ${escapeHtml(idea.brief.gap)}</li>
        </ul>
        <div class="modal-actions">
          <a class="btn btn--outline" href="#idea/${escapeHtml(idea.slug)}" id="build-open-report">Open full report</a>
          <button type="button" class="btn btn--black" id="build-done-btn">Done</button>
        </div>
      `
    );
    const done = document.getElementById("build-done-btn");
    const reportLink = document.getElementById("build-open-report");
    if (done) done.addEventListener("click", () => els.infoDialog.close());
    if (reportLink) reportLink.addEventListener("click", () => els.infoDialog.close());
  }

  const INFO_CONTENT = {
    home: {
      eyebrow: "Workspace",
      title: "Morning Ledger Dispatch",
      body: `<p class="modal-copy">36 researched startup concepts are live in Browse, spanning B2B, B2C, B2B2C, and D2C models.</p>
        <ul class="info-list">
          <li><strong>Top Opportunity Today</strong>Cold-Chain Sensor Audit Trail for Independent Pharmacies (9.2/10)</li>
          <li><strong>Fastest Rising Search Signal</strong>Cold-chain pharmacy telemetry (+214% 12-month growth)</li>
        </ul>`
    },
    agents: {
      eyebrow: "Research Agents",
      title: "Automated Signal Scouts",
      body: `<p class="modal-copy">Configure lightweight weekly scouts to monitor county permit portals, niche forums, and seasonal search curves.</p>
        <ul class="info-list">
          <li><strong>Compliance Scout</strong>Tracks new municipal and state filing deadlines for trade operators.</li>
          <li><strong>Incumbent Friction Monitor</strong>Collects recurring billing and onboarding complaints in vertical tools.</li>
        </ul>`
    },
    "about-me": {
      eyebrow: "Founder Profile",
      title: "Your Founder-Fit Rubric",
      body: `<p class="modal-copy">Your profile prioritizes <strong>Solo Technical</strong> and <strong>Design-Led</strong> wedges with high margin and low upfront capital. Switch to the <strong>For You</strong> tab in Browse to see ideas ranked for your profile.</p>`
    },
    "connect-ai": {
      eyebrow: "Integrations",
      title: "Connect Your Local AI Workflow",
      body: `<p class="modal-copy">Export any Idea Ledger report brief into your local research notebook or coding assistant using structured markdown briefs.</p>
        <ul class="info-list">
          <li><strong>Offline-first</strong>All saved ideas, votes, ratings, and project lists stay inside your browser's localStorage.</li>
        </ul>`
    },
    "tool-deals": {
      eyebrow: "Perks",
      title: "Builder Tool Credits",
      body: `<p class="modal-copy">Curated placeholder perk directory for solo founders validating early prototypes.</p>
        <ul class="info-list">
          <li><strong>Cloud &amp; Static Hosting</strong>Starter credits for static storefronts and worker deployments.</li>
          <li><strong>Transactional Email</strong>50,000 monthly verification emails for compliance alert workflows.</li>
        </ul>`
    },
    about: {
      eyebrow: "About Idea Ledger",
      title: "Independent Startup Research",
      body: `<p class="modal-copy">Idea Ledger is an original self-contained directory theme showcasing structured startup theses, trend momentum sparklines, facet filters, and deep-dive reports—built with plain HTML, CSS, and vanilla JavaScript.</p>`
    },
    help: {
      eyebrow: "Shortcuts & Help",
      title: "Keyboard & Workspace Guide",
      body: `<ul class="info-list">
          <li><strong>Press /</strong>Open the centered search modal from anywhere in Browse.</li>
          <li><strong>Press Esc</strong>Close any open dialog, filter drawer, or popover menu.</li>
          <li><strong>Hidden ideas</strong>Hiding an idea removes it from Browse; view or unhide it anytime under the Votes filter menu.</li>
        </ul>`
    },
    pro: {
      eyebrow: "Membership",
      title: "Idea Ledger Pro",
      body: `<p class="modal-copy">Unlock full raw search exports, custom county-level alert rules, and unlimited project folders (placeholder preview—no checkout connected).</p>
        <ul class="info-list">
          <li><strong>Weekly Deep Briefs</strong>Four newly scored vertical concepts delivered every Monday morning.</li>
          <li><strong>Founder Match Alerts</strong>Automatic flags when high-pain ideas match your saved skills.</li>
        </ul>`
    },
    updates: {
      eyebrow: "Changelog",
      title: "Recent Ledger Updates",
      body: `<ul class="info-list">
          <li><strong>36 Ideas Indexed</strong>Added fresh hardware, compliance SaaS, and marketplace briefs.</li>
          <li><strong>Niches Gauge View</strong>Compare Pain, Opportunity, and Revenue depth side by side.</li>
          <li><strong>Report Ratings</strong>Star ratings inside full reports now feed the Best rated sort.</li>
        </ul>`
    },
    avatar: {
      eyebrow: "Account",
      title: "Maya Lin (ML)",
      body: `<p class="modal-copy">Indie founder workspace &middot; Focus: Solo Technical &amp; Ops SaaS.</p>
        <ul class="info-list">
          <li><strong>Local Storage</strong>Your bookmarks, votes, ratings, and projects persist automatically in this browser.</li>
        </ul>`
    }
  };

  /* ------------------------------------------------------------------------
     Sidebar Mobile & Desktop Toggle
     ------------------------------------------------------------------------ */
  function isMobileViewport() {
    return window.matchMedia("(max-width: 960px)").matches;
  }

  function closeMobileSidebar() {
    els.appShell.classList.remove("is-mobile-nav-open");
    els.sidebarBackdrop.hidden = true;
    els.sidebarToggle.setAttribute("aria-expanded", "false");
  }

  function toggleSidebar() {
    if (isMobileViewport()) {
      const opening = !els.appShell.classList.contains("is-mobile-nav-open");
      els.appShell.classList.toggle("is-mobile-nav-open", opening);
      els.sidebarBackdrop.hidden = !opening;
      els.sidebarToggle.setAttribute("aria-expanded", String(opening));
    } else {
      const collapsed = els.appShell.classList.toggle("is-sidebar-collapsed");
      els.sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
    }
  }

  /* ------------------------------------------------------------------------
     Interactive Actions (Expand, Save, Vote, Hide, Build, Rate)
     ------------------------------------------------------------------------ */
  function handleIdeaAction(action, slug, targetBtn) {
    const idea = RAW_IDEAS.find((i) => i.slug === slug);
    if (!idea) return;

    if (action === "toggle-expand") {
      if (ui.expandedSlugs.has(slug)) {
        ui.expandedSlugs.delete(slug);
      } else {
        ui.expandedSlugs.add(slug);
      }
      renderBrowseView();
      return;
    }

    if (action === "save") {
      persisted.saved[slug] = !persisted.saved[slug];
      if (!persisted.saved[slug]) delete persisted.saved[slug];
      savePersistedState();
      showToast(persisted.saved[slug] ? "Saved to My Stuff" : "Removed from Saved");
      renderAll();
      return;
    }

    if (action === "vote") {
      const nextVote = targetBtn.dataset.vote;
      if (persisted.votes[slug] === nextVote) {
        delete persisted.votes[slug];
        showToast("Cleared vote");
      } else {
        persisted.votes[slug] = nextVote;
        showToast(nextVote === "interested" ? "Marked Interested" : "Marked Not interested");
      }
      savePersistedState();
      renderAll();
      return;
    }

    if (action === "hide") {
      if (persisted.hidden[slug]) {
        delete persisted.hidden[slug];
        showToast("Restored to Browse");
      } else {
        persisted.hidden[slug] = true;
        ui.expandedSlugs.delete(slug);
        showToast("Hidden from list — view under Votes → Hidden");
      }
      savePersistedState();
      if (ui.reportSlug === slug && persisted.hidden[slug]) {
        window.location.hash = "#browse";
      } else {
        renderAll();
      }
      return;
    }

    if (action === "build") {
      persisted.votes[slug] = "building";
      delete persisted.hidden[slug];
      savePersistedState();
      renderAll();
      openBuildDialog(idea);
      return;
    }

    if (action === "rate") {
      const stars = Number(targetBtn.dataset.rating);
      if (stars >= 1 && stars <= 5) {
        persisted.ratings[slug] = stars;
        savePersistedState();
        showToast(`Rated ${stars} out of 5`);
        renderAll();
      }
    }
  }

  /* ------------------------------------------------------------------------
     Fallback for <dialog closedby="any"> when unsupported
     ------------------------------------------------------------------------ */
  function installClosedByFallback() {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    els.sidebarToggle.addEventListener("click", toggleSidebar);
    els.sidebarCloseMobile.addEventListener("click", closeMobileSidebar);
    els.sidebarBackdrop.addEventListener("click", closeMobileSidebar);

    els.brandLink.addEventListener("click", () => {
      ui.activeNav = "browse";
      ui.activeTab = "ideas";
      closeMobileSidebar();
    });

    // Sidebar primary nav
    document.querySelectorAll(".nav-item[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.nav;
        closeMobileSidebar();
        if (key === "browse") {
          ui.activeNav = "browse";
          ui.savedOnly = false;
          if (ui.reportSlug) {
            window.location.hash = "#browse";
          } else {
            renderAll();
          }
          return;
        }
        if (key === "my-stuff") {
          ui.activeNav = "my-stuff";
          ui.activeTab = "ideas";
          ui.savedOnly = true;
          ui.page = 1;
          if (ui.reportSlug) {
            window.location.hash = "#browse";
          } else {
            renderAll();
          }
          showToast("Showing your saved ideas");
          return;
        }
        const info = INFO_CONTENT[key];
        if (info) openInfoDialog(info.eyebrow, info.title, info.body);
      });
    });

    // Sidebar projects
    els.addProjectBtn.addEventListener("click", openNewProjectDialog);
    els.projectList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project-id]");
      if (!btn) return;
      const proj = persisted.projects.find((p) => p.id === btn.dataset.projectId);
      if (!proj) return;
      closeMobileSidebar();
      openInfoDialog(
        "Project Folder",
        proj.name,
        `<p class="modal-copy">${escapeHtml(proj.note)}</p>
         <div class="modal-actions">
           <button type="button" class="btn btn--black" id="proj-browse-btn">Browse matching ideas</button>
         </div>`
      );
      const go = document.getElementById("proj-browse-btn");
      if (go) {
        go.addEventListener("click", () => {
          els.infoDialog.close();
          ui.activeTab = "ideas";
          if (ui.reportSlug) window.location.hash = "#browse";
          else renderAll();
        });
      }
    });

    // Sidebar footer links
    document.querySelectorAll(".footer-link[data-info]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeMobileSidebar();
        const info = INFO_CONTENT[btn.dataset.info];
        if (info) openInfoDialog(info.eyebrow, info.title, info.body);
      });
    });

    // Topbar controls
    els.topbarSearchBtn.addEventListener("click", openSearchModal);
    els.openSearchBtn.addEventListener("click", openSearchModal);

    els.updatesBtn.addEventListener("click", () => {
      els.updatesBadge.hidden = true;
      const info = INFO_CONTENT.updates;
      openInfoDialog(info.eyebrow, info.title, info.body);
    });

    els.newEntryBtn.addEventListener("click", openNewProjectDialog);
    els.claimProBtn.addEventListener("click", () => {
      const info = INFO_CONTENT.pro;
      openInfoDialog(info.eyebrow, info.title, info.body);
    });
    els.avatarBtn.addEventListener("click", () => {
      const info = INFO_CONTENT.avatar;
      openInfoDialog(info.eyebrow, info.title, info.body);
    });

    // Tabs
    document.querySelectorAll(".pill-tab[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.activeTab = btn.dataset.tab;
        ui.page = 1;
        renderBrowseView();
      });
    });

    // Saved only toggle
    els.savedOnlyBtn.addEventListener("click", () => {
      ui.savedOnly = !ui.savedOnly;
      ui.activeNav = ui.savedOnly ? "my-stuff" : "browse";
      ui.page = 1;
      if (ui.activeTab === "trends" || ui.activeTab === "niches") {
        ui.activeTab = "ideas";
      }
      renderAll();
    });

    // Votes popover
    function closeVotesPopover() {
      els.votesPopover.hidden = true;
      els.votesFilterBtn.setAttribute("aria-expanded", "false");
    }

    els.votesFilterBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const opening = els.votesPopover.hidden;
      els.votesPopover.hidden = !opening;
      els.votesFilterBtn.setAttribute("aria-expanded", String(opening));
    });

    els.votesPopover.addEventListener("click", (e) => {
      const opt = e.target.closest(".popover-option[data-vote-filter]");
      if (!opt) return;
      ui.voteFilter = opt.dataset.voteFilter;
      ui.page = 1;
      if (ui.activeTab === "trends" || ui.activeTab === "niches") {
        ui.activeTab = "ideas";
      }
      closeVotesPopover();
      renderBrowseView();
    });

    document.addEventListener("click", (e) => {
      if (!els.votesPopover.hidden && !e.target.closest(".votes-menu-wrap")) {
        closeVotesPopover();
      }
    });

    // Active chips removal
    els.activeChips.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-remove-type]");
      if (!btn) return;
      const type = btn.dataset.removeType;
      if (type === "search") {
        ui.searchQuery = "";
        els.searchModalInput.value = "";
      } else if (type === "saved") {
        ui.savedOnly = false;
        ui.activeNav = "browse";
      } else if (type === "vote") {
        ui.voteFilter = "all";
      } else if (type === "facet") {
        ui.facets[btn.dataset.removeGroup]?.delete(btn.dataset.removeVal);
      }
      ui.page = 1;
      renderAll();
    });

    els.clearAllInlineBtn.addEventListener("click", clearAllFilters);

    // Sort
    els.sortSelect.addEventListener("change", () => {
      ui.sortBy = els.sortSelect.value;
      ui.page = 1;
      renderBrowseView();
    });

    // Pagination
    els.prevPageBtn.addEventListener("click", () => {
      if (ui.page > 1) {
        ui.page -= 1;
        renderBrowseView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    els.nextPageBtn.addEventListener("click", () => {
      ui.page += 1;
      renderBrowseView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Delegated actions on idea list & full report
    const handleDelegatedClick = (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      handleIdeaAction(btn.dataset.action, btn.dataset.slug, btn);
    };
    els.ideaList.addEventListener("click", handleDelegatedClick);
    els.reportView.addEventListener("click", handleDelegatedClick);

    // Search Modal interactions
    els.searchCloseBtn.addEventListener("click", () => els.searchModal.close());
    els.searchModalInput.addEventListener("input", updateSearchModalPreview);
    els.searchModalInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (ui.activeTab === "trends" || ui.activeTab === "niches") {
          ui.activeTab = "ideas";
          renderBrowseView();
        }
        els.searchModal.close();
      }
    });
    els.searchClearBtn.addEventListener("click", () => {
      els.searchModalInput.value = "";
      updateSearchModalPreview();
      els.searchModalInput.focus();
    });
    els.searchApplyBtn.addEventListener("click", () => {
      if (ui.activeTab === "trends" || ui.activeTab === "niches") {
        ui.activeTab = "ideas";
        renderBrowseView();
      }
      els.searchModal.close();
    });
    document.getElementById("search-shortcuts").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-shortcut]");
      if (!pill) return;
      els.searchModalInput.value = pill.dataset.shortcut;
      updateSearchModalPreview();
      els.searchModalInput.focus();
    });
    els.popularSearchGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-popular-query]");
      if (!card) return;
      els.searchModalInput.value = card.dataset.popularQuery;
      updateSearchModalPreview();
      els.searchModalInput.focus();
    });
    els.searchResultsList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-slug]");
      if (!btn) return;
      els.searchModal.close();
      window.location.hash = `#idea/${btn.dataset.jumpSlug}`;
    });

    // Right-Side Filter Drawer
    els.openFilterBtn.addEventListener("click", () => {
      if (ui.activeTab === "trends" || ui.activeTab === "niches") {
        ui.activeTab = "ideas";
      }
      renderFilterDrawer();
      els.filterDialog.showModal();
    });
    els.filterCloseBtn.addEventListener("click", () => els.filterDialog.close());
    els.filterDoneBtn.addEventListener("click", () => els.filterDialog.close());
    els.filterClearAllBtn.addEventListener("click", () => {
      for (const set of Object.values(ui.facets)) set.clear();
      ui.page = 1;
      renderBrowseView();
    });
    els.filterGroupsContainer.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-facet-group]");
      if (!chip) return;
      const group = chip.dataset.facetGroup;
      const val = chip.dataset.facetVal;
      const set = ui.facets[group];
      if (!set) return;
      if (set.has(val)) set.delete(val);
      else set.add(val);
      ui.page = 1;
      renderBrowseView();
    });

    // Floating Feedback Dialog
    els.feedbackOpenBtn.addEventListener("click", () => {
      els.feedbackForm.hidden = false;
      els.feedbackConfirm.hidden = true;
      els.feedbackTextarea.value = "";
      els.feedbackDialog.showModal();
      els.feedbackTextarea.focus();
    });
    els.feedbackCloseBtn.addEventListener("click", () => els.feedbackDialog.close());
    els.feedbackCancelBtn.addEventListener("click", () => els.feedbackDialog.close());
    els.feedbackDoneBtn.addEventListener("click", () => els.feedbackDialog.close());
    els.feedbackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = els.feedbackTextarea.value.trim();
      if (!note) return;
      persisted.feedbackNotes.push({ text: note, at: new Date().toISOString() });
      savePersistedState();
      els.feedbackForm.hidden = true;
      els.feedbackConfirm.hidden = false;
      els.feedbackConfirmCopy.textContent = `Thanks — your note ("${note.slice(0, 64)}${note.length > 64 ? "…" : ""}") was saved locally in this session.`;
      els.feedbackDoneBtn.focus();
    });

    // Info dialog close
    els.infoCloseBtn.addEventListener("click", () => els.infoDialog.close());

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!els.votesPopover.hidden) closeVotesPopover();
        if (els.appShell.classList.contains("is-mobile-nav-open")) closeMobileSidebar();
      }
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = document.activeElement?.tagName;
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT" && !els.searchModal.open) {
          e.preventDefault();
          openSearchModal();
        }
      }
    });

    window.addEventListener("hashchange", syncRouteFromHash);
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  installClosedByFallback();
  bindEvents();
  syncRouteFromHash();
})();
