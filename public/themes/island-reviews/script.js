(() => {
  "use strict";

  const CITIES = ["Colombo", "Kandy", "Galle", "Negombo", "Nuwara Eliya", "Ella"];

  const CATEGORIES = [
    {
      name: "Restaurants",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M16 3v18M16 3c2.5 0 4 2 4 5.5S18.5 14 16 14"/></svg>`,
    },
    {
      name: "Hotels",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M3 21V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14"/><path d="M3 16h18M7 10h2M15 10h2M11 10h2M9 21v-5h6v5"/></svg>`,
    },
    {
      name: "Cafés",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9z"/><path d="M16 10h2.5a2.5 2.5 0 0 1 0 5H16"/><path d="M7 4c0 1.2 1 1.8 1 3M11 4c0 1.2 1 1.8 1 3"/></svg>`,
    },
    {
      name: "Bars & Nightlife",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M5 4h14l-7 8-7-8z"/><path d="M12 12v8M8 20h8"/></svg>`,
    },
    {
      name: "Beauty & Spa",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M12 3c2.8 3.2 4 6.2 4 9a4 4 0 1 1-8 0c0-2.8 1.2-5.8 4-9z"/><path d="M5 13c1.5 4.2 4.5 6.5 7 7 2.5-.5 5.5-2.8 7-7"/></svg>`,
    },
    {
      name: "Shopping",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
    },
    {
      name: "Services",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>`,
    },
    {
      name: "Health & Medical",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>`,
    },
    {
      name: "Automotive",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M5 14l2-5h10l2 5"/><rect x="3" y="14" width="18" height="5" rx="2"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/></svg>`,
    },
    {
      name: "Education",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M3 7.5L12 3l9 4.5-9 4.5-9-4.5z"/><path d="M6 9.5v6c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-6"/></svg>`,
    },
  ];

  const BUSINESSES = [
    {
      id: "cinnamon-harbor-kitchen",
      name: "Cinnamon Harbor Kitchen",
      category: "Restaurants",
      city: "Colombo",
      rating: 4.8,
      reviewCount: 184,
      priceLevel: "$$$",
      tags: ["Coastal dining", "Claypot curries", "Courtyard"],
      addedDate: "2026-11-24",
      scene: { type: "restaurant", palette: ["#fff7ed", "#fdba74", "#ea580c", "#7c2d12"] },
      summary: "Breezy verandah dining room serving slow-simmered coastal curries, crisp hoppers, and wood-fired seafood platters.",
      reviews: [
        { reviewer: "Tharindu", rating: 5, date: "2026-11-26", text: "The roasted black-pepper crab and warm pol roti were memorable. Attentive pacing all evening." },
        { reviewer: "Amaya", rating: 5, date: "2026-11-19", text: "Calm lantern-lit courtyard and generous portions for sharing with visiting family." },
        { reviewer: "Roshan", rating: 4, date: "2026-11-10", text: "Busy on Friday nights so booking ahead helps, yet the kitchen kept every dish piping hot." },
      ],
    },
    {
      id: "monsoon-claypot-bistro",
      name: "Monsoon Claypot Bistro",
      category: "Restaurants",
      city: "Colombo",
      rating: 4.6,
      reviewCount: 132,
      priceLevel: "$$",
      tags: ["Rice & curry", "Lunch buffet", "Vegetarian friendly"],
      addedDate: "2026-10-19",
      scene: { type: "restaurant", palette: ["#fef3c7", "#fbbf24", "#d97706", "#78350f"] },
      summary: "Neighborhood lunch house celebrated for fragrant red-rice spreads, spiced jackfruit, and seasonal leaf sambols.",
      reviews: [
        { reviewer: "Nadeesha", rating: 5, date: "2026-11-15", text: "Best weekday rice and curry in town. Everything tastes freshly tempered rather than reheated." },
        { reviewer: "Suresh", rating: 4, date: "2026-10-28", text: "Quick counter service and bright seating. Their jaggery pudding sells out before two." },
        { reviewer: "Fathima", rating: 5, date: "2026-10-21", text: "Clearly labeled plant-based trays and spotless dining tables." },
      ],
    },
    {
      id: "cardamom-steam-roasters",
      name: "Cardamom Steam Roasters",
      category: "Cafés",
      city: "Colombo",
      rating: 4.7,
      reviewCount: 158,
      priceLevel: "$$",
      tags: ["Single-origin", "Quiet Wi-Fi", "Pastries"],
      addedDate: "2026-11-27",
      scene: { type: "cafe", palette: ["#fff7ed", "#fed7aa", "#c2410c", "#431407"] },
      summary: "Small-batch hill-country coffee roastery with sunlit timber counters, pour-over flights, and warm cardamom buns.",
      reviews: [
        { reviewer: "Dinithi", rating: 5, date: "2026-11-28", text: "Balanced espresso and plenty of power outlets along the window bench for morning work." },
        { reviewer: "Kieran", rating: 4, date: "2026-11-20", text: "Friendly baristas who happily dial in a lighter filter roast when you ask." },
        { reviewer: "Malsha", rating: 5, date: "2026-11-12", text: "The warm cardamom knot paired with iced oat latte is my weekly ritual." },
      ],
    },
    {
      id: "lantern-roof-lounge",
      name: "Lantern Roof Lounge",
      category: "Bars & Nightlife",
      city: "Colombo",
      rating: 4.5,
      reviewCount: 108,
      priceLevel: "$$$",
      tags: ["Sunset terrace", "Botanical mocktails", "Live jazz"],
      addedDate: "2026-11-04",
      scene: { type: "nightlife", palette: ["#1c1917", "#7c2d12", "#ea580c", "#fde68a"] },
      summary: "Open-air seventh-floor terrace overlooking city palms with spiced citrus infusions and weekend acoustic trios.",
      reviews: [
        { reviewer: "Shehan", rating: 5, date: "2026-11-22", text: "Clear sunset views and comfortable acoustics where you can still hold a conversation." },
        { reviewer: "Tanya", rating: 4, date: "2026-11-11", text: "Creative zero-proof drinks alongside classic pours. Small plates arrived fast." },
        { reviewer: "Dev", rating: 4, date: "2026-11-06", text: "Warm breeze and attentive table staff; arrive just before six for corner seats." },
      ],
    },
    {
      id: "harborline-legal-chambers",
      name: "Harborline Legal Chambers",
      category: "Services",
      city: "Colombo",
      rating: 4.8,
      reviewCount: 64,
      priceLevel: "$$$",
      tags: ["Lawyers", "Property deeds", "Corporate counsel"],
      addedDate: "2026-11-25",
      scene: { type: "services", palette: ["#f5f5f4", "#d6d3d1", "#ea580c", "#292524"] },
      summary: "Experienced attorneys and notaries handling residential title checks, commercial leases, and startup registrations.",
      reviews: [
        { reviewer: "Pradeep", rating: 5, date: "2026-11-27", text: "Explained every clause of our property deed in plain English with zero surprise fees." },
        { reviewer: "Shirani", rating: 5, date: "2026-11-14", text: "Thorough title search completed three days ahead of our closing schedule." },
        { reviewer: "Anura", rating: 4, date: "2026-11-03", text: "Well-organized reception and prompt written summaries after each consultation." },
      ],
    },
    {
      id: "banyan-family-medical-clinic",
      name: "Banyan Family Medical Clinic",
      category: "Health & Medical",
      city: "Colombo",
      rating: 4.9,
      reviewCount: 172,
      priceLevel: "$$",
      tags: ["Doctors", "Family care", "Same-day slots"],
      addedDate: "2026-11-28",
      scene: { type: "health", palette: ["#fff7ed", "#fed7aa", "#0f766e", "#134e4a"] },
      summary: "Calm neighborhood medical practice with general physicians, pediatric consultations, and on-site diagnostic lab draws.",
      reviews: [
        { reviewer: "Chathuri", rating: 5, date: "2026-11-29", text: "Dr. Senanayake listens patiently and never rushes appointments. Spotless waiting room." },
        { reviewer: "Heshan", rating: 5, date: "2026-11-23", text: "Booked a same-day morning checkup and received clear follow-up notes right away." },
        { reviewer: "Nilmini", rating: 5, date: "2026-11-16", text: "Gentle nurses with young children and minimal wait time." },
      ],
    },
    {
      id: "lakefront-pour-crumb",
      name: "Lakefront Pour & Crumb",
      category: "Cafés",
      city: "Kandy",
      rating: 4.6,
      reviewCount: 94,
      priceLevel: "$",
      tags: ["Bakery", "Lake view", "Breakfast"],
      addedDate: "2026-10-29",
      scene: { type: "cafe", palette: ["#ecfeff", "#bae6fd", "#ea580c", "#1e3a8a"] },
      summary: "Corner sourdough bakery and espresso bar a short walk from the lake promenade with flaky croissants and hill teas.",
      reviews: [
        { reviewer: "Kavindi", rating: 5, date: "2026-11-18", text: "Crisp almond croissants fresh from the oven at seven and smooth flat whites." },
        { reviewer: "Lasith", rating: 4, date: "2026-11-08", text: "Cozy timber booths and reasonable prices for a relaxed weekend breakfast." },
        { reviewer: "Meera", rating: 5, date: "2026-10-31", text: "Loved the misty morning breeze on the balcony seating." },
      ],
    },
    {
      id: "hillcrest-herbal-sanctuary",
      name: "Hillcrest Herbal Sanctuary",
      category: "Beauty & Spa",
      city: "Kandy",
      rating: 4.7,
      reviewCount: 79,
      priceLevel: "$$",
      tags: ["Herbal steam", "Deep tissue", "Quiet garden"],
      addedDate: "2026-10-15",
      scene: { type: "spa", palette: ["#f0fdf4", "#bbf7d0", "#15803d", "#14532d"] },
      summary: "Garden-walled wellness studio offering traditional warm-oil treatments, botanical facials, and cedar steam sessions.",
      reviews: [
        { reviewer: "Sajini", rating: 5, date: "2026-11-14", text: "Unrushed therapists and fresh lemongrass tea in the courtyard afterward." },
        { reviewer: "Nikhil", rating: 5, date: "2026-10-29", text: "Best shoulder relief after a long hill-country drive. Very clean treatment rooms." },
        { reviewer: "Gayani", rating: 4, date: "2026-10-19", text: "Peaceful atmosphere away from main road traffic; easy to reschedule by phone." },
      ],
    },
    {
      id: "hillside-dental-care",
      name: "Hillside Dental & Care Practice",
      category: "Health & Medical",
      city: "Kandy",
      rating: 4.7,
      reviewCount: 91,
      priceLevel: "$$",
      tags: ["Doctors", "Dentistry", "Preventive care"],
      addedDate: "2026-10-24",
      scene: { type: "health", palette: ["#f0fdfa", "#99f6e4", "#0d9488", "#115e59"] },
      summary: "Modern dental and preventive medical clinic featuring digital imaging, gentle cleanings, and transparent fee schedules.",
      reviews: [
        { reviewer: "Chamara", rating: 5, date: "2026-11-17", text: "Painless scaling and very clear explanation of every step before starting." },
        { reviewer: "Ishara", rating: 5, date: "2026-11-04", text: "Appointments actually start on time and the clinic feels bright and welcoming." },
        { reviewer: "Ruwan", rating: 4, date: "2026-10-26", text: "Upfront cost estimate and polite follow-up reminder." },
      ],
    },
    {
      id: "meridian-science-math-tuition",
      name: "Meridian Science & Math Tuition",
      category: "Education",
      city: "Kandy",
      rating: 4.8,
      reviewCount: 104,
      priceLevel: "$$",
      tags: ["Tutors", "Small groups", "Exam prep"],
      addedDate: "2026-11-21",
      scene: { type: "education", palette: ["#eff6ff", "#bfdbfe", "#ea580c", "#1e3a8a"] },
      summary: "Structured small-group tutoring studio for secondary mathematics, physics, and chemistry with weekly practice clinics.",
      reviews: [
        { reviewer: "Dilani", rating: 5, date: "2026-11-25", text: "My son's confidence in calculus jumped within a month thanks to the patient teachers." },
        { reviewer: "Gayan", rating: 5, date: "2026-11-16", text: "Class sizes stay under twelve students so everyone gets direct feedback." },
        { reviewer: "Sumudu", rating: 4, date: "2026-11-07", text: "Well-printed revision packs and clear monthly progress notes for parents." },
      ],
    },
    {
      id: "rampart-spice-table",
      name: "Rampart Spice Table",
      category: "Restaurants",
      city: "Galle",
      rating: 4.7,
      reviewCount: 148,
      priceLevel: "$$$",
      tags: ["Fort dining", "Seafood", "Verandah"],
      addedDate: "2026-11-12",
      scene: { type: "restaurant", palette: ["#fff7ed", "#fdba74", "#c2410c", "#1e293b"] },
      summary: "Restored heritage townhouse serving southern lime-cured catch, coconut flatbreads, and fragrant cinnamon desserts.",
      reviews: [
        { reviewer: "Yohan", rating: 5, date: "2026-11-24", text: "Warm hospitality and standout yellow-fin tuna curry right inside the old lanes." },
        { reviewer: "Claire", rating: 5, date: "2026-11-15", text: "Beautiful breezy verandah and thoughtfully curated local spice pairings." },
        { reviewer: "Sanjeewa", rating: 4, date: "2026-11-13", text: "Slightly lively at dinner peak, yet the service stays gracious." },
      ],
    },
    {
      id: "lighthouse-terrace-inn",
      name: "Lighthouse Terrace Inn",
      category: "Hotels",
      city: "Galle",
      rating: 4.9,
      reviewCount: 214,
      priceLevel: "$$$$",
      tags: ["Boutique stay", "Ocean breeze", "Breakfast included"],
      addedDate: "2026-11-26",
      scene: { type: "hotel", palette: ["#fffbeb", "#fde68a", "#0284c7", "#0c4a6e"] },
      summary: "Twelve-room coral-stone guesthouse with shaded plunge pool, breezy linen suites, and made-to-order coastal breakfasts.",
      reviews: [
        { reviewer: "Hasini", rating: 5, date: "2026-11-29", text: "Quiet courtyard pool and the kindest front-desk team we met all trip." },
        { reviewer: "Martin", rating: 5, date: "2026-11-21", text: "Immaculate shuttered rooms, crisp cotton bedding, and fresh king coconut on arrival." },
        { reviewer: "Achini", rating: 5, date: "2026-11-14", text: "Walking distance to the ocean wall yet whisper quiet at night." },
      ],
    },
    {
      id: "loom-brass-collective",
      name: "Loom & Brass Collective",
      category: "Shopping",
      city: "Galle",
      rating: 4.6,
      reviewCount: 73,
      priceLevel: "$$",
      tags: ["Handloom", "Ceramics", "Local makers"],
      addedDate: "2026-11-09",
      scene: { type: "shopping", palette: ["#fefce8", "#fde047", "#ea580c", "#422006"] },
      summary: "Curated craft gallery showcasing island handloom textiles, stoneware mugs, and small-batch brass home accents.",
      reviews: [
        { reviewer: "Nethmi", rating: 5, date: "2026-11-22", text: "Every piece lists the workshop it came from. Picked up gorgeous woven table runners." },
        { reviewer: "Arjun", rating: 4, date: "2026-11-14", text: "Fixed transparent prices and careful gift wrapping for travel." },
        { reviewer: "Piumi", rating: 5, date: "2026-11-10", text: "Refreshing selection of contemporary craft rather than generic souvenirs." },
      ],
    },
    {
      id: "coral-coast-notary-advisory",
      name: "Coral Coast Notary & Advisory",
      category: "Services",
      city: "Galle",
      rating: 4.6,
      reviewCount: 49,
      priceLevel: "$$",
      tags: ["Lawyers", "Notary", "Family & deeds"],
      addedDate: "2026-10-11",
      scene: { type: "services", palette: ["#fafaf9", "#e7e5e4", "#c2410c", "#1c1917"] },
      summary: "Approachable coastal law office specializing in bilingual attestations, land transfers, and small-business contracts.",
      reviews: [
        { reviewer: "Mahesh", rating: 5, date: "2026-11-09", text: "Handled our lease agreement smoothly and kept copies ready on schedule." },
        { reviewer: "Sonia", rating: 4, date: "2026-10-25", text: "Clear checklist of documents sent ahead so we only needed one visit." },
        { reviewer: "Upul", rating: 5, date: "2026-10-14", text: "Dependable advice and fair, clearly stated notary charges." },
      ],
    },
    {
      id: "lagoon-catch-grill",
      name: "Lagoon Catch Grill",
      category: "Restaurants",
      city: "Negombo",
      rating: 4.5,
      reviewCount: 116,
      priceLevel: "$$",
      tags: ["Waterfront", "Charcoal grill", "Family tables"],
      addedDate: "2026-09-28",
      scene: { type: "restaurant", palette: ["#f0f9ff", "#7dd3fc", "#ea580c", "#0c4a6e"] },
      summary: "Breezy lagoon-side grill serving line-caught prawns, garlic butter flatbreads, and chilled lime coolers.",
      reviews: [
        { reviewer: "Kusal", rating: 5, date: "2026-11-12", text: "Super fresh grilled prawns right off the boats and generous side salads." },
        { reviewer: "Roshini", rating: 4, date: "2026-10-22", text: "Great sunset backdrop over the water and plenty of room for big groups." },
        { reviewer: "Brian", rating: 4, date: "2026-10-05", text: "Simple menu done properly with zero fuss." },
      ],
    },
    {
      id: "saltwind-acoustic-deck",
      name: "Saltwind Acoustic Deck",
      category: "Bars & Nightlife",
      city: "Negombo",
      rating: 4.4,
      reviewCount: 87,
      priceLevel: "$$",
      tags: ["Beachfront", "Acoustic nights", "Craft sodas"],
      addedDate: "2026-09-17",
      scene: { type: "nightlife", palette: ["#0f172a", "#1e3a8a", "#f97316", "#fde68a"] },
      summary: "Laid-back timber deck along the sandy cove offering sunset ginger coolers, tapas plates, and weekend guitar sets.",
      reviews: [
        { reviewer: "Dinesh", rating: 5, date: "2026-11-05", text: "Friendly crowd, warm string lights, and genuinely talented local musicians." },
        { reviewer: "Elena", rating: 4, date: "2026-10-18", text: "Relaxed vibe right by the waves without loud club speakers." },
        { reviewer: "Niroshan", rating: 4, date: "2026-09-24", text: "Quick bar service and crisp cassava chips." },
      ],
    },
    {
      id: "frangipani-calm-studio",
      name: "Frangipani Calm Studio",
      category: "Beauty & Spa",
      city: "Negombo",
      rating: 4.8,
      reviewCount: 112,
      priceLevel: "$$$",
      tags: ["Aromatherapy", "Scalp ritual", "Couples suite"],
      addedDate: "2026-11-22",
      scene: { type: "spa", palette: ["#fff7ed", "#fed7aa", "#ea580c", "#7c2d12"] },
      summary: "Sunlit coastal spa known for warm coconut-oil therapies, restorative foot reflexology, and quiet linen treatment suites.",
      reviews: [
        { reviewer: "Anushka", rating: 5, date: "2026-11-27", text: "Perfect stop after a long flight. Calm rooms, warm towels, and attentive therapists." },
        { reviewer: "Lavinia", rating: 5, date: "2026-11-18", text: "The herbal foot soak and shoulder massage melted away a week of travel fatigue." },
        { reviewer: "Taraka", rating: 4, date: "2026-11-10", text: "Easy booking confirmation and soothing minimalist interiors." },
      ],
    },
    {
      id: "coastway-hybrid-motors",
      name: "Coastway Hybrid Motors",
      category: "Automotive",
      city: "Negombo",
      rating: 4.5,
      reviewCount: 83,
      priceLevel: "$$",
      tags: ["Hybrid diagnostics", "Brake service", "Express lube"],
      addedDate: "2026-11-15",
      scene: { type: "automotive", palette: ["#f5f5f4", "#d6d3d1", "#ea580c", "#1c1917"] },
      summary: "Clean multi-bay service center equipped for hybrid battery checks, wheel alignment, and itemized scheduled maintenance.",
      reviews: [
        { reviewer: "janaka", rating: 5, date: "2026-11-23", text: "Showed me the diagnostic printout before touching anything and finished on time." },
        { reviewer: "Saman", rating: 4, date: "2026-11-17", text: "Air-conditioned customer lounge and honest parts pricing." },
        { reviewer: "Priyantha", rating: 5, date: "2026-11-16", text: "Fixed a persistent hybrid cooling fan rattle in under two hours." },
      ],
    },
    {
      id: "horton-mist-lodge",
      name: "Horton Mist Lodge",
      category: "Hotels",
      city: "Nuwara Eliya",
      rating: 4.7,
      reviewCount: 129,
      priceLevel: "$$$",
      tags: ["Fireplace lounge", "Tea garden", "Heated rooms"],
      addedDate: "2026-10-08",
      scene: { type: "hotel", palette: ["#ecfdf5", "#a7f3d0", "#047857", "#064e3b"] },
      summary: "Timber-framed hillside retreat surrounded by cypress trees, featuring crackling hearth rooms and afternoon estate teas.",
      reviews: [
        { reviewer: "Vihanga", rating: 5, date: "2026-11-11", text: "Cozy heated rooms, hot water bottles at turndown, and sweeping mist views." },
        { reviewer: "Hannah", rating: 5, date: "2026-10-26", text: "Warm scones by the fireplace made rainy highland evenings unforgettable." },
        { reviewer: "Rajiv", rating: 4, date: "2026-10-12", text: "Spotless mountain lodge with helpful drivers for early park trips." },
      ],
    },
    {
      id: "highland-tea-linen-house",
      name: "Highland Tea & Linen House",
      category: "Shopping",
      city: "Nuwara Eliya",
      rating: 4.5,
      reviewCount: 68,
      priceLevel: "$$",
      tags: ["Estate teas", "Wool throws", "Tasting bar"],
      addedDate: "2026-09-21",
      scene: { type: "shopping", palette: ["#f0fdf4", "#bbf7d0", "#ea580c", "#14532d"] },
      summary: "Bright country shop offering single-estate loose-leaf tins, woven highland blankets, and complimentary brew tastings.",
      reviews: [
        { reviewer: "Malini", rating: 5, date: "2026-10-30", text: "Sampled three distinct silver-tip harvests before picking gift tins for friends." },
        { reviewer: "Owen", rating: 4, date: "2026-10-11", text: "Knowledgeable staff and neatly packed travel boxes." },
        { reviewer: "Thilini", rating: 5, date: "2026-09-27", text: "Soft highland throws and genuinely fresh tea leaves." },
      ],
    },
    {
      id: "mountain-pass-auto-works",
      name: "Mountain Pass Auto Works",
      category: "Automotive",
      city: "Nuwara Eliya",
      rating: 4.4,
      reviewCount: 57,
      priceLevel: "$$",
      tags: ["Brake & suspension", "Tire care", "Hill rescue"],
      addedDate: "2026-09-12",
      scene: { type: "automotive", palette: ["#eff6ff", "#cbd5e1", "#ea580c", "#1e293b"] },
      summary: "Dependable highland garage specializing in hill-climb brake checks, suspension tuning, and rapid roadside tire repairs.",
      reviews: [
        { reviewer: "Nuwan", rating: 5, date: "2026-10-24", text: "Replaced worn brake pads before our descent and test-drove carefully with me." },
        { reviewer: "Chinthaka", rating: 4, date: "2026-10-02", text: "Fair mechanic rates and quick turnaround even on a foggy Saturday." },
        { reviewer: "Kamil", rating: 4, date: "2026-09-18", text: "Saved our road trip with a same-hour alternator belt swap." },
      ],
    },
    {
      id: "nine-arch-timber-house",
      name: "Nine Arch Timber House",
      category: "Hotels",
      city: "Ella",
      rating: 4.8,
      reviewCount: 163,
      priceLevel: "$$$",
      tags: ["Valley balcony", "Eco design", "Sunrise deck"],
      addedDate: "2026-11-18",
      scene: { type: "hotel", palette: ["#f0fdf4", "#86efac", "#ea580c", "#14532d"] },
      summary: "Handcrafted cedar hillside cabanas facing emerald tea ridges with wide hammock decks and home-cooked breakfasts.",
      reviews: [
        { reviewer: "Isuru", rating: 5, date: "2026-11-26", text: "Waking up to valley mist from the private cedar balcony was pure calm." },
        { reviewer: "Sophie", rating: 5, date: "2026-11-21", text: "Thoughtful eco touches, crisp linens, and trail maps drawn by the host." },
        { reviewer: "Lakshan", rating: 4, date: "2026-11-19", text: "Short uphill footpath to reach the rooms, rewarded by unbeatable quiet." },
      ],
    },
    {
      id: "cloudline-espresso-porch",
      name: "Cloudline Espresso Porch",
      category: "Cafés",
      city: "Ella",
      rating: 4.9,
      reviewCount: 141,
      priceLevel: "$$",
      tags: ["Mountain view", "Smoothie bowls", "Hill coffee"],
      addedDate: "2026-11-29",
      scene: { type: "cafe", palette: ["#fff7ed", "#fdba74", "#0f766e", "#134e4a"] },
      summary: "Open wooden porch suspended above green slopes serving freshly roasted hill coffee, passionfruit tarts, and toasties.",
      reviews: [
        { reviewer: "Pavithra", rating: 5, date: "2026-11-30", text: "Best flat white in the hills with sweeping green views right from the rail." },
        { reviewer: "Daniel", rating: 5, date: "2026-11-29", text: "Friendly baristas, speedy Wi-Fi, and tangy homemade passionfruit curd." },
        { reviewer: "Hiruni", rating: 5, date: "2026-11-29", text: "Came back three mornings in a row after hiking nearby ridges." },
      ],
    },
    {
      id: "ridgeview-english-coding-studio",
      name: "Ridgeview English & Coding Studio",
      category: "Education",
      city: "Ella",
      rating: 4.7,
      reviewCount: 52,
      priceLevel: "$",
      tags: ["Tutors", "Spoken English", "Youth coding"],
      addedDate: "2026-11-02",
      scene: { type: "education", palette: ["#fff7ed", "#fed7aa", "#ea580c", "#431407"] },
      summary: "Community learning hub offering conversational English workshops, exam tuition, and weekend web-building classes.",
      reviews: [
        { reviewer: "Sanduni", rating: 5, date: "2026-11-20", text: "Encouraging mentors who make speaking practice relaxed and practical." },
        { reviewer: "Ravindu", rating: 5, date: "2026-11-11", text: "My younger sister built her first static site during the Saturday cohort." },
        { reviewer: "Menaka", rating: 4, date: "2026-11-05", text: "Bright study tables, affordable monthly fees, and helpful reading corners." },
      ],
    },
  ];

  // Normalize capitalized reviewer names & initialize realistic star distribution buckets per business
  BUSINESSES.forEach((biz) => {
    biz.reviews.forEach((rev) => {
      rev.reviewer = rev.reviewer.charAt(0).toUpperCase() + rev.reviewer.slice(1);
    });
    biz.starBuckets = buildInitialBuckets(biz.rating, biz.reviewCount);
  });

  const BEST_OF_LISTS = [
    { category: "Restaurants", city: "Colombo" },
    { category: "Hotels", city: "Galle" },
    { category: "Cafés", city: "Ella" },
    { category: "Health & Medical", city: "Colombo" },
    { category: "Beauty & Spa", city: "Negombo" },
    { category: "Cafés", city: "Kandy" },
    { category: "Hotels", city: "Nuwara Eliya" },
    { category: "Services", city: "Colombo" },
  ];

  const state = {
    query: "",
    city: "Colombo",
    category: "",
    sort: "rating",
    activeBusinessId: null,
    authMode: "signin",
  };

  // DOM References
  const els = {
    brandHomeLink: document.getElementById("brand-home-link"),
    headerSearchForm: document.getElementById("header-search-form"),
    headerSearchInput: document.getElementById("header-search-input"),
    headerWriteReviewBtn: document.getElementById("header-write-review-btn"),
    headerSigninBtn: document.getElementById("header-signin-btn"),
    headerSignupBtn: document.getElementById("header-signup-btn"),
    heroSearchForm: document.getElementById("hero-search-form"),
    heroQueryInput: document.getElementById("hero-query-input"),
    heroCityInput: document.getElementById("hero-city-input"),
    statBusinesses: document.getElementById("stat-businesses"),
    statReviews: document.getElementById("stat-reviews"),
    statCategories: document.getElementById("stat-categories"),
    statCities: document.getElementById("stat-cities"),
    proCards: Array.from(document.querySelectorAll("[data-pro-category]")),
    categoryGrid: document.getElementById("category-grid"),
    listingsSection: document.getElementById("top-rated"),
    listingsHeading: document.getElementById("listings-heading"),
    listingsSubtitle: document.getElementById("listings-subtitle"),
    citySelect: document.getElementById("city-select"),
    sortSelect: document.getElementById("sort-select"),
    resultsSummary: document.getElementById("results-summary"),
    activeFilters: document.getElementById("active-filters"),
    clearFiltersBtn: document.getElementById("clear-filters-btn"),
    listingsGrid: document.getElementById("listings-grid"),
    emptyState: document.getElementById("empty-state"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    bestOfGrid: document.getElementById("best-of-grid"),
    newlyAddedList: document.getElementById("newly-added-list"),
    footerCityBtns: Array.from(document.querySelectorAll("[data-footer-city]")),
    footerWriteReviewBtn: document.getElementById("footer-write-review-btn"),
    footerSigninBtn: document.getElementById("footer-signin-btn"),
    footerSignupBtn: document.getElementById("footer-signup-btn"),
    // Listing detail dialog
    listingDialog: document.getElementById("listing-dialog"),
    detailEyebrow: document.getElementById("detail-eyebrow"),
    detailTitle: document.getElementById("detail-title"),
    detailScene: document.getElementById("detail-scene"),
    detailMetaRow: document.getElementById("detail-meta-row"),
    detailSummary: document.getElementById("detail-summary"),
    detailRatingNumber: document.getElementById("detail-rating-number"),
    detailRatingStars: document.getElementById("detail-rating-stars"),
    detailReviewCount: document.getElementById("detail-review-count"),
    detailRatingBars: document.getElementById("detail-rating-bars"),
    detailReviewList: document.getElementById("detail-review-list"),
    detailReviewForm: document.getElementById("detail-review-form"),
    detailReviewerName: document.getElementById("detail-reviewer-name"),
    detailReviewText: document.getElementById("detail-review-text"),
    detailReviewFeedback: document.getElementById("detail-review-feedback"),
    detailStarReadout: document.getElementById("detail-star-readout"),
    // Global write review dialog
    writeReviewDialog: document.getElementById("write-review-dialog"),
    globalReviewForm: document.getElementById("global-review-form"),
    globalReviewBusiness: document.getElementById("global-review-business"),
    globalReviewerName: document.getElementById("global-reviewer-name"),
    globalReviewText: document.getElementById("global-review-text"),
    globalReviewFeedback: document.getElementById("global-review-feedback"),
    globalStarReadout: document.getElementById("global-star-readout"),
    // Auth dialog
    authDialog: document.getElementById("auth-dialog"),
    authDialogTitle: document.getElementById("auth-dialog-title"),
    authForm: document.getElementById("auth-form"),
    authNameRow: document.getElementById("auth-name-row"),
    authNameInput: document.getElementById("auth-name-input"),
    authEmailInput: document.getElementById("auth-email-input"),
    authSubmitBtn: document.getElementById("auth-submit-btn"),
    authFeedback: document.getElementById("auth-feedback"),
  };

  function buildInitialBuckets(rating, total) {
    const clamped = Math.min(5, Math.max(1, rating));
    const fiveShare = Math.max(0.42, Math.min(0.86, (clamped - 3.6) * 0.62));
    const fourShare = Math.max(0.09, Math.min(0.36, 1 - fiveShare - 0.08));
    const threeShare = 0.05;
    const twoShare = 0.02;

    const c5 = Math.round(total * fiveShare);
    const c4 = Math.round(total * fourShare);
    const c3 = Math.max(1, Math.round(total * threeShare));
    const c2 = Math.max(0, Math.round(total * twoShare));
    const c1 = Math.max(0, total - c5 - c4 - c3 - c2);

    const sum = c5 + c4 + c3 + c2 + c1;
    const diff = total - sum;
    return {
      5: Math.max(0, c5 + diff),
      4: c4,
      3: c3,
      2: c2,
      1: c1,
    };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    const parts = isoDate.split("-").map(Number);
    if (parts.length !== 3) return isoDate;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${months[parts[1] - 1]} ${parts[2]}, ${parts[0]}`;
  }

  function renderStarsSvg(rating, size = 16) {
    const rounded = Math.round(rating);
    let stars = "";
    for (let i = 1; i <= 5; i += 1) {
      const cls = i <= rounded ? "" : "star-empty";
      stars += `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z"/></svg>`;
    }
    return `<span class="stars-inline" role="img" aria-label="${rating.toFixed(1)} out of 5 stars">${stars}</span>`;
  }

  function renderSceneSvg(biz) {
    const [c0, c1, c2, c3] = biz.scene.palette;
    const type = biz.scene.type;
    let motif = "";

    if (type === "restaurant") {
      motif = `
        <circle cx="290" cy="48" r="24" fill="${c1}" opacity="0.9"/>
        <path d="M0 142 Q100 120 200 138 T400 132 L400 225 L0 225 Z" fill="${c3}" opacity="0.16"/>
        <rect x="64" y="96" width="272" height="94" rx="14" fill="#ffffff" opacity="0.92"/>
        <rect x="92" y="138" width="216" height="12" rx="6" fill="${c2}"/>
        <ellipse cx="152" cy="128" rx="34" ry="12" fill="${c1}"/>
        <ellipse cx="246" cy="128" rx="30" ry="11" fill="${c3}" opacity="0.82"/>
        <path d="M142 108 C142 98 152 98 152 88 M160 108 C160 98 170 98 170 88" stroke="${c2}" stroke-width="3" stroke-linecap="round" fill="none"/>
        <circle cx="116" cy="64" r="10" fill="${c2}" opacity="0.8"/>
        <line x1="116" y1="0" x2="116" y2="54" stroke="${c3}" stroke-width="2" opacity="0.5"/>
        <circle cx="282" cy="68" r="10" fill="${c2}" opacity="0.8"/>
        <line x1="282" y1="0" x2="282" y2="58" stroke="${c3}" stroke-width="2" opacity="0.5"/>
      `;
    } else if (type === "hotel") {
      motif = `
        <circle cx="315" cy="52" r="26" fill="${c1}"/>
        <path d="M0 156 Q95 104 195 148 T400 136 L400 225 L0 225 Z" fill="${c2}" opacity="0.25"/>
        <rect x="76" y="76" width="248" height="114" rx="12" fill="#ffffff" opacity="0.94"/>
        <path d="M62 82 L200 34 L338 82 Z" fill="${c3}"/>
        <rect x="104" y="102" width="44" height="34" rx="5" fill="${c1}"/>
        <rect x="178" y="102" width="44" height="34" rx="5" fill="${c1}"/>
        <rect x="252" y="102" width="44" height="34" rx="5" fill="${c1}"/>
        <rect x="176" y="148" width="48" height="42" rx="6" fill="${c2}"/>
      `;
    } else if (type === "cafe") {
      motif = `
        <circle cx="96" cy="56" r="30" fill="${c1}" opacity="0.85"/>
        <rect x="0" y="164" width="400" height="61" fill="${c3}" opacity="0.14"/>
        <path d="M132 104 H244 V152 A32 32 0 0 1 212 184 H164 A32 32 0 0 1 132 152 Z" fill="#ffffff"/>
        <path d="M244 114 H264 A18 18 0 0 1 264 150 H244" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
        <ellipse cx="188" cy="104" rx="56" ry="12" fill="${c2}"/>
        <path d="M164 82 C164 70 176 68 176 54 M192 80 C192 68 204 66 204 52 M218 84 C218 72 228 70 228 58" stroke="${c2}" stroke-width="4" stroke-linecap="round" fill="none"/>
        <rect x="106" y="184" width="176" height="10" rx="5" fill="${c3}" opacity="0.65"/>
      `;
    } else if (type === "nightlife") {
      motif = `
        <circle cx="318" cy="52" r="24" fill="${c3}" opacity="0.9"/>
        <circle cx="84" cy="44" r="3" fill="${c3}"/>
        <circle cx="152" cy="30" r="2.5" fill="${c3}"/>
        <circle cx="236" cy="42" r="3" fill="${c3}"/>
        <path d="M0 156 L70 116 L142 150 L226 112 L310 144 L400 120 L400 225 L0 225 Z" fill="${c1}" opacity="0.8"/>
        <rect x="74" y="128" width="252" height="66" rx="12" fill="#ffffff" opacity="0.12"/>
        <path d="M160 118 H240 L200 160 Z" fill="${c2}"/>
        <line x1="200" y1="160" x2="200" y2="196" stroke="${c3}" stroke-width="5" stroke-linecap="round"/>
        <line x1="176" y1="196" x2="224" y2="196" stroke="${c3}" stroke-width="5" stroke-linecap="round"/>
      `;
    } else if (type === "spa") {
      motif = `
        <circle cx="200" cy="112" r="76" fill="${c1}" opacity="0.6"/>
        <path d="M200 48 C236 86 244 128 200 176 C156 128 164 86 200 48 Z" fill="${c2}" opacity="0.85"/>
        <path d="M126 104 C162 108 186 130 198 176 C154 168 130 144 126 104 Z" fill="${c3}" opacity="0.72"/>
        <path d="M274 104 C238 108 214 130 202 176 C246 168 270 144 274 104 Z" fill="${c3}" opacity="0.72"/>
        <ellipse cx="200" cy="186" rx="92" ry="12" fill="#ffffff" opacity="0.85"/>
      `;
    } else if (type === "shopping") {
      motif = `
        <rect x="52" y="64" width="296" height="130" rx="14" fill="#ffffff" opacity="0.9"/>
        <path d="M52 86 Q76 104 100 86 Q124 104 148 86 Q172 104 196 86 Q220 104 244 86 Q268 104 292 86 Q316 104 348 86 L348 56 L52 56 Z" fill="${c2}"/>
        <rect x="88" y="114" width="66" height="58" rx="8" fill="${c1}"/>
        <rect x="172" y="114" width="66" height="58" rx="8" fill="${c0}" stroke="${c2}" stroke-width="3"/>
        <rect x="256" y="114" width="56" height="78" rx="8" fill="${c3}" opacity="0.85"/>
      `;
    } else if (type === "services") {
      motif = `
        <rect x="64" y="44" width="272" height="148" rx="14" fill="#ffffff" opacity="0.95"/>
        <rect x="92" y="72" width="108" height="16" rx="6" fill="${c3}"/>
        <rect x="92" y="102" width="160" height="10" rx="5" fill="${c1}"/>
        <rect x="92" y="122" width="136" height="10" rx="5" fill="${c1}"/>
        <rect x="92" y="146" width="90" height="20" rx="10" fill="${c2}"/>
        <circle cx="284" cy="120" r="30" fill="${c2}" opacity="0.16"/>
        <path d="M270 120 L280 130 L300 108" fill="none" stroke="${c2}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    } else if (type === "health") {
      motif = `
        <rect x="68" y="54" width="264" height="132" rx="16" fill="#ffffff" opacity="0.95"/>
        <rect x="174" y="78" width="52" height="84" rx="10" fill="${c2}"/>
        <rect x="158" y="94" width="84" height="52" rx="10" fill="${c2}"/>
        <circle cx="106" cy="120" r="18" fill="${c1}"/>
        <circle cx="294" cy="120" r="18" fill="${c1}"/>
      `;
    } else if (type === "automotive") {
      motif = `
        <rect x="0" y="168" width="400" height="57" fill="${c3}" opacity="0.16"/>
        <path d="M88 148 L122 92 H268 L308 148 Z" fill="#ffffff"/>
        <rect x="66" y="138" width="268" height="44" rx="16" fill="${c2}"/>
        <path d="M132 104 H194 V134 H108 Z" fill="${c1}"/>
        <path d="M206 104 H258 L282 134 H206 Z" fill="${c1}"/>
        <circle cx="126" cy="182" r="22" fill="${c3}"/>
        <circle cx="126" cy="182" r="9" fill="#ffffff"/>
        <circle cx="274" cy="182" r="22" fill="${c3}"/>
        <circle cx="274" cy="182" r="9" fill="#ffffff"/>
      `;
    } else {
      motif = `
        <rect x="58" y="54" width="284" height="136" rx="14" fill="#ffffff" opacity="0.95"/>
        <rect x="84" y="78" width="110" height="88" rx="8" fill="${c1}"/>
        <rect x="206" y="78" width="110" height="88" rx="8" fill="${c0}" stroke="${c2}" stroke-width="3"/>
        <line x1="102" y1="104" x2="174" y2="104" stroke="${c3}" stroke-width="5" stroke-linecap="round"/>
        <line x1="102" y1="124" x2="162" y2="124" stroke="${c2}" stroke-width="5" stroke-linecap="round"/>
        <line x1="226" y1="104" x2="294" y2="104" stroke="${c3}" stroke-width="5" stroke-linecap="round"/>
        <line x1="226" y1="124" x2="278" y2="124" stroke="${c2}" stroke-width="5" stroke-linecap="round"/>
      `;
    }

    return `
      <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="grad-${biz.id}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${c0}"/>
            <stop offset="100%" stop-color="${c1}"/>
          </linearGradient>
        </defs>
        <rect width="400" height="225" fill="url(#grad-${biz.id})"/>
        ${motif}
      </svg>
    `;
  }

  function scrollToListings() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    els.listingsSection.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  }

  function resolveCityInput(raw) {
    const cleaned = raw.trim().toLowerCase();
    if (!cleaned || cleaned === "all" || cleaned === "all cities") return "All";
    const exact = CITIES.find((c) => c.toLowerCase() === cleaned);
    if (exact) return exact;
    const partial = CITIES.find((c) => c.toLowerCase().includes(cleaned));
    return partial || raw.trim();
  }

  function getFilteredBusinesses() {
    const q = state.query.trim().toLowerCase();
    const list = BUSINESSES.filter((biz) => {
      if (state.city && state.city !== "All") {
        if (biz.city.toLowerCase() !== state.city.toLowerCase()) return false;
      }
      if (state.category && biz.category !== state.category) {
        return false;
      }
      if (q) {
        const haystack = [
          biz.name,
          biz.category,
          biz.city,
          biz.summary,
          ...biz.tags,
          ...biz.reviews.map((r) => r.text),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (state.sort === "reviews") {
        return b.reviewCount - a.reviewCount || b.rating - a.rating;
      }
      if (state.sort === "newest") {
        return b.addedDate.localeCompare(a.addedDate) || b.rating - a.rating;
      }
      return b.rating - a.rating || b.reviewCount - a.reviewCount;
    });

    return list;
  }

  function renderStats() {
    const totalReviews = BUSINESSES.reduce((sum, b) => sum + b.reviewCount, 0);
    els.statBusinesses.textContent = String(BUSINESSES.length);
    els.statReviews.textContent = totalReviews.toLocaleString("en-US");
    els.statCategories.textContent = String(CATEGORIES.length);
    els.statCities.textContent = String(CITIES.length);
  }

  function renderCategories() {
    els.categoryGrid.innerHTML = CATEGORIES.map((cat) => {
      const isPressed = state.category === cat.name;
      return `
        <button
          type="button"
          class="category-tile"
          data-category="${escapeHtml(cat.name)}"
          aria-pressed="${isPressed ? "true" : "false"}"
        >
          <span class="category-icon-box" aria-hidden="true">${cat.icon}</span>
          <span class="category-name">${escapeHtml(cat.name)}</span>
        </button>
      `;
    }).join("");
  }

  function updateProCardStates() {
    els.proCards.forEach((card) => {
      const cat = card.getAttribute("data-pro-category");
      const active = state.category === cat;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderListings() {
    const results = getFilteredBusinesses();

    // Update heading driven by city selector
    if (state.city === "All") {
      els.listingsHeading.textContent = "Top-rated across all cities";
    } else {
      els.listingsHeading.textContent = `Top-rated in ${state.city}`;
    }

    // Sync select values cleanly
    if (CITIES.includes(state.city) || state.city === "All") {
      els.citySelect.value = state.city;
    }
    els.sortSelect.value = state.sort;

    // Filter summary & pills
    const pills = [];
    if (state.query.trim()) {
      pills.push(`Search: “${escapeHtml(state.query.trim())}”`);
    }
    if (state.category) {
      pills.push(`Category: ${escapeHtml(state.category)}`);
    }
    if (state.city !== "All") {
      pills.push(`City: ${escapeHtml(state.city)}`);
    }

    const hasCustomFilter =
      Boolean(state.query.trim()) ||
      Boolean(state.category) ||
      state.city !== "Colombo" ||
      state.sort !== "rating";

    els.resultsSummary.innerHTML = `<strong class="tabular">${results.length}</strong> ${
      results.length === 1 ? "listing" : "listings"
    } shown`;

    els.activeFilters.innerHTML = pills
      .map((label) => `<span class="filter-pill">${label}</span>`)
      .join("");

    els.clearFiltersBtn.hidden = !hasCustomFilter;

    if (results.length === 0) {
      els.listingsGrid.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.listingsGrid.innerHTML = results
      .map((biz) => {
        const tagsHtml = biz.tags
          .slice(0, 3)
          .map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`)
          .join("");
        return `
          <article class="listing-card">
            <button type="button" class="listing-card-trigger" data-open-business="${escapeHtml(biz.id)}">
              <div class="card-scene">
                ${renderSceneSvg(biz)}
                <span class="card-price-badge tabular" aria-label="Price level ${escapeHtml(biz.priceLevel)}">${escapeHtml(biz.priceLevel)}</span>
              </div>
              <div class="card-body">
                <div class="card-top-row">
                  <span class="category-chip">${escapeHtml(biz.category)}</span>
                  <span class="card-city">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
                      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/>
                      <circle cx="12" cy="10" r="2.2"/>
                    </svg>
                    ${escapeHtml(biz.city)}
                  </span>
                </div>
                <h3 class="card-title">${escapeHtml(biz.name)}</h3>
                <div class="rating-row">
                  ${renderStarsSvg(biz.rating, 16)}
                  <span class="rating-value tabular">${biz.rating.toFixed(1)}</span>
                  <span class="rating-count tabular">(${biz.reviewCount} reviews)</span>
                </div>
                <div class="card-tags">${tagsHtml}</div>
              </div>
            </button>
          </article>
        `;
      })
      .join("");
  }

  function renderBestOf() {
    els.bestOfGrid.innerHTML = BEST_OF_LISTS.map((item) => {
      const matches = BUSINESSES.filter(
        (b) => b.category === item.category && b.city === item.city
      );
      const topScore = matches.length
        ? Math.max(...matches.map((m) => m.rating)).toFixed(1)
        : "4.5";
      const totalRevs = matches.reduce((sum, m) => sum + m.reviewCount, 0);
      return `
        <button
          type="button"
          class="best-of-row"
          data-best-category="${escapeHtml(item.category)}"
          data-best-city="${escapeHtml(item.city)}"
        >
          <span class="best-of-main">
            <span class="best-of-title">Best ${escapeHtml(item.category)} in ${escapeHtml(item.city)}</span>
            <span class="best-of-meta tabular">Top rated ${topScore} ★ · ${totalRevs} reviews</span>
          </span>
          <span class="best-of-count tabular">${matches.length} ${matches.length === 1 ? "place" : "places"}</span>
        </button>
      `;
    }).join("");
  }

  function renderNewlyAdded() {
    const recent = [...BUSINESSES]
      .sort((a, b) => b.addedDate.localeCompare(a.addedDate))
      .slice(0, 8);

    els.newlyAddedList.innerHTML = recent
      .map(
        (biz) => `
          <li>
            <button type="button" class="newly-added-btn" data-open-business="${escapeHtml(biz.id)}">
              <span class="newly-added-left">
                <span class="newly-added-name">${escapeHtml(biz.name)}</span>
                <span class="newly-added-sub">
                  <span class="category-chip">${escapeHtml(biz.category)}</span>
                  <span>${escapeHtml(biz.city)}</span>
                </span>
              </span>
              <span class="newly-added-right">
                <span class="rating-value tabular">★ ${biz.rating.toFixed(1)}</span>
                <span class="newly-added-date tabular">Added ${formatDate(biz.addedDate)}</span>
              </span>
            </button>
          </li>
        `
      )
      .join("");
  }

  function populateGlobalBusinessSelect() {
    const sorted = [...BUSINESSES].sort((a, b) => a.name.localeCompare(b.name));
    els.globalReviewBusiness.innerHTML = sorted
      .map(
        (biz) =>
          `<option value="${escapeHtml(biz.id)}">${escapeHtml(biz.name)} — ${escapeHtml(biz.city)} (${escapeHtml(biz.category)})</option>`
      )
      .join("");
  }

  function renderDetailDialog(biz) {
    state.activeBusinessId = biz.id;
    els.detailEyebrow.textContent = `${biz.category} · ${biz.city}`;
    els.detailTitle.textContent = biz.name;
    els.detailScene.innerHTML = renderSceneSvg(biz);
    els.detailSummary.textContent = biz.summary;

    const tagBadges = biz.tags
      .map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`)
      .join("");

    els.detailMetaRow.innerHTML = `
      <span class="category-chip">${escapeHtml(biz.category)}</span>
      <span class="tag-pill">${escapeHtml(biz.city)}</span>
      <span class="tag-pill tabular">Price: ${escapeHtml(biz.priceLevel)}</span>
      <span class="tag-pill tabular">Added ${formatDate(biz.addedDate)}</span>
      ${tagBadges}
    `;

    els.detailRatingNumber.textContent = biz.rating.toFixed(1);
    els.detailRatingStars.innerHTML = renderStarsSvg(biz.rating, 18);
    els.detailReviewCount.textContent = `${biz.reviewCount} reviews`;

    const totalBuckets = Object.values(biz.starBuckets).reduce((a, b) => a + b, 0) || 1;
    els.detailRatingBars.innerHTML = [5, 4, 3, 2, 1]
      .map((star) => {
        const count = biz.starBuckets[star] || 0;
        const pct = Math.round((count / totalBuckets) * 100);
        return `
          <div class="rating-bar-row">
            <span class="rating-bar-label tabular">${star} star${star === 1 ? "" : "s"}</span>
            <div class="rating-bar-track" aria-hidden="true">
              <div class="rating-bar-fill" style="width: ${pct}%"></div>
            </div>
            <span class="rating-bar-pct tabular">${pct}%</span>
          </div>
        `;
      })
      .join("");

    els.detailReviewList.innerHTML = biz.reviews
      .map(
        (rev) => `
          <li class="review-item">
            <div class="review-item-head">
              <span class="review-author">${escapeHtml(rev.reviewer)}</span>
              <span class="review-date tabular">${formatDate(rev.date)}</span>
            </div>
            <div class="rating-row" style="margin-bottom: 6px;">
              ${renderStarsSvg(rev.rating, 14)}
              <span class="rating-count tabular">${rev.rating}.0</span>
            </div>
            <p class="review-text">${escapeHtml(rev.text)}</p>
          </li>
        `
      )
      .join("");
  }

  function openBusinessDialog(businessId) {
    const biz = BUSINESSES.find((b) => b.id === businessId);
    if (!biz) return;
    renderDetailDialog(biz);
    els.detailReviewFeedback.textContent = "";
    els.detailReviewFeedback.className = "form-feedback";
    if (!els.listingDialog.open) {
      els.listingDialog.showModal();
    }
  }

  function addReviewToBusiness(businessId, reviewer, starValue, text) {
    const biz = BUSINESSES.find((b) => b.id === businessId);
    if (!biz) return null;

    const cleanName = reviewer.trim();
    const cleanText = text.trim();
    const stars = Math.min(5, Math.max(1, Number(starValue) || 5));

    const prevWeighted = biz.rating * biz.reviewCount;
    biz.reviewCount += 1;
    biz.rating = Number(((prevWeighted + stars) / biz.reviewCount).toFixed(1));
    biz.starBuckets[stars] = (biz.starBuckets[stars] || 0) + 1;

    biz.reviews.unshift({
      reviewer: cleanName,
      rating: stars,
      date: "2026-11-30",
      text: cleanText,
    });

    renderStats();
    renderListings();
    renderBestOf();
    renderNewlyAdded();

    if (state.activeBusinessId === biz.id && els.listingDialog.open) {
      renderDetailDialog(biz);
    }

    return biz;
  }

  function syncStarPicker(pickerEl, readoutEl, previewVal = null) {
    const radios = Array.from(pickerEl.querySelectorAll(".star-radio"));
    const checked = radios.find((r) => r.checked);
    const selectedVal = checked ? Number(checked.value) : 5;
    const activeVal = previewVal !== null ? previewVal : selectedVal;

    radios.forEach((radio) => {
      const val = Number(radio.value);
      const label = pickerEl.querySelector(`label[for="${radio.id}"]`);
      if (label) {
        label.classList.toggle("is-filled", val <= activeVal);
      }
    });

    if (readoutEl) {
      readoutEl.textContent = `${selectedVal} / 5 ${selectedVal === 1 ? "star" : "stars"}`;
    }
  }

  function setupStarPicker(pickerName, readoutEl) {
    const pickerEl = document.querySelector(`[data-star-picker="${pickerName}"]`);
    if (!pickerEl) return;

    syncStarPicker(pickerEl, readoutEl);

    pickerEl.addEventListener("change", () => {
      syncStarPicker(pickerEl, readoutEl);
    });

    if (window.matchMedia("(hover: hover)").matches) {
      pickerEl.addEventListener("pointerover", (event) => {
        const label = event.target.closest(".star-label");
        if (!label) return;
        const radio = document.getElementById(label.getAttribute("for"));
        if (radio) {
          syncStarPicker(pickerEl, readoutEl, Number(radio.value));
        }
      });

      pickerEl.addEventListener("pointerleave", () => {
        syncStarPicker(pickerEl, readoutEl, null);
      });
    }
  }

  function openAuthDialog(mode) {
    state.authMode = mode;
    const isSignup = mode === "signup";
    els.authDialogTitle.textContent = isSignup ? "Create an Island Reviews account" : "Sign in to Island Reviews";
    els.authNameRow.hidden = !isSignup;
    els.authSubmitBtn.textContent = isSignup ? "Create placeholder account" : "Continue";
    els.authFeedback.textContent = "";
    els.authFeedback.className = "form-feedback";
    els.authForm.reset();
    els.authDialog.showModal();
  }

  function resetAllFilters() {
    state.query = "";
    state.category = "";
    state.city = "Colombo";
    state.sort = "rating";
    els.heroQueryInput.value = "";
    els.heroCityInput.value = "";
    els.headerSearchInput.value = "";
    renderCategories();
    updateProCardStates();
    renderListings();
  }

  function setupDialogFallbacks() {
    // Explicit close buttons
    document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dialog = document.getElementById(btn.getAttribute("data-close-dialog"));
        if (dialog && dialog.open) {
          dialog.close();
        }
      });
    });

    // Progressive-enhancement click-outside fallback when closedby="any" is unsupported
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
        let pressedOutside = false;
        dialog.addEventListener("pointerdown", (e) => {
          pressedOutside = outside(e, dialog);
        });
        dialog.addEventListener("pointerup", (e) => {
          if (pressedOutside && outside(e, dialog)) {
            dialog.close();
          }
          pressedOutside = false;
        });
      });
    }
  }

  function bindEvents() {
    // Brand home link resets filters smoothly
    els.brandHomeLink.addEventListener("click", () => {
      resetAllFilters();
    });

    // Hero search
    els.heroSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      state.category = "";
      state.query = els.heroQueryInput.value.trim();
      els.headerSearchInput.value = state.query;
      const cityVal = els.heroCityInput.value.trim();
      state.city = cityVal ? resolveCityInput(cityVal) : "All";
      if (!CITIES.includes(state.city) && state.city !== "All") {
        // Keep exact text search if unrecognized city typed
        state.query = [state.query, state.city].filter(Boolean).join(" ");
        state.city = "All";
      }
      renderCategories();
      updateProCardStates();
      renderListings();
      scrollToListings();
    });

    // Header search
    els.headerSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      state.category = "";
      state.query = els.headerSearchInput.value.trim();
      els.heroQueryInput.value = state.query;
      if (state.query) {
        state.city = "All";
        els.heroCityInput.value = "";
      }
      renderCategories();
      updateProCardStates();
      renderListings();
      scrollToListings();
    });

    els.headerSearchInput.addEventListener("search", () => {
      if (els.headerSearchInput.value === "") {
        state.query = "";
        els.heroQueryInput.value = "";
        renderListings();
      }
    });

    // Professional cards
    els.proCards.forEach((card) => {
      card.addEventListener("click", () => {
        const targetCategory = card.getAttribute("data-pro-category");
        state.category = state.category === targetCategory ? "" : targetCategory;
        state.query = "";
        els.heroQueryInput.value = "";
        els.headerSearchInput.value = "";
        if (state.category) {
          state.city = "All";
          els.heroCityInput.value = "";
        }
        renderCategories();
        updateProCardStates();
        renderListings();
        scrollToListings();
      });
    });

    // Browse category tiles
    els.categoryGrid.addEventListener("click", (event) => {
      const tile = event.target.closest("[data-category]");
      if (!tile) return;
      const cat = tile.getAttribute("data-category");
      state.category = state.category === cat ? "" : cat;
      if (state.category) {
        state.city = "All";
        els.heroCityInput.value = "";
      }
      renderCategories();
      updateProCardStates();
      renderListings();
      scrollToListings();
    });

    // City and sort controls
    els.citySelect.addEventListener("change", () => {
      state.city = els.citySelect.value;
      els.heroCityInput.value = state.city === "All" ? "" : state.city;
      renderListings();
    });

    els.sortSelect.addEventListener("change", () => {
      state.sort = els.sortSelect.value;
      renderListings();
    });

    // Clear filters & empty state reset
    els.clearFiltersBtn.addEventListener("click", resetAllFilters);
    els.emptyResetBtn.addEventListener("click", () => {
      state.query = "";
      state.category = "";
      state.city = "All";
      state.sort = "rating";
      els.heroQueryInput.value = "";
      els.heroCityInput.value = "";
      els.headerSearchInput.value = "";
      renderCategories();
      updateProCardStates();
      renderListings();
    });

    // Open listing detail dialog from cards or newly added
    els.listingsGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-open-business]");
      if (!btn) return;
      openBusinessDialog(btn.getAttribute("data-open-business"));
    });

    els.newlyAddedList.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-open-business]");
      if (!btn) return;
      openBusinessDialog(btn.getAttribute("data-open-business"));
    });

    // Best-of rows set category + city
    els.bestOfGrid.addEventListener("click", (event) => {
      const row = event.target.closest("[data-best-category]");
      if (!row) return;
      state.category = row.getAttribute("data-best-category");
      state.city = row.getAttribute("data-best-city");
      state.query = "";
      els.heroQueryInput.value = "";
      els.headerSearchInput.value = "";
      els.heroCityInput.value = state.city;
      renderCategories();
      updateProCardStates();
      renderListings();
      scrollToListings();
    });

    // Footer city filters
    els.footerCityBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.city = btn.getAttribute("data-footer-city");
        state.category = "";
        state.query = "";
        els.heroQueryInput.value = "";
        els.headerSearchInput.value = "";
        els.heroCityInput.value = state.city;
        renderCategories();
        updateProCardStates();
        renderListings();
        scrollToListings();
      });
    });

    // Detail dialog review submission
    els.detailReviewForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = els.detailReviewerName.value.trim();
      const text = els.detailReviewText.value.trim();
      const checkedStar = els.detailReviewForm.querySelector('input[name="detail-rating"]:checked');
      const ratingVal = checkedStar ? Number(checkedStar.value) : 5;

      if (!name || !text) {
        els.detailReviewFeedback.textContent = "Please enter your first name and a short review.";
        els.detailReviewFeedback.className = "form-feedback is-error";
        return;
      }

      const updated = addReviewToBusiness(state.activeBusinessId, name, ratingVal, text);
      if (updated) {
        els.detailReviewForm.reset();
        const star5 = document.getElementById("detail-star-5");
        if (star5) star5.checked = true;
        syncStarPicker(
          document.querySelector('[data-star-picker="detail"]'),
          els.detailStarReadout
        );
        els.detailReviewFeedback.textContent = `Thanks, ${name}! Your ${ratingVal}-star review was added to ${updated.name}.`;
        els.detailReviewFeedback.className = "form-feedback is-success";
      }
    });

    // Header & footer write-a-review triggers
    const openGlobalReview = () => {
      els.globalReviewForm.reset();
      const star5 = document.getElementById("global-star-5");
      if (star5) star5.checked = true;
      syncStarPicker(
        document.querySelector('[data-star-picker="global"]'),
        els.globalStarReadout
      );
      els.globalReviewFeedback.textContent = "";
      els.globalReviewFeedback.className = "form-feedback";
      els.writeReviewDialog.showModal();
    };

    els.headerWriteReviewBtn.addEventListener("click", openGlobalReview);
    els.footerWriteReviewBtn.addEventListener("click", openGlobalReview);

    // Global write-a-review submission
    els.globalReviewForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const bizId = els.globalReviewBusiness.value;
      const name = els.globalReviewerName.value.trim();
      const text = els.globalReviewText.value.trim();
      const checkedStar = els.globalReviewForm.querySelector('input[name="global-rating"]:checked');
      const ratingVal = checkedStar ? Number(checkedStar.value) : 5;

      if (!bizId || !name || !text) {
        els.globalReviewFeedback.textContent = "Please choose a business, enter your name, and add your review.";
        els.globalReviewFeedback.className = "form-feedback is-error";
        return;
      }

      const updated = addReviewToBusiness(bizId, name, ratingVal, text);
      if (updated) {
        els.globalReviewForm.reset();
        const star5 = document.getElementById("global-star-5");
        if (star5) star5.checked = true;
        syncStarPicker(
          document.querySelector('[data-star-picker="global"]'),
          els.globalStarReadout
        );
        els.globalReviewFeedback.textContent = `Review posted to ${updated.name} (${updated.reviewCount} total reviews).`;
        els.globalReviewFeedback.className = "form-feedback is-success";
      }
    });

    // Header & footer Sign in / Sign up
    els.headerSigninBtn.addEventListener("click", () => openAuthDialog("signin"));
    els.headerSignupBtn.addEventListener("click", () => openAuthDialog("signup"));
    els.footerSigninBtn.addEventListener("click", () => openAuthDialog("signin"));
    els.footerSignupBtn.addEventListener("click", () => openAuthDialog("signup"));

    // Placeholder Auth form submission
    els.authForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = els.authEmailInput.value.trim();
      if (!email || !email.includes("@")) {
        els.authFeedback.textContent = "Please enter a valid email address for the preview.";
        els.authFeedback.className = "form-feedback is-error";
        return;
      }
      const actionLabel = state.authMode === "signup" ? "account preview" : "sign-in preview";
      els.authFeedback.textContent = `Placeholder ${actionLabel} complete for ${email}. No account was created and no data was sent.`;
      els.authFeedback.className = "form-feedback is-success";
    });
  }

  function init() {
    populateGlobalBusinessSelect();
    setupStarPicker("detail", els.detailStarReadout);
    setupStarPicker("global", els.globalStarReadout);
    setupDialogFallbacks();
    bindEvents();
    renderStats();
    renderCategories();
    updateProCardStates();
    renderListings();
    renderBestOf();
    renderNewlyAdded();
  }

  init();
})();
