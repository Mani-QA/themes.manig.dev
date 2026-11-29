(() => {
  "use strict";

  const STORAGE_KEY = "bot-tower-saved-v1";

  const MODES = [
    { id: "Research only", slug: "research", order: 1 },
    { id: "Paper trading", slug: "paper", order: 2 },
    { id: "You approve", slug: "approve", order: 3 },
    { id: "Trades on its own", slug: "autonomous", order: 4 },
  ];

  const MODE_META = Object.fromEntries(MODES.map((m) => [m.id, m]));

  const FLOORS = [
    {
      number: 12,
      code: "12",
      name: "AI news & models",
      intro: "Penthouse monitors tracking lab releases, compute supply, benchmark shifts, and semiconductor catalysts.",
    },
    {
      number: 11,
      code: "11",
      name: "News & sentiment",
      intro: "Headline parsers and crowd-tone meters built to separate genuine catalysts from recycled chatter.",
    },
    {
      number: 10,
      code: "10",
      name: "Macro",
      intro: "Rate-path trackers, sovereign yield curves, inflation prints, and central bank tone analyzers.",
    },
    {
      number: 9,
      code: "09",
      name: "Forex & gold",
      intro: "Currency session desks, carry spreads, and bullion flow scanners tuned around London and New York fixes.",
    },
    {
      number: 8,
      code: "08",
      name: "Crypto",
      intro: "Round-the-clock funding rate watchers, basis trackers, and liquidity monitors across digital asset venues.",
    },
    {
      number: 7,
      code: "07",
      name: "Stocks",
      intro: "Single-name equity desks covering filings, sector rotations, earnings revisions, and opening auctions.",
    },
    {
      number: 6,
      code: "06",
      name: "Technical setups",
      intro: "Chart-structure engines watching range breaks, mean-reversion bands, volume shelves, and failed auctions.",
    },
    {
      number: 5,
      code: "05",
      name: "Options",
      intro: "Volatility-surface scouts, skew monitors, and defined-risk spread builders for listed derivatives.",
    },
    {
      number: 4,
      code: "04",
      name: "Prediction markets",
      intro: "Event-contract desks pricing policy outcomes, scheduled releases, and cross-venue probability gaps.",
    },
    {
      number: 3,
      code: "03",
      name: "Risk & journals",
      intro: "Guardrail auditors, drawdown sentinels, and post-session debrief loggers keeping book exposure honest.",
    },
    {
      number: 2,
      code: "02",
      name: "Backtesting",
      intro: "Historical replay engines, walk-forward stress benches, and slippage simulators for testing ideas safely.",
    },
    {
      number: 1,
      code: "01",
      name: "Full trading desks",
      intro: "Lobby-level multi-module desks pairing research, sizing, execution, and end-of-day reconciliation.",
    },
  ];

  const FLOOR_MAP = Object.fromEntries(FLOORS.map((f) => [f.number, f]));

  const BOTS = [
    // Floor 12: AI news & models
    {
      id: "bench-lantern",
      floor: 12,
      name: "BenchLantern",
      summary: "Summarizes new model release cards and maps compute implications to hardware supply names.",
      mode: "Research only",
      markets: "AI labs, chipmakers, cloud infrastructure",
      deskNotes: "Every morning BenchLantern parses public release notes, inference pricing sheets, and academic preprints into a structured impact brief. It scores whether a capability jump changes demand for accelerators, memory bandwidth, or power capacity before the equity open.",
      neverDoes: "Never connects to a brokerage account or emits buy/sell order tickets.",
      motif: "layers",
    },
    {
      id: "wafer-pulse",
      floor: 12,
      name: "WaferPulse",
      summary: "Tracks foundry lead times, packaging bottlenecks, and server-rack shipment chatter across Asia.",
      mode: "Research only",
      markets: "Semiconductors, foundries, optical interconnects",
      deskNotes: "WaferPulse cross-references regional customs tallies with quarterly supplier commentary to spot tightening substrate or cooling capacity weeks early. Notes arrive tagged by ticker exposure and confidence tier.",
      neverDoes: "Never extrapolates single unverified social posts into high-conviction alerts.",
      motif: "grid",
    },
    {
      id: "token-margin-sim",
      floor: 12,
      name: "TokenMargin Sim",
      summary: "Paper-trades cloud software pairs whenever major model API price cuts compress or expand margins.",
      mode: "Paper trading",
      markets: "Enterprise SaaS, AI infrastructure equities",
      deskNotes: "Built to test a simple thesis: when inference costs fall sharply, workflow apps with fixed seat pricing gain gross margin while pure compute resellers face pressure. Runs a simulated long/short basket with realistic borrow assumptions.",
      neverDoes: "Never deploys live capital or changes pair weights mid-session.",
      motif: "bars",
    },
    {
      id: "compute-beacon",
      floor: 12,
      name: "ComputeBeacon",
      summary: "Drafts pre-market theme baskets around data-center power deals and waits for your sign-off.",
      mode: "You approve",
      markets: "Utilities, grid equipment, data-center REITs",
      deskNotes: "When an announced hyperscale power agreement shifts regional load forecasts, ComputeBeacon sizes a capped three-name basket and presents entry bands alongside historical correlation checks. Nothing routes until you click approve.",
      neverDoes: "Never enters an order without explicit per-ticket approval and a hard stop.",
      motif: "pulse",
    },

    // Floor 11: News & sentiment
    {
      id: "wire-sifter",
      floor: 11,
      name: "WireSifter",
      summary: "Deduplicates breaking corporate headlines and ranks novelty against the prior ninety days.",
      mode: "Research only",
      markets: "US & European equities, credit wires",
      deskNotes: "Most breaking feeds repeat the same press release twelve times with louder adjectives. WireSifter clusters duplicate dispatches within seconds, highlights what actually changed in guidance or leadership, and logs clean timestamps.",
      neverDoes: "Never scores clickbait syndication blogs as primary regulatory news.",
      motif: "radar",
    },
    {
      id: "call-cadence",
      floor: 11,
      name: "CallCadence",
      summary: "Measures executive tone shifts between prepared remarks and analyst Q&A on earnings calls.",
      mode: "Research only",
      markets: "Large-cap and mid-cap listed equities",
      deskNotes: "Rather than chasing simple positive or negative word lists, CallCadence compares hedging phrases, answer length, and topic deflections against the same management team's previous four transcripts.",
      neverDoes: "Never initiates trades during live conference calls or thin after-hours books.",
      motif: "wave",
    },
    {
      id: "crowd-barometer",
      floor: 11,
      name: "CrowdBarometer",
      summary: "Paper-tests contrarian fades when retail message velocity hits three-sigma extremes.",
      mode: "Paper trading",
      markets: "High-beta stocks, thematic ETFs",
      deskNotes: "CrowdBarometer tracks abnormal posting bursts paired with widening intraday range to see when hype runs out of fresh buyers. Every simulated entry records slippage, borrow availability, and next-day follow-through.",
      neverDoes: "Never shorts halted tickers or low-float names with hard-to-borrow flags.",
      motif: "gauge",
    },
    {
      id: "catalyst-clerk",
      floor: 11,
      name: "CatalystClerk",
      summary: "Prepares event-response orders for unscheduled FDA, antitrust, or contract filings awaiting review.",
      mode: "You approve",
      markets: "Biotech, defense, regulated industrials",
      deskNotes: "When an official filing drops outside regular commentary windows, CatalystClerk extracts the key clause, compares implied move to realized history, and stages a limit-only ticket for manual confirmation.",
      neverDoes: "Never sends market orders into post-headline liquidity vacuums.",
      motif: "bell",
    },

    // Floor 10: Macro
    {
      id: "yield-compass",
      floor: 10,
      name: "YieldCompass",
      summary: "Maps sovereign curve steepening regimes against historical sector leadership shifts.",
      mode: "Research only",
      markets: "US Treasuries, Bunds, JGBs, equity sectors",
      deskNotes: "YieldCompass tracks two-year through thirty-year curve slopes daily and annotates whether moves are driven by growth expectations or inflation breakevens. Produces a concise Monday regime memo.",
      neverDoes: "Never forecasts central bank cuts without showing market-implied odds.",
      motif: "compass",
    },
    {
      id: "minutes-reader",
      floor: 10,
      name: "MinutesReader",
      summary: "Diffs central bank policy statements line by line to flag subtle hawkish or dovish edits.",
      mode: "Research only",
      markets: "Rates futures, G10 sovereign bonds",
      deskNotes: "MinutesReader aligns every new statement against the previous meeting's text, calling out added qualifiers around labor slack, services inflation, or balance-sheet pace within thirty seconds of release.",
      neverDoes: "Never places automated rate-futures bets on headline release spikes.",
      motif: "layers",
    },
    {
      id: "cpi-bridge-paper",
      floor: 10,
      name: "CPI Bridge",
      summary: "Runs paper-traded Treasury and breakeven spreads around monthly inflation and payroll prints.",
      mode: "Paper trading",
      markets: "SOFR futures, TIPS ETFs, Treasury futures",
      deskNotes: "Designed to rehearse macro-event discipline before risking real margin. Logs planned scenario branches ahead of each 08:30 ET release and grades how cleanly the rulebook handled surprise revisions.",
      neverDoes: "Never widens simulated risk limits after a losing release day.",
      motif: "bars",
    },
    {
      id: "regime-steward",
      floor: 10,
      name: "RegimeSteward",
      summary: "Proposes monthly cross-asset weight tilts across bonds, commodities, and equities for sign-off.",
      mode: "You approve",
      markets: "Broad index ETFs, gold, sovereign bond ETFs",
      deskNotes: "On the final business day of each month, RegimeSteward recalculates volatility-adjusted trend scores and drafts a tax-aware rebalance blotter. You review turnover and approve or trim individual legs.",
      neverDoes: "Never triggers intra-month churn or exceeds the preset cash buffer.",
      motif: "scales",
    },

    // Floor 09: Forex & gold
    {
      id: "london-fix-watch",
      floor: 9,
      name: "LondonFix Watch",
      summary: "Tracks pre-fix order-flow drift and bullion spread behavior into the London benchmarks.",
      mode: "Research only",
      markets: "Spot gold, silver, EUR/USD, GBP/USD",
      deskNotes: "LondonFix Watch charts rolling thirty-day seasonal flow patterns around major currency and metals fixing windows, showing when month-end rebalancing distorts intraday trend signals.",
      neverDoes: "Never chases thin Sunday-open gaps or unquoted holiday sessions.",
      motif: "clock",
    },
    {
      id: "carry-ledger",
      floor: 9,
      name: "CarryLedger",
      summary: "Paper-trades G10 interest-rate carry pairs filtered by realized FX volatility ceilings.",
      mode: "Paper trading",
      markets: "G10 spot FX pairs, currency futures",
      deskNotes: "Carry trades look calm until volatility spikes. CarryLedger tracks forward points against implied FX vol, automatically pausing simulated carry exposure whenever cross-currency stress indicators breach threshold.",
      neverDoes: "Never holds unhedged emerging-market pegs or overnight leverage above 2x.",
      motif: "scales",
    },
    {
      id: "bullion-anchor",
      floor: 9,
      name: "BullionAnchor",
      summary: "Stages gold pullback entries aligned with real-yield dips and waits for desk approval.",
      mode: "You approve",
      markets: "Gold futures, physical gold ETFs, USD index",
      deskNotes: "BullionAnchor watches ten-year real yields alongside London vault flows. When gold pulls back into a multi-week value pocket while real yields soften, it drafts a bracket order with clear invalidation.",
      neverDoes: "Never averages down into a broken weekly support shelf.",
      motif: "diamond",
    },
    {
      id: "session-bridge-fx",
      floor: 9,
      name: "SessionBridge FX",
      summary: "Executes capped Tokyo-to-London range breakouts with automated spread and news cutoffs.",
      mode: "Trades on its own",
      markets: "USD/JPY, EUR/USD, AUD/USD",
      deskNotes: "SessionBridge FX measures the overnight Asian box, checks that broker spreads are tight and no tier-one calendar event sits within forty-five minutes, and runs strict R-multiple brackets autonomously.",
      neverDoes: "Never opens fresh positions inside high-impact central bank windows.",
      motif: "arrows",
    },

    // Floor 08: Crypto
    {
      id: "basis-harbor",
      floor: 8,
      name: "BasisHarbor",
      summary: "Monitors perpetual funding rates and quarterly futures basis across major digital venues.",
      mode: "Research only",
      markets: "BTC, ETH, major L1 spot and perpetuals",
      deskNotes: "BasisHarbor displays annualized cash-and-carry yields alongside open-interest concentration so you can tell whether positive funding reflects healthy hedging demand or crowded retail leverage.",
      neverDoes: "Never routes transfers across unverified bridges or illiquid micro-cap pools.",
      motif: "wave",
    },
    {
      id: "stable-flow-sim",
      floor: 8,
      name: "StableFlow Sim",
      summary: "Paper-trades spot rotation baskets triggered by net exchange inflows and liquidity depth.",
      mode: "Paper trading",
      markets: "Top-10 liquid digital assets, stablecoin pairs",
      deskNotes: "Built to evaluate whether on-chain settlement velocity adds real edge beyond simple momentum. Logs simulated fills at second-level order-book depth rather than optimistic midpoint prints.",
      neverDoes: "Never models zero-fee fills or ignores weekend order-book thinning.",
      motif: "grid",
    },
    {
      id: "funding-harvest",
      floor: 8,
      name: "FundingHarvest",
      summary: "Constructs delta-neutral spot-versus-perp carry tickets for manual margin approval.",
      mode: "You approve",
      markets: "BTC & ETH spot-perpetual spreads",
      deskNotes: "When annualized perpetual funding clears a set hurdle after exchange fees, FundingHarvest calculates matched spot and short-perp quantities, estimates liquidation buffers, and requests sign-off before execution.",
      neverDoes: "Never lets net delta drift beyond tolerance without alerting the desk.",
      motif: "shield",
    },
    {
      id: "rebalance-grid-8",
      floor: 8,
      name: "GridSloop",
      summary: "Autonomously rebalances a tight spot-only inventory band on liquid major pairs.",
      mode: "Trades on its own",
      markets: "BTC/USD, ETH/USD spot books",
      deskNotes: "GridSloop keeps half the allocation in cash and half in spot inventory, trimming small lots into strength and replenishing into dips inside a defined band while respecting a daily turnover cap.",
      neverDoes: "Never uses borrowed margin, perpetual leverage, or stop-less martingale sizing.",
      motif: "grid",
    },

    // Floor 07: Stocks
    {
      id: "filing-lantern",
      floor: 7,
      name: "FilingLantern",
      summary: "Reads 10-K footnote edits, insider Form 4 clusters, and buyback authorization updates.",
      mode: "Research only",
      markets: "US listed equities, ADRs",
      deskNotes: "FilingLantern compares each new quarterly filing directly against the prior quarter to highlight altered revenue-recognition phrasing, fresh customer concentration, or debt covenant adjustments.",
      neverDoes: "Never issues price targets or automated order instructions.",
      motif: "layers",
    },
    {
      id: "open-auction-sim",
      floor: 7,
      name: "OpenAuction Sim",
      summary: "Paper-trades opening imbalance reversals across liquid large-cap stocks every morning.",
      mode: "Paper trading",
      markets: "S&P 500 constituents, major sector ETFs",
      deskNotes: "Focuses on the first twenty minutes after the opening bell when overnight index imbalances unwind. Records simulated fill quality against auction prints and tracks win rate by volatility bucket.",
      neverDoes: "Never holds simulated intraday fades past the midday lunch cut-off.",
      motif: "clock",
    },
    {
      id: "earnings-drift",
      floor: 7,
      name: "DriftPilot",
      summary: "Stages post-earnings continuation entries after guidance raises for one-click confirmation.",
      mode: "You approve",
      markets: "US mid-cap and large-cap equities",
      deskNotes: "DriftPilot waits until the day-one reaction settles, checks that volume exceeded three times average and closing range stayed in the top quartile, then prepares a sized swing ticket for approval.",
      neverDoes: "Never buys ahead of an unannounced earnings release.",
      motif: "bars",
    },
    {
      id: "pair-spindle",
      floor: 7,
      name: "PairSpindle",
      summary: "Autonomously runs market-neutral sector pairs with hard beta and earnings exclusions.",
      mode: "Trades on its own",
      markets: "Liquid US industrial, bank, and rail equities",
      deskNotes: "PairSpindle monitors cointegrated industry twins and enters small mean-reversion spreads when relative valuation stretches without company-specific news. Automatically flattens five days before either leg reports.",
      neverDoes: "Never holds a pair through scheduled earnings or M&A announcements.",
      motif: "arrows",
    },

    // Floor 06: Technical setups
    {
      id: "shelf-scout",
      floor: 6,
      name: "ShelfScout",
      summary: "Maps multi-week volume shelves, anchored VWAP bands, and clean consolidation boxes.",
      mode: "Research only",
      markets: "Index futures, liquid equities, commodities",
      deskNotes: "ShelfScout replaces hand-drawn clutter with a crisp daily watchlist of assets coiling near high-volume nodes. Each note explains why the level matters and where the structure invalidates.",
      neverDoes: "Never stacks ten redundant oscillators onto the same chart note.",
      motif: "compass",
    },
    {
      id: "band-reverter-sim",
      floor: 6,
      name: "BandReverter",
      summary: "Paper-trades two-day oversold pullbacks inside confirmed higher-timeframe uptrends.",
      mode: "Paper trading",
      markets: "Broad index ETFs, sector leaders",
      deskNotes: "BandReverter tests a classic swing rhythm: only look for short-term exhaustion dips when the 200-day slope is rising and breadth remains constructive. Tracks MAE/MFE on every paper trade.",
      neverDoes: "Never catches falling knives below a declining long-term average.",
      motif: "wave",
    },
    {
      id: "breakout-steward",
      floor: 6,
      name: "BreakoutSteward",
      summary: "Queues base-breakout limit orders with ATR-scaled stops for operator sign-off.",
      mode: "You approve",
      markets: "Growth equities, commodity ETFs, FX majors",
      deskNotes: "When price clears a multi-week contraction box on expanding pace, BreakoutSteward calculates exact share size from your fixed-dollar risk rule and waits for a manual green light.",
      neverDoes: "Never chases entries more than 0.6 ATR above the breakout pivot.",
      motif: "pulse",
    },
    {
      id: "orb-clockwork",
      floor: 6,
      name: "ORB Clockwork",
      summary: "Trades opening-range breakouts autonomously on liquid index futures with strict daily caps.",
      mode: "Trades on its own",
      markets: "E-mini index futures, micro index futures",
      deskNotes: "ORB Clockwork marks the opening fifteen-minute range, takes at most two directional attempts per session, trails stops to breakeven at 1R, and shuts itself down cleanly if daily loss hits its ceiling.",
      neverDoes: "Never overrides its daily max-loss kill switch or holds past the close.",
      motif: "clock",
    },

    // Floor 05: Options
    {
      id: "skew-atlas",
      floor: 5,
      name: "SkewAtlas",
      summary: "Charts term-structure kinks, put-call skew percentiles, and event-vol pricing across chains.",
      mode: "Research only",
      markets: "Index options, liquid single-stock options",
      deskNotes: "SkewAtlas strips out headline implied volatility noise to show whether front-month options are rich relative to back months and realized variance. Flags unusual calendar dislocations each morning.",
      neverDoes: "Never recommends naked short-gamma positions on binary events.",
      motif: "radar",
    },
    {
      id: "iron-bench-sim",
      floor: 5,
      name: "IronBench Sim",
      summary: "Paper-trades defined-risk index condors and butterflies across changing VIX regimes.",
      mode: "Paper trading",
      markets: "SPX, NDX, RUT index options",
      deskNotes: "IronBench Sim measures how wing width, target days-to-expiration, and profit-taking thresholds hold up across calm and choppy months using realistic bid-ask slippage rather than mid-price fills.",
      neverDoes: "Never models undefined-risk legs or skips assignment-risk checks.",
      motif: "diamond",
    },
    {
      id: "collar-wright",
      floor: 5,
      name: "CollarWright",
      summary: "Designs zero-cost protective collars and covered-call rolls for portfolio sign-off.",
      mode: "You approve",
      markets: "Equity holdings with liquid monthly options",
      deskNotes: "CollarWright inspects concentrated stock positions, proposes protective puts financed by out-of-the-money calls, and displays payoff diagrams across downside shocks before you approve any leg.",
      neverDoes: "Never sells calls into an upcoming ex-dividend capture trap without warning.",
      motif: "shield",
    },
    {
      id: "theta-loom",
      floor: 5,
      name: "ThetaLoom",
      summary: "Manages defined-risk index credit spreads autonomously with delta-band auto-rolls.",
      mode: "Trades on its own",
      markets: "Broad index ETF options",
      deskNotes: "ThetaLoom enters small 45-DTE defined-risk vertical spreads when implied vol sits above its 40th percentile, closes automatically at 50% max profit or 21 DTE, and caps total portfolio gamma.",
      neverDoes: "Never opens uncovered short options or widens wing risk on a roll.",
      motif: "scales",
    },

    // Floor 04: Prediction markets
    {
      id: "odds-cartographer",
      floor: 4,
      name: "OddsCartographer",
      summary: "Compares event-contract probabilities against futures curves, polls, and base-rate tables.",
      mode: "Research only",
      markets: "Macro, policy, and weather event contracts",
      deskNotes: "OddsCartographer puts market-implied probabilities side by side with historical base rates and related futures pricing so analysts can spot where narrative headlines temporarily skew contract odds.",
      neverDoes: "Never trades thin novelty markets with ambiguous settlement rules.",
      motif: "compass",
    },
    {
      id: "resolution-auditor",
      floor: 4,
      name: "ResolutionAuditor",
      summary: "Reads contract settlement clauses and flags edge cases before capital is committed.",
      mode: "Research only",
      markets: "Regulated event exchanges, binary contracts",
      deskNotes: "Many costly event-market errors stem from misreading exact resolution sources or cut-off time zones. ResolutionAuditor highlights wording ambiguities, revision rules, and primary data links in plain English.",
      neverDoes: "Never treats summary titles as legally binding settlement criteria.",
      motif: "shield",
    },
    {
      id: "parity-scout-sim",
      floor: 4,
      name: "ParityScout Sim",
      summary: "Paper-trades mutually exclusive outcome bundles when summed probabilities drift off parity.",
      mode: "Paper trading",
      markets: "Multi-outcome macro and schedule ladders",
      deskNotes: "When a ladder of mutually exclusive brackets sums noticeably above or below 100% after fees, ParityScout Sim records hypothetical arbitrage capture and tracks how quickly order-book liquidity absorbs the gap.",
      neverDoes: "Never assumes instant fill across both legs without depth verification.",
      motif: "bars",
    },
    {
      id: "calendar-prob",
      floor: 4,
      name: "CalendarProb",
      summary: "Stages bounded event-contract hedges ahead of scheduled economic releases for review.",
      mode: "You approve",
      markets: "CPI, payrolls, and rate-decision contracts",
      deskNotes: "CalendarProb translates an existing portfolio exposure into a small binary hedge ticket, calculating exact payout ratios and fee drag so you can approve or skip with clear payoff math.",
      neverDoes: "Never commits more than the preset per-event loss cap.",
      motif: "bell",
    },

    // Floor 03: Risk & journals
    {
      id: "drawdown-warden",
      floor: 3,
      name: "DrawdownWarden",
      summary: "Tracks live peak-to-trough drawdown, correlation spikes, and gross exposure across desks.",
      mode: "Research only",
      markets: "Multi-asset portfolios, cross-desk books",
      deskNotes: "DrawdownWarden aggregates every open ticket into one calm risk dashboard, highlighting hidden sector overlap and warning when portfolio volatility drifts above your stated comfort band.",
      neverDoes: "Never hides unrealized losses or suppresses breach notifications.",
      motif: "shield",
    },
    {
      id: "journal-scribe",
      floor: 3,
      name: "JournalScribe",
      summary: "Turns filled tickets into structured post-trade debrief cards tagged by setup and discipline.",
      mode: "Research only",
      markets: "All traded asset classes",
      deskNotes: "After the closing bell, JournalScribe pairs each execution timestamp with entry context, stop adherence, and holding duration, then asks two sharp review questions so lessons actually stick.",
      neverDoes: "Never edits historical execution prices or deletes losing sessions.",
      motif: "layers",
    },
    {
      id: "tilt-mirror-sim",
      floor: 3,
      name: "TiltMirror",
      summary: "Runs shadow risk-sizing comparisons showing how fixed-fraction rules beat emotional sizing.",
      mode: "Paper trading",
      markets: "Personal trade logs, paper & live books",
      deskNotes: "TiltMirror replays your own trade entries in parallel using strict constant-R position sizing, making it immediately obvious whether P&L swings came from edge quality or oversized revenge bets.",
      neverDoes: "Never alters live order sizes without going through an approved risk policy.",
      motif: "gauge",
    },
    {
      id: "hedge-usher",
      floor: 3,
      name: "HedgeUsher",
      summary: "Prepares beta-trim or tail-hedge orders whenever overnight gap risk exceeds desk limits.",
      mode: "You approve",
      markets: "Index futures, inverse ETFs, volatility hedges",
      deskNotes: "Thirty minutes before the cash close, HedgeUsher checks aggregate portfolio beta against weekend event calendars and drafts a proportional trim ticket ready for one-click approval.",
      neverDoes: "Never liquidates core positions silently without operator confirmation.",
      motif: "bell",
    },

    // Floor 02: Backtesting
    {
      id: "walk-forward-kiln",
      floor: 2,
      name: "WalkForward Kiln",
      summary: "Splits strategy histories into rolling out-of-sample windows to expose overfit parameters.",
      mode: "Research only",
      markets: "Equities, futures, FX historical datasets",
      deskNotes: "WalkForward Kiln refuses to show a single cherry-picked equity curve. Instead it renders parameter-stability heatmaps and out-of-sample decay curves so fragile rules fail in the lab rather than live.",
      neverDoes: "Never allows future-bar lookahead or survivorship-biased index lists.",
      motif: "grid",
    },
    {
      id: "slippage-anvil",
      floor: 2,
      name: "SlippageAnvil",
      summary: "Stress-tests strategy fills under doubled spreads, partial fills, and delayed execution.",
      mode: "Research only",
      markets: "Intraday equities, futures, crypto books",
      deskNotes: "Many great backtests vanish once real spread crossing and latency arrive. SlippageAnvil injects randomized adverse fills and fee tiers to find the exact friction level where edge breaks even.",
      neverDoes: "Never grades a strategy solely on theoretical midpoint execution.",
      motif: "gauge",
    },
    {
      id: "shadow-replay",
      floor: 2,
      name: "ShadowReplay",
      summary: "Runs candidate rules live on real-time market feeds in a sandboxed paper ledger.",
      mode: "Paper trading",
      markets: "Multi-asset live tick streams",
      deskNotes: "ShadowReplay bridges historical tests and live deployment by running a rulebook untouched for thirty trading days on live quotes, comparing actual paper slippage against backtest assumptions.",
      neverDoes: "Never promotes a sandbox strategy to live routing automatically.",
      motif: "pulse",
    },
    {
      id: "regime-matrix-sim",
      floor: 2,
      name: "RegimeMatrix",
      summary: "Paper-replays portfolios across historical crash, inflation, and sideways market decades.",
      mode: "Paper trading",
      markets: "Long-horizon multi-asset allocations",
      deskNotes: "RegimeMatrix isolates how a strategy behaves during stagflation spikes, sudden liquidity crunches, and low-volatility grinds, surfacing the exact environment most likely to test operator patience.",
      neverDoes: "Never masks multi-year underwater periods behind annualized averages.",
      motif: "bars",
    },

    // Floor 01: Full trading desks
    {
      id: "granite-swing-desk",
      floor: 1,
      name: "Granite Swing Desk",
      summary: "Combines trend screening, position sizing, and nightly review into a paper-run swing desk.",
      mode: "Paper trading",
      markets: "US equities, sector ETFs, Treasuries",
      deskNotes: "Granite Swing Desk demonstrates a complete end-to-end daily routine in simulation: morning breadth check, midday limit staging, fixed-risk stop placement, and automated evening journal snapshots.",
      neverDoes: "Never transmits orders to live brokers while in paper-desk mode.",
      motif: "layers",
    },
    {
      id: "harbor-multi-desk",
      floor: 1,
      name: "Harbor Multi-Desk",
      summary: "Coordinates equity, gold, and bond sleeves and sends one consolidated daily ticket for approval.",
      mode: "You approve",
      markets: "Equities, gold ETFs, sovereign bonds",
      deskNotes: "Built for operators who want one calm daily decision instead of constant alerts. Harbor nets overlapping signals across three sleeves, checks correlation limits, and awaits a single morning sign-off.",
      neverDoes: "Never trades outside the scheduled daily decision window.",
      motif: "scales",
    },
    {
      id: "meridian-trend-desk",
      floor: 1,
      name: "Meridian Trend Desk",
      summary: "Autonomously runs diversified medium-term trend sleeves with volatility-targeted sizing.",
      mode: "Trades on its own",
      markets: "Equity indices, rates, currencies, metals",
      deskNotes: "Meridian pairs classic multi-horizon trend signals with inverse-volatility position sizing and strict sector exposure ceilings, rebalancing gradually at daily closes to keep turnover low.",
      neverDoes: "Never concentrates more than 12% of risk budget in a single market.",
      motif: "arrows",
    },
    {
      id: "vesper-neutral-desk",
      floor: 1,
      name: "Vesper Neutral Desk",
      summary: "Operates a self-contained market-neutral sleeve with live drawdown circuit breakers.",
      mode: "Trades on its own",
      markets: "Liquid large-cap equity pairs & index hedges",
      deskNotes: "Vesper pairs statistical spread signals with real-time beta neutrality and automated end-of-day reconciliation. Built-in circuit breakers halve exposure after a two-sigma adverse session.",
      neverDoes: "Never disables its gross-leverage cap or holds unhedged directional drift.",
      motif: "diamond",
    },
  ];

  // State
  const state = {
    search: "",
    floor: "all",
    mode: "all",
    savedOnly: false,
    sort: "floor",
    activeLiftFloor: 12,
    savedIds: loadSavedIds(),
    openBotId: null,
  };

  // DOM references
  const els = {
    statTotal: document.getElementById("stat-total"),
    statFloors: document.getElementById("stat-floors"),
    statResearch: document.getElementById("stat-research"),
    statPaper: document.getElementById("stat-paper"),
    liftList: document.getElementById("lift-list"),
    liftIndicator: document.getElementById("lift-active-indicator"),
    headerSearchForm: document.getElementById("header-search-form"),
    headerSearchInput: document.getElementById("header-search-input"),
    filterSearchInput: document.getElementById("filter-search-input"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    savedOnlyToggle: document.getElementById("saved-only-toggle"),
    savedCountBadge: document.getElementById("saved-count-badge"),
    sortSelect: document.getElementById("sort-select"),
    modeChips: document.getElementById("mode-chips"),
    floorChips: document.getElementById("floor-chips"),
    resultCount: document.getElementById("result-count"),
    inlineResetBtn: document.getElementById("inline-reset-btn"),
    directoryContainer: document.getElementById("directory-container"),
    emptyState: document.getElementById("empty-state"),
    emptyClearBtn: document.getElementById("empty-clear-btn"),
    plainTextList: document.getElementById("plain-text-list"),
    copyPlainBtn: document.getElementById("copy-plain-btn"),
    copyStatus: document.getElementById("copy-status"),
    dialog: document.getElementById("desk-dialog"),
    dialogAvatar: document.getElementById("dialog-avatar"),
    dialogFloorLine: document.getElementById("dialog-floor-line"),
    dialogTitle: document.getElementById("desk-dialog-title"),
    dialogModeBadge: document.getElementById("dialog-mode-badge"),
    dialogMarkets: document.getElementById("dialog-markets"),
    dialogSummary: document.getElementById("dialog-summary"),
    dialogNotes: document.getElementById("dialog-notes"),
    dialogNeverDoes: document.getElementById("dialog-never-does"),
    dialogSaveBtn: document.getElementById("dialog-save-btn"),
    dialogSaveLabel: document.getElementById("dialog-save-label"),
  };

  let highlightTimer = null;
  let floorObserver = null;

  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return new Set(parsed.filter((id) => typeof id === "string"));
      }
    } catch {
      // Ignore storage read failures in restricted contexts
    }
    return new Set();
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.savedIds]));
    } catch {
      // Ignore storage write failures
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getModePalette(mode) {
    switch (mode) {
      case "Research only":
        return { bg: "#e7eef3", stroke: "#2c4b62", accent: "#6d90aa" };
      case "Paper trading":
        return { bg: "#f6eedb", stroke: "#724e10", accent: "#c59843" };
      case "You approve":
        return { bg: "#e5f2e9", stroke: "#1f5a38", accent: "#4c966a" };
      default:
        return { bg: "#f5e6e1", stroke: "#83351d", accent: "#c47158" };
    }
  }

  function renderAvatarSvg(bot, size = 34) {
    const p = getModePalette(bot.mode);
    const shapes = {
      layers: `<rect x="6" y="7" width="22" height="5" rx="2" fill="${p.accent}" opacity="0.55"/><rect x="6" y="14.5" width="22" height="5" rx="2" fill="${p.stroke}" opacity="0.82"/><rect x="6" y="22" width="14" height="5" rx="2" fill="${p.stroke}"/>`,
      grid: `<rect x="6" y="6" width="9" height="9" rx="2" fill="${p.stroke}"/><rect x="19" y="6" width="9" height="9" rx="2" fill="${p.accent}" opacity="0.65"/><rect x="6" y="19" width="9" height="9" rx="2" fill="${p.accent}" opacity="0.65"/><rect x="19" y="19" width="9" height="9" rx="2" fill="${p.stroke}" opacity="0.85"/>`,
      bars: `<rect x="6" y="18" width="4.5" height="10" rx="1.5" fill="${p.accent}"/><rect x="12.5" y="12" width="4.5" height="16" rx="1.5" fill="${p.stroke}" opacity="0.75"/><rect x="19" y="7" width="4.5" height="21" rx="1.5" fill="${p.stroke}"/><rect x="25.5" y="15" width="3.5" height="13" rx="1.5" fill="${p.accent}" opacity="0.7"/>`,
      pulse: `<path d="M5 19h5.5l3-9 4.5 14 3.5-8 2.5 3H29" fill="none" stroke="${p.stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="13.5" cy="10" r="2.2" fill="${p.accent}"/>`,
      radar: `<circle cx="17" cy="17" r="11" fill="none" stroke="${p.accent}" stroke-width="1.8" opacity="0.75"/><circle cx="17" cy="17" r="6" fill="none" stroke="${p.stroke}" stroke-width="1.8"/><path d="M17 17l7.5-7.5" stroke="${p.stroke}" stroke-width="2.2" stroke-linecap="round"/><circle cx="17" cy="17" r="2.2" fill="${p.stroke}"/>`,
      wave: `<path d="M5 20c3-7 6-7 9 0s6 7 9 0 4-5 6-2" fill="none" stroke="${p.stroke}" stroke-width="2.3" stroke-linecap="round"/><path d="M5 13c3-4 6-4 9 0s6 4 9 0 4-3 6-1" fill="none" stroke="${p.accent}" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>`,
      gauge: `<path d="M7 23a10 10 0 1 1 20 0" fill="none" stroke="${p.accent}" stroke-width="2.4" stroke-linecap="round"/><path d="M17 22l5.5-7.5" stroke="${p.stroke}" stroke-width="2.3" stroke-linecap="round"/><circle cx="17" cy="22" r="2.5" fill="${p.stroke}"/>`,
      bell: `<path d="M17 7a6.5 6.5 0 0 1 6.5 6.5V19l2.5 3H8l2.5-3v-5.5A6.5 6.5 0 0 1 17 7z" fill="${p.accent}" opacity="0.45" stroke="${p.stroke}" stroke-width="1.9" stroke-linejoin="round"/><path d="M14.5 25a2.5 2.5 0 0 0 5 0" fill="none" stroke="${p.stroke}" stroke-width="2" stroke-linecap="round"/>`,
      compass: `<circle cx="17" cy="17" r="10.5" fill="none" stroke="${p.stroke}" stroke-width="1.8"/><polygon points="17,9 20.2,17 17,25 13.8,17" fill="${p.accent}" opacity="0.75"/><polygon points="17,9 20.2,17 17,17" fill="${p.stroke}"/>`,
      scales: `<path d="M17 7v19M9 11h16M12 26h10" stroke="${p.stroke}" stroke-width="2" stroke-linecap="round"/><path d="M9 11l-3.2 7h6.4L9 11zM25 11l-3.2 7h6.4L25 11z" fill="${p.accent}" opacity="0.75"/>`,
      clock: `<circle cx="17" cy="17" r="10.5" fill="none" stroke="${p.stroke}" stroke-width="1.9"/><path d="M17 11v6.2l4.5 2.6" fill="none" stroke="${p.stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="17" r="1.8" fill="${p.accent}"/>`,
      diamond: `<polygon points="17,5.5 28.5,17 17,28.5 5.5,17" fill="${p.accent}" opacity="0.38" stroke="${p.stroke}" stroke-width="1.9" stroke-linejoin="round"/><polygon points="17,11.5 22.5,17 17,22.5 11.5,17" fill="${p.stroke}"/>`,
      arrows: `<path d="M7 22l7-7 4 4 9-9" fill="none" stroke="${p.stroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M21.5 10H27v5.5" fill="none" stroke="${p.stroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="15" r="2.2" fill="${p.accent}"/>`,
      shield: `<path d="M17 6l9 3.5V17c0 5.2-3.6 8.8-9 11-5.4-2.2-9-5.8-9-11V9.5L17 6z" fill="${p.accent}" opacity="0.35" stroke="${p.stroke}" stroke-width="1.9" stroke-linejoin="round"/><path d="M13.2 17.2l2.6 2.6 5.2-5.4" fill="none" stroke="${p.stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
    };

    const body = shapes[bot.motif] || shapes.layers;
    return `<svg viewBox="0 0 34 34" width="${size}" height="${size}" role="presentation" aria-hidden="true"><rect width="34" height="34" rx="8" fill="${p.bg}"/>${body}</svg>`;
  }

  function renderStats() {
    const total = BOTS.length;
    const floorCount = FLOORS.length;
    const researchCount = BOTS.filter((b) => b.mode === "Research only").length;
    const paperCount = BOTS.filter((b) => b.mode === "Paper trading").length;

    els.statTotal.textContent = String(total);
    els.statFloors.textContent = String(floorCount);
    els.statResearch.textContent = String(researchCount);
    els.statPaper.textContent = String(paperCount);
  }

  function renderLiftPanel() {
    const floorCounts = getFloorCounts(BOTS);
    const itemsHtml = FLOORS.map((floor) => {
      const count = floorCounts[floor.number] || 0;
      const isActive = state.activeLiftFloor === floor.number;
      return `
        <li>
          <button
            type="button"
            class="lift-btn${isActive ? " is-active" : ""}"
            data-lift-floor="${floor.number}"
            aria-label="Go to floor ${floor.code}: ${escapeHtml(floor.name)} (${count} bots)"
          >
            <span class="lift-num">${floor.code}</span>
            <span class="lift-name">${escapeHtml(floor.name)}</span>
            <span class="lift-count">${count}</span>
          </button>
        </li>
      `;
    }).join("");

    els.liftList.innerHTML = itemsHtml;
    els.liftIndicator.textContent = String(state.activeLiftFloor).padStart(2, "0");
  }

  function updateLiftActiveVisual(floorNumber) {
    state.activeLiftFloor = floorNumber;
    els.liftIndicator.textContent = String(floorNumber).padStart(2, "0");
    const buttons = els.liftList.querySelectorAll(".lift-btn");
    for (const btn of buttons) {
      const num = Number(btn.getAttribute("data-lift-floor"));
      btn.classList.toggle("is-active", num === floorNumber);
    }
  }

  function getFloorCounts(list) {
    const counts = {};
    for (const floor of FLOORS) counts[floor.number] = 0;
    for (const bot of list) {
      counts[bot.floor] = (counts[bot.floor] || 0) + 1;
    }
    return counts;
  }

  function getModeCounts(list) {
    const counts = {};
    for (const m of MODES) counts[m.id] = 0;
    for (const bot of list) {
      counts[bot.mode] = (counts[bot.mode] || 0) + 1;
    }
    return counts;
  }

  function matchesSearch(bot, query) {
    if (!query) return true;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const floor = FLOOR_MAP[bot.floor];
    const haystack = [
      bot.name,
      bot.summary,
      bot.mode,
      bot.markets,
      bot.deskNotes,
      bot.neverDoes,
      floor ? `${floor.code} ${floor.name}` : "",
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function getFilteredBots({ ignoreFloor = false, ignoreMode = false } = {}) {
    return BOTS.filter((bot) => {
      if (!ignoreFloor && state.floor !== "all" && bot.floor !== Number(state.floor)) {
        return false;
      }
      if (!ignoreMode && state.mode !== "all" && bot.mode !== state.mode) {
        return false;
      }
      if (state.savedOnly && !state.savedIds.has(bot.id)) {
        return false;
      }
      if (!matchesSearch(bot, state.search)) {
        return false;
      }
      return true;
    });
  }

  function renderFilterChips() {
    // Compute contextual counts so each filter chip tells the user how many bots match under the other active filters
    const forModeCounts = getFilteredBots({ ignoreMode: true });
    const modeCounts = getModeCounts(forModeCounts);

    const modeChipsHtml = [
      `<button type="button" class="filter-chip" data-mode="all" aria-pressed="${state.mode === "all"}">
        <span>Any mode</span>
        <span class="chip-count">${forModeCounts.length}</span>
      </button>`,
      ...MODES.map((m) => {
        const pressed = state.mode === m.id;
        return `<button type="button" class="filter-chip" data-mode="${escapeHtml(m.id)}" aria-pressed="${pressed}">
          <span>${escapeHtml(m.id)}</span>
          <span class="chip-count">${modeCounts[m.id]}</span>
        </button>`;
      }),
    ].join("");
    els.modeChips.innerHTML = modeChipsHtml;

    const forFloorCounts = getFilteredBots({ ignoreFloor: true });
    const floorCounts = getFloorCounts(forFloorCounts);

    const floorChipsHtml = [
      `<button type="button" class="filter-chip" data-floor="all" aria-pressed="${state.floor === "all"}">
        <span>All</span>
        <span class="chip-count">${forFloorCounts.length}</span>
      </button>`,
      ...FLOORS.map((f) => {
        const pressed = String(state.floor) === String(f.number);
        return `<button type="button" class="filter-chip" data-floor="${f.number}" aria-pressed="${pressed}">
          <span class="filter-chip-num">${f.code}</span>
          <span>${escapeHtml(f.name)}</span>
          <span class="chip-count">${floorCounts[f.number]}</span>
        </button>`;
      }),
    ].join("");
    els.floorChips.innerHTML = floorChipsHtml;
  }

  function renderBotCard(bot) {
    const floor = FLOOR_MAP[bot.floor];
    const modeSlug = MODE_META[bot.mode].slug;
    const isSaved = state.savedIds.has(bot.id);
    const saveLabel = isSaved ? `Remove ${bot.name} from saved desks` : `Save ${bot.name}`;

    return `
      <article class="bot-card" data-bot-id="${escapeHtml(bot.id)}">
        <div class="bot-card-top">
          <div class="bot-card-id">
            <div class="bot-avatar" aria-hidden="true">${renderAvatarSvg(bot, 36)}</div>
            <div class="bot-name-group">
              <h3 class="bot-name">${escapeHtml(bot.name)}</h3>
              <span class="bot-floor-tag">FL ${floor.code} · ${escapeHtml(floor.name)}</span>
            </div>
          </div>
          <button
            type="button"
            class="save-btn"
            data-save-bot="${escapeHtml(bot.id)}"
            aria-pressed="${isSaved}"
            aria-label="${escapeHtml(saveLabel)}"
            title="${isSaved ? "Saved" : "Save desk"}"
          >
            <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
              <path d="M3.5 2.5h9v11.5L8 10.75 3.5 14V2.5z"/>
            </svg>
          </button>
        </div>

        <p class="bot-summary">${escapeHtml(bot.summary)}</p>

        <div class="bot-meta">
          <span class="mode-badge mode-badge--${modeSlug}">${escapeHtml(bot.mode)}</span>
        </div>

        <p class="bot-markets">
          <span class="bot-markets-label">Markets</span>
          <span class="bot-markets-text">${escapeHtml(bot.markets)}</span>
        </p>

        <div class="bot-card-actions">
          <button type="button" class="desk-btn" data-open-desk="${escapeHtml(bot.id)}">
            <span>See its desk</span>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 3.5L10.5 8 6 12.5"/>
            </svg>
          </button>
        </div>
      </article>
    `;
  }

  function hasActiveFilters() {
    return (
      state.search.trim() !== "" ||
      state.floor !== "all" ||
      state.mode !== "all" ||
      state.savedOnly
    );
  }

  function renderDirectory() {
    const filtered = getFilteredBots();

    // Update header/filter sync controls
    els.savedCountBadge.textContent = String(state.savedIds.size);
    els.savedOnlyToggle.setAttribute("aria-pressed", String(state.savedOnly));
    els.searchClearBtn.hidden = state.search.length === 0;
    els.inlineResetBtn.hidden = !hasActiveFilters();

    const activeFloorObj = state.floor !== "all" ? FLOOR_MAP[Number(state.floor)] : null;
    const contextParts = [];
    if (activeFloorObj) contextParts.push(`Floor ${activeFloorObj.code}`);
    if (state.mode !== "all") contextParts.push(state.mode);
    if (state.savedOnly) contextParts.push("Saved only");
    if (state.search.trim()) contextParts.push(`“${state.search.trim()}”`);

    const suffix = contextParts.length ? ` · ${contextParts.join(" / ")}` : "";
    els.resultCount.textContent = `Showing ${filtered.length} of ${BOTS.length} bots${suffix}`;

    renderFilterChips();

    if (floorObserver) {
      floorObserver.disconnect();
      floorObserver = null;
    }

    if (filtered.length === 0) {
      els.directoryContainer.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;

    if (state.sort === "floor") {
      const grouped = new Map();
      for (const floor of FLOORS) grouped.set(floor.number, []);
      for (const bot of filtered) {
        grouped.get(bot.floor).push(bot);
      }

      const sectionsHtml = FLOORS.map((floor) => {
        const floorBots = grouped.get(floor.number);
        if (!floorBots || floorBots.length === 0) return "";
        const labelCount = `${floorBots.length} ${floorBots.length === 1 ? "bot" : "bots"}`;
        return `
          <section class="floor-section" id="floor-${floor.code}" data-floor-section="${floor.number}" aria-labelledby="floor-title-${floor.code}">
            <header class="floor-header">
              <div class="floor-heading-row">
                <span class="floor-plate">FL ${floor.code}</span>
                <h2 class="floor-title" id="floor-title-${floor.code}">${escapeHtml(floor.name)}</h2>
                <span class="floor-count">${labelCount}</span>
              </div>
              <p class="floor-intro">${escapeHtml(floor.intro)}</p>
            </header>
            <div class="bot-grid">
              ${floorBots.map(renderBotCard).join("")}
            </div>
          </section>
        `;
      }).join("");

      els.directoryContainer.innerHTML = sectionsHtml;
      attachFloorObserver();
      return;
    }

    if (state.sort === "name") {
      const sorted = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      els.directoryContainer.innerHTML = `
        <section class="flat-section" aria-label="Bots sorted alphabetically">
          <div class="sort-view-header">
            <h2 class="sort-view-title">All matching bots — A to Z</h2>
            <span class="floor-count">${sorted.length} ${sorted.length === 1 ? "bot" : "bots"}</span>
          </div>
          <div class="bot-grid">
            ${sorted.map(renderBotCard).join("")}
          </div>
        </section>
      `;
      return;
    }

    // Sort by mode: group cleanly in operating-mode order
    const modeGroupsHtml = MODES.map((m) => {
      const groupBots = filtered
        .filter((b) => b.mode === m.id)
        .sort((a, b) => b.floor - a.floor || a.name.localeCompare(b.name));
      if (groupBots.length === 0) return "";
      return `
        <section class="floor-section" aria-label="${escapeHtml(m.id)} bots">
          <header class="floor-header">
            <div class="floor-heading-row">
              <span class="mode-badge mode-badge--${m.slug}">${escapeHtml(m.id)}</span>
              <span class="floor-count">${groupBots.length} ${groupBots.length === 1 ? "bot" : "bots"}</span>
            </div>
          </header>
          <div class="bot-grid">
            ${groupBots.map(renderBotCard).join("")}
          </div>
        </section>
      `;
    }).join("");

    els.directoryContainer.innerHTML = modeGroupsHtml;
  }

  function attachFloorObserver() {
    if (!("IntersectionObserver" in window)) return;
    const sections = els.directoryContainer.querySelectorAll(".floor-section[data-floor-section]");
    if (sections.length === 0) return;

    floorObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const floorNum = Number(visible[0].target.getAttribute("data-floor-section"));
          if (!Number.isNaN(floorNum)) {
            updateLiftActiveVisual(floorNum);
          }
        }
      },
      { rootMargin: "-180px 0px -65% 0px", threshold: 0 }
    );

    for (const sec of sections) {
      floorObserver.observe(sec);
    }
  }

  function jumpToFloor(floorNumber) {
    // Ensure the target floor section is rendered when taking the lift
    let needsRender = false;
    if (state.sort !== "floor") {
      state.sort = "floor";
      els.sortSelect.value = "floor";
      needsRender = true;
    }
    if (state.floor !== "all" && Number(state.floor) !== floorNumber) {
      state.floor = "all";
      needsRender = true;
    }

    // If current filters hide every bot on that floor, clear search/mode/saved so the lift never lands on a missing floor
    const floorHasMatch = getFilteredBots().some((b) => b.floor === floorNumber);
    if (!floorHasMatch) {
      state.search = "";
      state.mode = "all";
      state.savedOnly = false;
      els.headerSearchInput.value = "";
      els.filterSearchInput.value = "";
      needsRender = true;
    }

    if (needsRender) {
      renderDirectory();
    }

    updateLiftActiveVisual(floorNumber);

    const code = String(floorNumber).padStart(2, "0");
    const targetSection = document.getElementById(`floor-${code}`);
    if (!targetSection) return;

    const prevHighlighted = els.directoryContainer.querySelectorAll(".floor-section.is-highlighted");
    for (const node of prevHighlighted) node.classList.remove("is-highlighted");

    targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
    targetSection.classList.add("is-highlighted");

    clearTimeout(highlightTimer);
    highlightTimer = setTimeout(() => {
      targetSection.classList.remove("is-highlighted");
    }, 2400);
  }

  function renderPlainTextManifest() {
    const lines = BOTS.map((bot) => `${bot.name} — ${bot.summary}`);
    els.plainTextList.textContent = lines.join("\n");
  }

  function syncSearch(value) {
    state.search = value;
    if (els.headerSearchInput.value !== value) els.headerSearchInput.value = value;
    if (els.filterSearchInput.value !== value) els.filterSearchInput.value = value;
    renderDirectory();
  }

  function resetAllFilters() {
    state.search = "";
    state.floor = "all";
    state.mode = "all";
    state.savedOnly = false;
    els.headerSearchInput.value = "";
    els.filterSearchInput.value = "";
    renderDirectory();
  }

  function toggleSaved(botId) {
    if (state.savedIds.has(botId)) {
      state.savedIds.delete(botId);
    } else {
      state.savedIds.add(botId);
    }
    persistSavedIds();
    renderDirectory();
    if (state.openBotId === botId) {
      syncDialogSaveButton(botId);
    }
  }

  function syncDialogSaveButton(botId) {
    const isSaved = state.savedIds.has(botId);
    els.dialogSaveBtn.setAttribute("aria-pressed", String(isSaved));
    els.dialogSaveLabel.textContent = isSaved ? "Saved" : "Save desk";
  }

  function openDeskDialog(botId) {
    const bot = BOTS.find((b) => b.id === botId);
    if (!bot) return;

    const floor = FLOOR_MAP[bot.floor];
    const modeSlug = MODE_META[bot.mode].slug;

    state.openBotId = bot.id;
    els.dialogAvatar.innerHTML = renderAvatarSvg(bot, 42);
    els.dialogFloorLine.textContent = `FLOOR ${floor.code} · ${floor.name.toUpperCase()}`;
    els.dialogTitle.textContent = bot.name;
    els.dialogModeBadge.className = `mode-badge mode-badge--${modeSlug}`;
    els.dialogModeBadge.textContent = bot.mode;
    els.dialogMarkets.textContent = bot.markets;
    els.dialogSummary.textContent = bot.summary;
    els.dialogNotes.textContent = bot.deskNotes;
    els.dialogNeverDoes.textContent = bot.neverDoes;
    syncDialogSaveButton(bot.id);

    if (!els.dialog.open) {
      els.dialog.showModal();
    }
  }

  // Copy button (modern-web-guidance pattern: Invoker Commands + CommandEvent fallback + legacy clipboard fallback)
  const copyTimers = new WeakMap();
  let lastCopyMessage = "";

  function legacyCopy(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement("textarea"), { value: text });
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } finally {
      field.remove();
      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus({ preventScroll: true });
      }
    }
  }

  function reportCopy(button, ok) {
    const statusEl = els.copyStatus;
    clearTimeout(copyTimers.get(button));
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    statusEl.classList.remove("is-visible", "is-error");
    statusEl.textContent = "";

    let message = ok ? `Copied ${BOTS.length} bots to clipboard` : "Copy failed";
    if (message === lastCopyMessage) message += "\u00A0";
    lastCopyMessage = message;

    void button.offsetWidth;
    button.setAttribute(ok ? "data-copied" : "data-failed", "");
    if (!ok) statusEl.classList.add("is-error");

    requestAnimationFrame(() => {
      statusEl.textContent = message;
      statusEl.classList.add("is-visible");
    });

    copyTimers.set(
      button,
      setTimeout(() => {
        button.removeAttribute("data-copied");
        button.removeAttribute("data-failed");
        statusEl.classList.remove("is-visible", "is-error");
        statusEl.textContent = "";
      }, 2400)
    );
  }

  async function runCopy(button, target) {
    const text = target.innerText.trim();
    if (!text) return;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
      } else if (!legacyCopy(text)) {
        throw new Error("Copy failed");
      }
      reportCopy(button, true);
    } catch {
      try {
        if (!legacyCopy(text)) throw new Error("Copy failed");
        reportCopy(button, true);
      } catch {
        reportCopy(button, false);
      }
    }
  }

  function setupCopyListeners() {
    if ("CommandEvent" in window) {
      document.addEventListener(
        "command",
        (event) => {
          if (event.command === "--copy") {
            runCopy(event.source, event.target);
          }
        },
        true
      );
    } else {
      document.addEventListener("click", (event) => {
        if (event.defaultPrevented) return;
        const button = event.target.closest('button[command="--copy"]');
        if (!button) return;
        const target = document.getElementById(button.getAttribute("commandfor"));
        if (target) runCopy(button, target);
      });
    }
  }

  function setupDialogFallback() {
    els.dialog.addEventListener("close", () => {
      els.dialog.returnValue = "";
      state.openBotId = null;
    });

    // Progressive fallback for browsers lacking <dialog closedby="any">
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (event, dialog) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      els.dialog.addEventListener("pointerdown", (event) => {
        pressedOutside = isOutside(event, els.dialog);
      });
      els.dialog.addEventListener("pointerup", (event) => {
        if (pressedOutside && isOutside(event, els.dialog)) {
          els.dialog.close();
        }
        pressedOutside = false;
      });
    }
  }

  function bindEvents() {
    // Inert placeholder header nav links
    document.addEventListener("click", (event) => {
      const inert = event.target.closest("[data-inert-link]");
      if (inert) {
        event.preventDefault();
      }
    });

    // Lift floor jumps
    els.liftList.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-lift-floor]");
      if (!btn) return;
      const floorNumber = Number(btn.getAttribute("data-lift-floor"));
      if (!Number.isNaN(floorNumber)) {
        jumpToFloor(floorNumber);
      }
    });

    // Header & sticky filter search sync
    els.headerSearchInput.addEventListener("input", (event) => {
      syncSearch(event.target.value);
    });

    els.headerSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      document.getElementById("filter-bar").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    els.filterSearchInput.addEventListener("input", (event) => {
      syncSearch(event.target.value);
    });

    els.searchClearBtn.addEventListener("click", () => {
      syncSearch("");
      els.filterSearchInput.focus();
    });

    // Saved only toggle
    els.savedOnlyToggle.addEventListener("click", () => {
      state.savedOnly = !state.savedOnly;
      renderDirectory();
    });

    // Sort select
    els.sortSelect.addEventListener("change", (event) => {
      state.sort = event.target.value;
      renderDirectory();
    });

    // Mode filter chips
    els.modeChips.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-mode]");
      if (!chip) return;
      const nextMode = chip.getAttribute("data-mode");
      state.mode = state.mode === nextMode && nextMode !== "all" ? "all" : nextMode;
      renderDirectory();
    });

    // Floor filter chips
    els.floorChips.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-floor]");
      if (!chip) return;
      const nextFloor = chip.getAttribute("data-floor");
      state.floor = String(state.floor) === nextFloor && nextFloor !== "all" ? "all" : nextFloor;
      if (state.floor !== "all") {
        updateLiftActiveVisual(Number(state.floor));
      }
      renderDirectory();
    });

    // Reset filters
    els.inlineResetBtn.addEventListener("click", resetAllFilters);
    els.emptyClearBtn.addEventListener("click", resetAllFilters);

    // Directory card interactions (Save + See its desk)
    els.directoryContainer.addEventListener("click", (event) => {
      const saveBtn = event.target.closest("[data-save-bot]");
      if (saveBtn) {
        toggleSaved(saveBtn.getAttribute("data-save-bot"));
        return;
      }
      const deskBtn = event.target.closest("[data-open-desk]");
      if (deskBtn) {
        openDeskDialog(deskBtn.getAttribute("data-open-desk"));
      }
    });

    // Dialog save toggle
    els.dialogSaveBtn.addEventListener("click", () => {
      if (state.openBotId) {
        toggleSaved(state.openBotId);
      }
    });

    setupCopyListeners();
    setupDialogFallback();
  }

  function init() {
    renderStats();
    renderLiftPanel();
    renderPlainTextManifest();
    renderDirectory();
    bindEvents();
  }

  init();
})();
