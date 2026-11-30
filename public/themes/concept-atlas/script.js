(function () {
  "use strict";

  const STORAGE_KEY = "concept-atlas-progress-v1";
  const PLAY_INTERVAL_MS = 3000;

  const DIAGRAM_META = {
    "prompt-ingest": {
      active: "Active: Prompt",
      flow: "Flow: Prompt \u2192 Model",
      promptSub: "Structured input",
      modelSub: "Awaiting context",
      toolsSub: "Standby"
    },
    "model-reason": {
      active: "Active: Model",
      flow: "Flow: Internal Pass",
      promptSub: "Encoded tokens",
      modelSub: "Scoring states",
      toolsSub: "Schema ready"
    },
    "tool-dispatch": {
      active: "Active: Tools",
      flow: "Flow: Model \u2192 Tools",
      promptSub: "Context pinned",
      modelSub: "Emitting call",
      toolsSub: "Running action"
    },
    "tool-return": {
      active: "Active: Tools \u2192 Model",
      flow: "Flow: Observation",
      promptSub: "Context pinned",
      modelSub: "Merging result",
      toolsSub: "Payload returned"
    },
    "final-synthesis": {
      active: "Active: Model \u2192 Prompt",
      flow: "Flow: Final Output",
      promptSub: "Response stream",
      modelSub: "Verified answer",
      toolsSub: "Idle"
    }
  };

  /* Helper to construct 5 bespoke scenes per lesson with distinct metrics and copy */
  function buildLesson(cfg) {
    const baseTokens = cfg.baseTokens || 140;
    const baseLatency = cfg.baseLatency || 48;
    const stepInputTokens = [
      baseTokens,
      Math.round(baseTokens * 1.9),
      Math.round(baseTokens * 3.1),
      Math.round(baseTokens * 4.2),
      Math.round(baseTokens * 4.8)
    ];
    const stepOutputTokens = [
      0,
      Math.round(baseTokens * 0.25),
      Math.round(baseTokens * 0.65),
      Math.round(baseTokens * 1.1),
      Math.round(baseTokens * 1.85)
    ];
    const stepLatency = [
      baseLatency,
      Math.round(baseLatency * 2.3),
      Math.round(baseLatency * 4.2),
      Math.round(baseLatency * 5.6),
      Math.round(baseLatency * 6.4)
    ];
    const variants = [
      "prompt-ingest",
      "model-reason",
      "tool-dispatch",
      "tool-return",
      "final-synthesis"
    ];
    const defaultLabels = [
      "01 \u00b7 Input",
      "02 \u00b7 Process",
      "03 \u00b7 Dispatch",
      "04 \u00b7 Verify",
      "05 \u00b7 Output"
    ];

    return {
      id: cfg.id,
      title: cfg.title,
      summary: cfg.summary,
      minutes: cfg.minutes,
      level: cfg.level,
      outcomes: cfg.outcomes,
      scenes: cfg.scenes.map(function (s, idx) {
        const inputTokens = s.inputTokens != null ? s.inputTokens : stepInputTokens[idx];
        const outputTokens = s.outputTokens != null ? s.outputTokens : stepOutputTokens[idx];
        const costValue = (inputTokens * 0.000002) + (outputTokens * 0.000014);
        return {
          label: s.label || defaultLabels[idx],
          heading: s.heading,
          explanation: s.explanation,
          keyIdea: s.keyIdea,
          diagramVariant: s.diagramVariant || variants[idx],
          inputTokens: inputTokens,
          outputTokens: outputTokens,
          tokens: s.tokens != null ? s.tokens : inputTokens,
          latency: s.latency != null ? s.latency : stepLatency[idx],
          cost: s.cost || ("$" + costValue.toFixed(3)),
          caption: s.caption || s.keyIdea
        };
      })
    };
  }

  /* ==========================================================================
     COURSE DATASET: 4 Tracks, 13 Named Modules, 36 Original Placeholder Lessons
     ========================================================================== */
  const COURSE_DATA = [
    {
      id: "models-and-agents",
      title: "Models & Agents",
      description: "Core mechanics of token processing, multi-step agent loops, external tool calls, and working memory.",
      modules: [
        {
          id: "model-basics",
          code: "M01",
          title: "Model Basics",
          description: "How prompts become tokens, flow through attention layers, and decode into streamed text.",
          lessons: [
            buildLesson({
              id: "tokens-and-context",
              title: "Tokens & Context Windows",
              summary: "How raw text becomes numeric chunks and fills a bounded working window.",
              minutes: 5,
              level: "Beginner",
              baseTokens: 128,
              baseLatency: 42,
              outcomes: [
                "Trace how user text splits into subword token IDs before inference starts.",
                "See how prompt instructions, history, and tool payloads share one context budget.",
                "Spot why long inputs raise memory pressure faster than short replies.",
                "Estimate token budgets before dispatching a multi-turn request."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Tokenize",
                  heading: "Text splits into compact subword units",
                  explanation: "Before a model reads your request, a tokenizer maps characters and common fragments into integer IDs. Short common words take one token while rare terms split into several pieces.",
                  keyIdea: "Models never see raw letters; every prompt enters as a sequence of token IDs.",
                  caption: "Prompt text converts into integer token IDs at the boundary."
                },
                {
                  label: "02 \u00b7 Window",
                  heading: "Every role shares one context window",
                  explanation: "System rules, conversation turns, and attached snippets are concatenated into a single flat sequence. As that sequence grows, each new token must attend across all earlier positions.",
                  keyIdea: "Your context window is a shared budget across instructions, history, and outputs.",
                  caption: "Model allocates attention across all tokens currently inside the window."
                },
                {
                  label: "03 \u00b7 Attach",
                  heading: "External payloads expand the active span",
                  explanation: "When a workflow pulls data from a tool or document store, the returned fields count toward the same window limit. Compact JSON schemas leave more room for reasoning.",
                  keyIdea: "Trimming noisy tool responses protects both accuracy and latency.",
                  caption: "Tool schemas and payloads enter the sequence alongside user tokens."
                },
                {
                  label: "04 \u00b7 Budget",
                  heading: "Headroom guards against silent truncation",
                  explanation: "Reserving explicit output tokens prevents replies from cutting off mid-thought when inputs run long. Monitoring token counts per stage exposes runaway prompts early.",
                  keyIdea: "Always reserve predictable output headroom inside the maximum window.",
                  caption: "Returned records are filtered to fit the remaining context budget."
                },
                {
                  label: "05 \u00b7 Stream",
                  heading: "Generated tokens decode back to text",
                  explanation: "As the model emits one token ID at a time, the detokenizer streams readable text back to the caller. Final usage totals reflect both prompt tokens and generated completion tokens.",
                  keyIdea: "Total request cost combines every input token plus every generated token.",
                  caption: "Decoded output tokens stream back to the caller with final totals."
                }
              ]
            }),
            buildLesson({
              id: "attention-and-routing",
              title: "Attention & Routing",
              summary: "How layers weigh relevant tokens and route computation across specialized blocks.",
              minutes: 6,
              level: "Beginner",
              baseTokens: 164,
              baseLatency: 54,
              outcomes: [
                "Understand how attention scores link distant clues inside a prompt.",
                "Compare dense layer passes with sparse expert routing.",
                "Recognize why structured headings help models anchor key facts.",
                "Diagnose context dilution when unrelated paragraphs crowd a request."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Embed",
                  heading: "Tokens enter as dense numeric vectors",
                  explanation: "Each token ID looks up a learned embedding vector and adds positional information so order is preserved. These vectors form the working representation passed through the network.",
                  keyIdea: "Position signals let the model distinguish word order inside parallel layers.",
                  caption: "Prompt tokens map to vectors tagged with sequence positions."
                },
                {
                  label: "02 \u00b7 Attend",
                  heading: "Attention links related concepts across distance",
                  explanation: "Multiple attention heads compare each token against earlier tokens to pull forward definitions, constraints, and pronouns. Clear delimiters make those relevance weights sharper.",
                  keyIdea: "Attention dynamically focuses compute on the most relevant prior tokens.",
                  caption: "Model attention heads connect constraints to the active query."
                },
                {
                  label: "03 \u00b7 Route",
                  heading: "Gating selects specialized sub-networks",
                  explanation: "In sparse architectures, a lightweight router directs each token to a subset of expert blocks rather than activating every weight. This keeps per-token compute steady while expanding total capacity.",
                  keyIdea: "Sparse routing scales model capacity without multiplying per-step cost.",
                  caption: "Gating directs active tokens toward specialized compute paths."
                },
                {
                  label: "04 \u00b7 Refine",
                  heading: "Stacked layers sharpen intermediate state",
                  explanation: "Residual connections carry raw context alongside transformed signals from layer to layer. By the top layers, ambiguous phrases resolve into concrete next-token distributions.",
                  keyIdea: "Each layer refines predictions rather than overwriting earlier meaning.",
                  caption: "Layered refinement merges tool observations with prior context."
                },
                {
                  label: "05 \u00b7 Project",
                  heading: "Final scores rank candidate next tokens",
                  explanation: "The output projection compares the final hidden vector against the entire vocabulary to produce probabilities. One token is selected, appended to the sequence, and the cycle continues.",
                  keyIdea: "Every generated word results from a fresh pass over the accumulated state.",
                  caption: "Top probability candidates project into the outgoing response."
                }
              ]
            }),
            buildLesson({
              id: "sampling-and-decoding",
              title: "Sampling & Decoding Controls",
              summary: "Tuning temperature, top-p, and stop sequences for predictable or varied output.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 152,
              baseLatency: 46,
              outcomes: [
                "Distinguish greedy decoding from temperature-scaled sampling.",
                "Choose low-variance settings for structured code and JSON tasks.",
                "Apply stop sequences to halt generation cleanly at known delimiters.",
                "Balance creativity against factual consistency using decoding parameters."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Configure",
                  heading: "Decoding parameters ride alongside the prompt",
                  explanation: "Caller settings like temperature, top-p, and max tokens travel with the request envelope. They shape how the model chooses among candidate tokens without altering model weights.",
                  keyIdea: "Decoding controls adjust output variability at inference time.",
                  caption: "Prompt arrives paired with explicit temperature and token limits."
                },
                {
                  label: "02 \u00b7 Scale",
                  heading: "Temperature flattens or sharpens probabilities",
                  explanation: "Low temperature concentrates probability mass on the highest-scoring token for repeatable answers. Higher values raise lower-ranked candidates so phrasing becomes more varied.",
                  keyIdea: "Use low temperature for extraction and tool arguments; raise it only for brainstorming.",
                  caption: "Model scales raw logits before sampling the next token."
                },
                {
                  label: "03 \u00b7 Filter",
                  heading: "Top-p trims the unlikely tail",
                  explanation: "Nucleus sampling keeps only the smallest group of top tokens whose cumulative probability reaches the chosen threshold. Unlikely outliers are dropped before the random draw occurs.",
                  keyIdea: "Top-p prevents erratic word choices while keeping natural phrasing.",
                  caption: "Schema rules and nucleus bounds filter valid tool token paths."
                },
                {
                  label: "04 \u00b7 Guard",
                  heading: "Stop tokens enforce clean boundaries",
                  explanation: "Custom stop strings halt generation immediately once a closing tag or section marker appears. This eliminates trailing chatter and saves output tokens on structured replies.",
                  keyIdea: "Explicit stop conditions turn open-ended generation into bounded steps.",
                  caption: "Boundary checks verify structured payloads before returning control."
                },
                {
                  label: "05 \u00b7 Emit",
                  heading: "Consistent settings make tests reproducible",
                  explanation: "Pairing fixed prompts with conservative decoding parameters yields steady outputs across evaluation runs. Teams can then separate true model regressions from random sampling noise.",
                  keyIdea: "Predictable decoding is the foundation of reliable automated testing.",
                  caption: "Final sampled tokens return cleanly to the calling interface."
                }
              ]
            })
          ]
        },
        {
          id: "agent-loops",
          code: "M02",
          title: "Agent Loops",
          description: "How agents iterate through plans, enforce step budgets, and hand off multi-step work.",
          lessons: [
            buildLesson({
              id: "plan-act-observe",
              title: "Plan-Act-Observe Cycles",
              summary: "How an iterative loop turns a static model into a goal-directed worker.",
              minutes: 5,
              level: "Beginner",
              baseTokens: 180,
              baseLatency: 60,
              outcomes: [
                "Break a multi-step task into plan, action, and observation phases.",
                "See how tool observations feed back into the next reasoning turn.",
                "Identify when a single prompt suffices versus an iterative loop.",
                "Keep loop state inspectable for debugging and replay."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Goal",
                  heading: "A goal arrives with available capabilities",
                  explanation: "The loop opens by combining the user's objective with a concise catalog of permitted actions. Clear success criteria help the agent avoid meandering steps.",
                  keyIdea: "An agent loop starts with one clear goal and a bounded set of actions.",
                  caption: "User objective and capability manifest enter the loop."
                },
                {
                  label: "02 \u00b7 Plan",
                  heading: "The model picks the smallest useful next step",
                  explanation: "Instead of guessing the final answer immediately, the model decides what information is missing. It chooses a concrete action designed to reduce uncertainty.",
                  keyIdea: "Good plans focus on the next verifiable step rather than distant speculation.",
                  caption: "Model evaluates missing facts and drafts the next action."
                },
                {
                  label: "03 \u00b7 Act",
                  heading: "Runtime executes the selected tool safely",
                  explanation: "The orchestrator intercepts the model's structured request and runs the matching local or remote function. Execution stays isolated from the model itself so permissions remain enforceable.",
                  keyIdea: "Models propose actions; the host runtime enforces policy and runs them.",
                  caption: "Orchestrator dispatches the structured action to the tool layer."
                },
                {
                  label: "04 \u00b7 Observe",
                  heading: "Fresh results append to working state",
                  explanation: "The tool output returns as an observation message that grounds the next turn in real data. If an action fails, the error message itself becomes a clue for recovery.",
                  keyIdea: "Observations replace assumptions with verified state from the environment.",
                  caption: "Tool output returns as a grounded observation for the model."
                },
                {
                  label: "05 \u00b7 Finish",
                  heading: "The loop exits once criteria are satisfied",
                  explanation: "When no further actions are required, the model synthesizes the gathered evidence into a direct response. Every intermediate step remains recorded in the trace log.",
                  keyIdea: "A disciplined loop stops as soon as the user's goal is verified.",
                  caption: "Synthesized answer streams back with a complete action trace."
                }
              ]
            }),
            buildLesson({
              id: "stop-conditions",
              title: "Stop Conditions & Budgets",
              summary: "Preventing infinite loops with step caps, token ceilings, and exit checks.",
              minutes: 5,
              level: "Intermediate",
              baseTokens: 170,
              baseLatency: 55,
              outcomes: [
                "Set hard limits on iterations, elapsed time, and cumulative tokens.",
                "Detect repeated failing tool calls before budgets burn out.",
                "Design graceful partial responses when a cap is reached.",
                "Surface budget telemetry clearly to operators and users."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Budget",
                  heading: "Every run opens with explicit guardrails",
                  explanation: "Before step one executes, the controller assigns maximum turns, wall-clock timeout, and token caps. Explicit limits guarantee predictable cost even on ambiguous inputs.",
                  keyIdea: "Unbounded loops are production incidents waiting to happen.",
                  caption: "Request envelope attaches turn, token, and latency budgets."
                },
                {
                  label: "02 \u00b7 Track",
                  heading: "Usage accumulates on every reasoning turn",
                  explanation: "After each model pass, the orchestrator tallies input tokens, output tokens, and remaining steps. Passing the remaining budget into context helps the agent pace its work.",
                  keyIdea: "Sharing remaining step count encourages timely wrap-up.",
                  caption: "Model inspects current progress against remaining turn allowance."
                },
                {
                  label: "03 \u00b7 Detect",
                  heading: "Loop detectors catch repetitive tool calls",
                  explanation: "If the agent issues identical arguments to a failing tool twice in a row, the runtime intervenes. Breaking stalls early saves latency and prompts an alternative strategy.",
                  keyIdea: "Detecting repetition stops silent spin loops fast.",
                  caption: "Tool layer flags repeated identical requests for intervention."
                },
                {
                  label: "04 \u00b7 Narrow",
                  heading: "Soft warnings trigger a final summary pass",
                  explanation: "When only one turn remains, the controller disables extra tool calls and asks for the best verified summary so far. Users receive useful findings instead of a raw timeout error.",
                  keyIdea: "A graceful wrap-up turn beats an abrupt hard failure.",
                  caption: "Controller returns final observations with tool calls disabled."
                },
                {
                  label: "05 \u00b7 Report",
                  heading: "Exit reason travels with the final output",
                  explanation: "The finished payload records whether the run completed normally, hit a step limit, or paused for approval. Clear exit codes make dashboards and alerts actionable.",
                  keyIdea: "Always tag outputs with a machine-readable termination reason.",
                  caption: "Final reply ships with structured budget and exit metadata."
                }
              ]
            }),
            buildLesson({
              id: "handoff-patterns",
              title: "Multi-Step Handoff Patterns",
              summary: "Passing scoped context cleanly between specialized planners and executors.",
              minutes: 7,
              level: "Intermediate",
              baseTokens: 210,
              baseLatency: 64,
              outcomes: [
                "Split broad workflows into focused stages with clean input contracts.",
                "Pass compact state summaries instead of full raw transcripts.",
                "Keep tool permissions scoped to the role that needs them.",
                "Verify intermediate artifacts before advancing to the next stage."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Scope",
                  heading: "Incoming work breaks into focused briefs",
                  explanation: "A coordinator inspects the user's request and prepares a concise brief containing only the facts needed for stage one. Narrow briefs prevent irrelevant history from distracting the worker.",
                  keyIdea: "Clean handoffs start by trimming context down to essential facts.",
                  caption: "Scoped brief enters the first specialized workflow stage."
                },
                {
                  label: "02 \u00b7 Delegate",
                  heading: "Each role carries only its required tools",
                  explanation: "A research stage receives read-only search tools while a publisher stage holds write permissions. Least-privilege handoffs reduce blast radius if a step misbehaves.",
                  keyIdea: "Scope permissions per stage rather than granting every tool everywhere.",
                  caption: "Model selects the specialist path with matched permissions."
                },
                {
                  label: "03 \u00b7 Execute",
                  heading: "Workers produce structured stage artifacts",
                  explanation: "Rather than returning loose prose, each stage writes a small typed record listing findings, references, and confidence notes. Downstream stages parse these records without ambiguity.",
                  keyIdea: "Typed handoff artifacts keep multi-stage pipelines reliable.",
                  caption: "Tool runner persists the validated intermediate artifact."
                },
                {
                  label: "04 \u00b7 Check",
                  heading: "A lightweight gate verifies completeness",
                  explanation: "Before handing control onward, a deterministic validator checks required fields and citation links. Missing details loop back locally instead of poisoning later stages.",
                  keyIdea: "Validate between stages so errors never compound downstream.",
                  caption: "Gate verifies artifact fields before returning to the model."
                },
                {
                  label: "05 \u00b7 Combine",
                  heading: "Final assembly presents one coherent answer",
                  explanation: "The closing stage merges approved stage outputs into a single concise response for the user. Internal handoff notes stay in logs so the reader sees clear conclusions.",
                  keyIdea: "Users should experience one unified voice even across multi-stage workflows.",
                  caption: "Assembled final answer returns cleanly to the user interface."
                }
              ]
            })
          ]
        },
        {
          id: "tool-use",
          code: "M03",
          title: "Tool Use",
          description: "How structured schemas, argument validation, and parallel calls connect models to external actions.",
          lessons: [
            buildLesson({
              id: "structured-schemas",
              title: "Structured Tool Schemas",
              summary: "Designing crisp parameter contracts so models call external actions accurately.",
              minutes: 5,
              level: "Beginner",
              baseTokens: 148,
              baseLatency: 45,
              outcomes: [
                "Write concise tool descriptions that clarify when to call each action.",
                "Use enums, required fields, and concrete parameter names.",
                "Avoid overlapping tools that confuse selection.",
                "Version schemas cleanly without breaking active prompts."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Declare",
                  heading: "Schemas teach the model your API surface",
                  explanation: "Each tool definition supplies a name, short purpose statement, and typed parameter list. Clear naming eliminates guesswork before a single call is generated.",
                  keyIdea: "Well-named parameters are worth paragraphs of extra prompt instructions.",
                  caption: "Prompt includes compact, unambiguous tool declarations."
                },
                {
                  label: "02 \u00b7 Match",
                  heading: "Model aligns intent to one narrow action",
                  explanation: "Given a user query, the model inspects available schemas and maps intent to required fields. Distinct tool boundaries prevent hesitation between near-duplicate actions.",
                  keyIdea: "Keep each tool focused on one clear job.",
                  caption: "Model maps the user request to exact schema parameters."
                },
                {
                  label: "03 \u00b7 Invoke",
                  heading: "Constrained decoding enforces JSON shape",
                  explanation: "Structured output constraints ensure emitted arguments match the declared types and enum values. Malformed JSON becomes rare when the schema stays flat and explicit.",
                  keyIdea: "Flat schemas with enums minimize argument formatting errors.",
                  caption: "Typed JSON payload dispatches cleanly to the tool endpoint."
                },
                {
                  label: "04 \u00b7 Shape",
                  heading: "Tool responses return only relevant fields",
                  explanation: "Stripping unused database columns before returning tool results keeps the context lean. Including human-readable units prevents misinterpretation on the next turn.",
                  keyIdea: "Design tool outputs for model comprehension, not raw wire dumps.",
                  caption: "Compact, labeled JSON fields return to the reasoning core."
                },
                {
                  label: "05 \u00b7 Ground",
                  heading: "Verified tool values anchor the reply",
                  explanation: "The model weaves returned numbers and status codes directly into its answer. Grounded facts replace stale memory with current truth.",
                  keyIdea: "Tools turn probabilistic text models into accurate system interfaces.",
                  caption: "Grounded response returns to the caller with verified figures."
                }
              ]
            }),
            buildLesson({
              id: "argument-validation",
              title: "Argument Validation & Retries",
              summary: "Catching invalid parameters at runtime and guiding self-correcting retries.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 175,
              baseLatency: 58,
              outcomes: [
                "Validate every model-generated argument before touching downstream systems.",
                "Return actionable validation messages that explain how to fix bad inputs.",
                "Cap retry attempts to prevent endless repair cycles.",
                "Separate recoverable input errors from hard authorization failures."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Receive",
                  heading: "Untrusted arguments enter a strict boundary",
                  explanation: "Treat every tool call from a model just like external client input. Schema validation, range checks, and allowlists run before any side effect occurs.",
                  keyIdea: "Never execute model-generated arguments without server-side validation.",
                  caption: "Initial prompt request triggers a candidate tool invocation."
                },
                {
                  label: "02 \u00b7 Draft",
                  heading: "Model proposes parameters from partial clues",
                  explanation: "Ambiguous dates, missing IDs, or outdated filters occasionally slip into generated tool calls. Catching these cleanly turns a potential crash into a quick correction.",
                  keyIdea: "Expect occasional malformed arguments and design recovery upfront.",
                  caption: "Model prepares candidate arguments for the requested action."
                },
                {
                  label: "03 \u00b7 Reject",
                  heading: "Validator returns a specific repair hint",
                  explanation: "Instead of sending a vague failure code, the validator explains which field failed and lists valid options. Clear feedback lets the model repair the call on the very next turn.",
                  keyIdea: "Actionable error messages unlock fast self-correction.",
                  caption: "Tool boundary catches invalid range and returns a structured hint."
                },
                {
                  label: "04 \u00b7 Retry",
                  heading: "Bounded retry succeeds with clean inputs",
                  explanation: "The model reads the validation hint, adjusts the offending field, and submits a corrected call within the retry budget. Once valid, the action completes normally.",
                  keyIdea: "Pair self-repair with a strict retry cap such as two attempts.",
                  caption: "Corrected tool call executes and returns valid output."
                },
                {
                  label: "05 \u00b7 Confirm",
                  heading: "Clean state returns to the caller",
                  explanation: "If retries succeed, the user gets an accurate answer without friction; if retries exhaust, the system explains what input is missing. Both paths remain safe and transparent.",
                  keyIdea: "Graceful validation protects downstream services and improves UX.",
                  caption: "Validated outcome streams back to the user without side-effect leaks."
                }
              ]
            }),
            buildLesson({
              id: "parallel-tool-calls",
              title: "Parallel Tool Execution",
              summary: "Running independent read-only lookups concurrently to cut end-to-end latency.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 196,
              baseLatency: 52,
              outcomes: [
                "Spot independent read operations safe to batch in one turn.",
                "Reduce total wall-clock latency from sum-of-calls to slowest-call.",
                "Preserve deterministic ordering when merging concurrent tool results.",
                "Keep mutating writes sequential unless idempotency is guaranteed."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Inspect",
                  heading: "One user question often needs multiple facts",
                  explanation: "Comparing status across services, inventories, or regions requires several lookups that do not depend on one another. Fetching them one by one wastes round trips.",
                  keyIdea: "Identify independent lookups before entering sequential turns.",
                  caption: "Multi-part query enters the pipeline needing several data sources."
                },
                {
                  label: "02 \u00b7 Batch",
                  heading: "Model emits a group of read-only tool calls",
                  explanation: "In a single turn, the model outputs multiple tool call records tagged with unique call IDs. Each call targets an independent data source.",
                  keyIdea: "One planning turn can fan out multiple non-conflicting reads.",
                  caption: "Model emits three independent tool calls with distinct IDs."
                },
                {
                  label: "03 \u00b7 Fan-out",
                  heading: "Runtime executes calls concurrently with timeouts",
                  explanation: "The host launches all read calls in parallel while enforcing per-call timeouts and concurrency caps. Wall-clock time now tracks the slowest single tool rather than their sum.",
                  keyIdea: "Parallel fan-out slashes latency while per-call timeouts bound risk.",
                  caption: "Tools run concurrently inside isolated timeout envelopes."
                },
                {
                  label: "04 \u00b7 Join",
                  heading: "Results rejoin in deterministic call-ID order",
                  explanation: "As responses finish at different speeds, the orchestrator aligns each payload to its original call ID. Partial failures are noted explicitly so the model knows what succeeded.",
                  keyIdea: "Stable ordering keeps multi-tool observations clear and auditable.",
                  caption: "Completed tool results merge in call-ID order for the model."
                },
                {
                  label: "05 \u00b7 Synthesize",
                  heading: "Combined facts produce one fast comparison",
                  explanation: "With all observations gathered in a single round trip, the model produces a complete side-by-side answer. End-to-end latency drops dramatically without sacrificing accuracy.",
                  keyIdea: "Fewer round trips mean faster responses and lower prompt replay cost.",
                  caption: "Unified comparison streams back after one concurrent round trip."
                }
              ]
            })
          ]
        },
        {
          id: "memory",
          code: "M04",
          title: "Memory",
          description: "How scratchpads, grounded retrieval, and rolling summaries carry state across long tasks.",
          lessons: [
            buildLesson({
              id: "working-state",
              title: "Working State & Scratchpads",
              summary: "Keeping active task progress separate from long conversational transcripts.",
              minutes: 5,
              level: "Beginner",
              baseTokens: 144,
              baseLatency: 44,
              outcomes: [
                "Separate structured task state from raw chat history.",
                "Store intermediate facts in a compact key-value scratchpad.",
                "Prevent drift across long multi-turn workflows.",
                "Inspect and reset working state cleanly between tasks."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Seed",
                  heading: "Active constraints load into a structured header",
                  explanation: "Rather than burying user preferences ten turns back in chat logs, place active parameters in a concise state block. Every turn starts with exact task boundaries.",
                  keyIdea: "Explicit working state beats relying on long conversational memory.",
                  caption: "Compact state header loads alongside the latest user prompt."
                },
                {
                  label: "02 \u00b7 Update",
                  heading: "Model tracks completed items as work unfolds",
                  explanation: "During reasoning, the model references pending items and updates status notes cleanly. Clear state markers reduce duplicate work across turns.",
                  keyIdea: "A small checklist keeps multi-step tasks anchored.",
                  caption: "Model reconciles current progress against the active scratchpad."
                },
                {
                  label: "03 \u00b7 Persist",
                  heading: "Scratchpad writes persist outside the prompt",
                  explanation: "Storing structured notes via a lightweight state tool ensures progress survives process restarts or context compaction. Only the latest snapshot needs to re-enter the prompt.",
                  keyIdea: "Externalized state stays durable and compact.",
                  caption: "Updated task state saves cleanly to the session store."
                },
                {
                  label: "04 \u00b7 Recall",
                  heading: "Next turn reads only the current snapshot",
                  explanation: "Instead of replaying outdated drafts, the runtime injects the current verified snapshot back into context. Token usage stays flat as work progresses.",
                  keyIdea: "Replacing old drafts with snapshots keeps context clean.",
                  caption: "Verified state snapshot returns to guide the next step."
                },
                {
                  label: "05 \u00b7 Clear",
                  heading: "Finished tasks archive cleanly",
                  explanation: "Once the goal completes, temporary scratchpad entries clear out while final results remain available. New requests begin with a fresh working slate.",
                  keyIdea: "Clearing stale working state avoids cross-task bleed.",
                  caption: "Final output returns while temporary scratchpad state resets."
                }
              ]
            }),
            buildLesson({
              id: "retrieval-grounding",
              title: "Retrieval & Context Grounding",
              summary: "Fetching targeted passages on demand so answers stay tied to verifiable sources.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 204,
              baseLatency: 68,
              outcomes: [
                "Rewrite conversational questions into crisp retrieval queries.",
                "Combine keyword and semantic ranking for higher recall.",
                "Attach source IDs to every injected passage for citations.",
                "Handle low-confidence retrieval gracefully instead of guessing."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Query",
                  heading: "User intent condenses into search terms",
                  explanation: "Conversational follow-ups often contain pronouns that perform poorly in search indexes. Rewriting the question into a standalone query improves first-pass relevance.",
                  keyIdea: "Better retrieval queries matter more than stuffing extra chunks into prompts.",
                  caption: "User question normalizes into a self-contained lookup query."
                },
                {
                  label: "02 \u00b7 Plan",
                  heading: "Model decides which knowledge collection to query",
                  explanation: "Different questions belong in documentation, changelogs, or runbooks. Routing the search to the right index narrows candidates before ranking begins.",
                  keyIdea: "Scoped filters outperform searching every document at once.",
                  caption: "Model selects collection filters and search parameters."
                },
                {
                  label: "03 \u00b7 Fetch",
                  heading: "Hybrid search ranks top grounded passages",
                  explanation: "Blending lexical exact matches with vector similarity captures both exact error codes and conceptual phrasing. A compact top-k slice keeps the prompt focused.",
                  keyIdea: "Hybrid search catches exact terms that pure embeddings can miss.",
                  caption: "Retrieval tool fetches and reranks the top source passages."
                },
                {
                  label: "04 \u00b7 Ground",
                  heading: "Snippets return with source tags and timestamps",
                  explanation: "Each retrieved chunk arrives labeled with its document title and revision date. If no passage meets the relevance threshold, the model is told directly.",
                  keyIdea: "Expose source metadata so the model can cite and weigh freshness.",
                  caption: "Labeled passages return to ground the model's reasoning."
                },
                {
                  label: "05 \u00b7 Cite",
                  heading: "Response ties claims back to retrieved evidence",
                  explanation: "The answer summarizes verified passages and flags any gaps where sources did not cover the question. Readers can verify every claim quickly.",
                  keyIdea: "Grounding turns recall guesses into auditable explanations.",
                  caption: "Cited answer streams back linked to the retrieved snippets."
                }
              ]
            }),
            buildLesson({
              id: "compaction-summaries",
              title: "Compaction & Rolling Summaries",
              summary: "Compressing older conversation turns while preserving critical decisions and IDs.",
              minutes: 7,
              level: "Intermediate",
              baseTokens: 230,
              baseLatency: 72,
              outcomes: [
                "Trigger compaction before context usage crosses a latency threshold.",
                "Preserve exact identifiers, constraints, and open questions during compression.",
                "Keep the most recent turns verbatim for immediate continuity.",
                "Verify summary fidelity so key requirements never vanish."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Measure",
                  heading: "Context monitor watches occupancy climb",
                  explanation: "Long sessions steadily accumulate messages and tool outputs until token counts approach a soft watermark. Acting before the hard limit prevents abrupt truncation.",
                  keyIdea: "Trigger compaction proactively at a soft threshold like 70% capacity.",
                  caption: "Session monitor detects growing prompt length approaching threshold."
                },
                {
                  label: "02 \u00b7 Select",
                  heading: "Older turns split from the live recent tail",
                  explanation: "The newest exchanges stay untouched verbatim so active details remain sharp. Older resolved turns become candidates for structured compression.",
                  keyIdea: "Keep recent turns verbatim while compressing older settled history.",
                  caption: "Model isolates older turns for rolling summary extraction."
                },
                {
                  label: "03 \u00b7 Compress",
                  heading: "Structured template retains exact identifiers",
                  explanation: "Compaction writes decisions, file paths, open tasks, and explicit constraints into dedicated sections. Structured slots stop names and numbers from blurring away.",
                  keyIdea: "Structured summaries preserve facts far better than freeform recaps.",
                  caption: "Compaction worker produces a dense structured state digest."
                },
                {
                  label: "04 \u00b7 Swap",
                  heading: "Archived turns give way to the compact digest",
                  explanation: "The runtime replaces the older segment in active context with the new digest while retaining full history in cold logs. Context occupancy drops immediately.",
                  keyIdea: "Keep raw transcripts in storage while feeding compact digests to the model.",
                  caption: "Compact digest replaces verbose turns in the active window."
                },
                {
                  label: "05 \u00b7 Continue",
                  heading: "Long sessions stay crisp and responsive",
                  explanation: "Subsequent turns benefit from lower latency, cleaner focus, and intact constraints. Users can work through complex projects without hitting hard walls.",
                  keyIdea: "Rolling compaction keeps multi-hour workflows fast and accurate.",
                  caption: "Refreshed context resumes normal streaming with full continuity."
                }
              ]
            })
          ]
        }
      ]
    },
    {
      id: "cloud-platform",
      title: "Cloud Platform",
      description: "Serving infrastructure, caching layers, document pipelines, and edge gateways for production AI.",
      modules: [
        {
          id: "compute",
          code: "M05",
          title: "Compute",
          description: "How inference queues, dynamic batching, and warm worker pools keep latency predictable.",
          lessons: [
            buildLesson({
              id: "inference-workers",
              title: "Inference Workers & Queues",
              summary: "Routing model requests through bounded queues to keep serving pools stable.",
              minutes: 5,
              level: "Beginner",
              baseTokens: 158,
              baseLatency: 50,
              outcomes: [
                "Separate request intake from heavy accelerator execution.",
                "Protect workers from overload using bounded queues and backpressure.",
                "Distinguish queue wait time from active compute time.",
                "Route interactive traffic ahead of background batch jobs."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Intake",
                  heading: "Incoming traffic lands at a lightweight gateway",
                  explanation: "The ingress layer authenticates callers, validates payload size, and tags each request with a priority class. Heavy model workers never parse malformed traffic directly.",
                  keyIdea: "Decouple fast HTTP intake from scarce accelerator compute.",
                  caption: "Authenticated prompt enters the prioritized ingress queue."
                },
                {
                  label: "02 \u00b7 Schedule",
                  heading: "Dispatcher balances load across warm workers",
                  explanation: "A scheduler inspects active token occupancy on each replica rather than simple request counts. Balancing by live token load avoids straggler slowdowns.",
                  keyIdea: "Schedule inference by active tokens, not just raw request count.",
                  caption: "Dispatcher assigns the request to a replica with free capacity."
                },
                {
                  label: "03 \u00b7 Execute",
                  heading: "Worker separates prefill from token decode",
                  explanation: "First, prefill processes all input tokens in parallel to populate key-value caches. Next, decode emits output tokens step by step while memory bandwidth governs speed.",
                  keyIdea: "Prefill is compute-bound while decode is memory-bandwidth-bound.",
                  caption: "Compute worker runs prefill and transitions to streaming decode."
                },
                {
                  label: "04 \u00b7 Backpressure",
                  heading: "Queue depth signals when to shed or defer load",
                  explanation: "When queue wait approaches the latency budget, non-urgent batch jobs pause while interactive requests stay snappy. Clear retry headers protect upstream clients.",
                  keyIdea: "Controlled backpressure preserves responsiveness under traffic spikes.",
                  caption: "Worker telemetry reports queue depth back to the router."
                },
                {
                  label: "05 \u00b7 Stream",
                  heading: "First token returns while generation continues",
                  explanation: "Streaming chunks back immediately cuts perceived wait time dramatically. Metrics record both time-to-first-token and overall tokens per second.",
                  keyIdea: "Track time-to-first-token separately from total completion duration.",
                  caption: "Tokens stream back across the gateway to the waiting client."
                }
              ]
            }),
            buildLesson({
              id: "batching-and-throughput",
              title: "Dynamic Batching & Throughput",
              summary: "Grouping active sequences continuously so hardware stays utilized without stalling.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 186,
              baseLatency: 56,
              outcomes: [
                "Contrast static request batching with continuous iteration-level batching.",
                "See how freeing finished sequences immediately boosts utilization.",
                "Tune max batch size against per-user inter-token latency.",
                "Handle long prefills without starving short interactive replies."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Arrive",
                  heading: "Requests arrive with uneven lengths",
                  explanation: "One user asks for a short classification while another submits a multi-page summary. Static batching forces short jobs to wait until the longest job finishes.",
                  keyIdea: "Variable output lengths make static batching inefficient.",
                  caption: "Short and long prompts arrive simultaneously at the worker."
                },
                {
                  label: "02 \u00b7 Pack",
                  heading: "Continuous batching schedules at every token step",
                  explanation: "Instead of waiting for an entire batch to drain, the engine swaps finished requests out after each decode iteration. Waiting requests slot into freed memory immediately.",
                  keyIdea: "Iteration-level scheduling eliminates idle padding slots.",
                  caption: "Engine packs active sequences tightly at each decode step."
                },
                {
                  label: "03 \u00b7 Chunk",
                  heading: "Chunked prefill prevents head-of-line stalls",
                  explanation: "Breaking a massive input prompt into smaller prefill slices allows active decode steps to keep streaming smoothly. Interactive users avoid sudden pauses.",
                  keyIdea: "Chunking long prefills protects smooth token pacing for everyone else.",
                  caption: "Compute pool interleaves prefill slices with active decode work."
                },
                {
                  label: "04 \u00b7 Tune",
                  heading: "Batch cap balances throughput against latency",
                  explanation: "Larger batches increase tokens per second per replica up to memory limits, while overly large batches stretch time between individual tokens. Load tests locate the sweet spot.",
                  keyIdea: "Choose batch size to hit latency targets first, then maximize throughput.",
                  caption: "Telemetry feedback tunes batch concurrency to meet SLA targets."
                },
                {
                  label: "05 \u00b7 Deliver",
                  heading: "Higher utilization lowers cost per million tokens",
                  explanation: "Keeping hardware busy with steady continuous batches cuts serving cost dramatically. Both interactive latency and aggregate capacity improve together.",
                  keyIdea: "Smart scheduling delivers faster user experience at lower compute cost.",
                  caption: "Completed sequences flush out smoothly as streams finish."
                }
              ]
            }),
            buildLesson({
              id: "autoscaling-pools",
              title: "Warm Pools & Autoscaling",
              summary: "Scaling model replicas ahead of traffic surges while avoiding slow cold starts.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 174,
              baseLatency: 62,
              outcomes: [
                "Choose scaling signals based on queue wait and cache pressure, not just CPU.",
                "Keep a small warm pool ready to absorb sudden bursts.",
                "Stage model weights locally to shrink startup latency.",
                "Scale down gracefully only after active streams drain."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Signal",
                  heading: "Traffic bursts raise queue wait and cache utilization",
                  explanation: "Traditional CPU percentages hide saturation on accelerator-backed servers. Autoscalers watch pending queue age and key-value cache occupancy instead.",
                  keyIdea: "Scale on queue latency and memory headroom, not raw CPU.",
                  caption: "Rising prompt volume lifts queue age above the scale-out threshold."
                },
                {
                  label: "02 \u00b7 Warm",
                  heading: "Standby replicas absorb immediate spikes",
                  explanation: "Loading multi-gigabyte model weights takes longer than typical web container starts. A modest warm standby pool catches bursts while fresh nodes initialize.",
                  keyIdea: "Warm capacity bridges the gap between demand spikes and boot time.",
                  caption: "Router shifts overflow traffic immediately onto warm replicas."
                },
                {
                  label: "03 \u00b7 Provision",
                  heading: "New workers stream weights from regional caches",
                  explanation: "Pulling pre-sharded weights from nearby high-speed storage cuts startup from minutes to seconds. Health probes confirm readiness before routing live users.",
                  keyIdea: "Fast local weight hydration is essential for reactive autoscaling.",
                  caption: "Infrastructure controller hydrates and warms a fresh replica."
                },
                {
                  label: "04 \u00b7 Drain",
                  heading: "Scale-in waits for active streams to finish",
                  explanation: "When traffic subsides, retiring nodes stop accepting new requests while allowing open token streams to complete cleanly. Cooldown windows prevent thrashing.",
                  keyIdea: "Graceful draining avoids mid-sentence disconnects during scale-down.",
                  caption: "Pool telemetry confirms safe draining before releasing capacity."
                },
                {
                  label: "05 \u00b7 Stabilize",
                  heading: "Capacity tracks demand without waste",
                  explanation: "Combining scheduled baseline shifts with reactive warm buffers keeps latency steady across daily peaks and quiet nights.",
                  keyIdea: "Predictable baseline plus reactive headroom beats reactive scaling alone.",
                  caption: "Steady capacity serves users smoothly with low tail latency."
                }
              ]
            })
          ]
        },
        {
          id: "storage",
          code: "M06",
          title: "Storage",
          description: "How versioned artifacts, prompt prefix caches, and session checkpoints speed up repeated runs.",
          lessons: [
            buildLesson({
              id: "artifact-buckets",
              title: "Artifact Buckets & Versioning",
              summary: "Storing prompts, model assets, and trace blobs with immutable version keys.",
              minutes: 4,
              level: "Beginner",
              baseTokens: 132,
              baseLatency: 38,
              outcomes: [
                "Address stored artifacts by content hash or immutable version ID.",
                "Keep large binary attachments out of primary transactional rows.",
                "Apply lifecycle rules to archive old debug payloads automatically.",
                "Verify integrity checksums when reading critical assets."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Upload",
                  heading: "Payloads enter with content-addressed metadata",
                  explanation: "Large documents, images, and prompt bundles upload to object storage while metadata records keep compact pointers. Separating blobs from metadata keeps lookups nimble.",
                  keyIdea: "Store pointers in databases and immutable bytes in object buckets.",
                  caption: "Request references a compact object URI instead of raw bytes."
                },
                {
                  label: "02 \u00b7 Resolve",
                  heading: "Version pins guarantee repeatable reads",
                  explanation: "Pinning every workflow run to an explicit object version prevents silent drift when files update later. Replays always see the exact artifact used originally.",
                  keyIdea: "Immutable version keys make audits and replays deterministic.",
                  caption: "Model workflow resolves the pinned artifact revision."
                },
                {
                  label: "03 \u00b7 Fetch",
                  heading: "Storage adapter streams only requested ranges",
                  explanation: "Range reads and signed short-lived access grants keep transfers lean and scoped. Workers read what they need without holding broad bucket credentials.",
                  keyIdea: "Short-lived scoped access protects stored artifacts.",
                  caption: "Storage tool streams the requested versioned object safely."
                },
                {
                  label: "04 \u00b7 Verify",
                  heading: "Checksums validate data before processing",
                  explanation: "Comparing stored digests on arrival catches partial transfers or corrupted uploads early. Verified payloads proceed cleanly into downstream parsing.",
                  keyIdea: "Fast checksum validation catches corruption before models see it.",
                  caption: "Digest verification passes and hands clean content to the model."
                },
                {
                  label: "05 \u00b7 Retain",
                  heading: "Lifecycle tiers control long-term storage cost",
                  explanation: "Recent traces stay in fast tiers for instant debugging while older bundles transition automatically to archive tiers or expire on schedule.",
                  keyIdea: "Automated retention policies keep storage tidy and compliant.",
                  caption: "Result writes back with an immutable output artifact reference."
                }
              ]
            }),
            buildLesson({
              id: "prompt-caching",
              title: "Prefix & Prompt Caching",
              summary: "Reusing computed key-value prefixes across turns to slash latency and compute cost.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 215,
              baseLatency: 36,
              outcomes: [
                "Order prompt sections from most static to most dynamic.",
                "Recognize what breaks a prefix cache match between turns.",
                "Measure cache hit rate alongside time-to-first-token improvements.",
                "Route related session turns toward cache-warm replicas."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Order",
                  heading: "Place static instructions at the very start",
                  explanation: "Prefix caches match tokens sequentially from position zero onward. Putting stable system rules and tool schemas first maximizes reuse across requests.",
                  keyIdea: "Static content belongs at the top of the prompt; dynamic fields go last.",
                  caption: "Prompt puts unchanging instructions ahead of variable user text."
                },
                {
                  label: "02 \u00b7 Match",
                  heading: "Engine hashes the shared prefix blocks",
                  explanation: "On arrival, the inference engine checks whether cached key-value tensors already exist for the leading token blocks. A single changed timestamp early in the prompt would invalidate the rest.",
                  keyIdea: "Avoid putting current timestamps or random IDs in the cached prefix.",
                  caption: "Model matches leading token blocks against warm prefix cache."
                },
                {
                  label: "03 \u00b7 Reuse",
                  heading: "Cached tensors load instead of recomputing",
                  explanation: "When a prefix hits, the worker skips prefill math for thousands of repeated tokens and computes only the newly appended suffix. Time-to-first-token drops sharply.",
                  keyIdea: "Cache hits convert expensive prefill passes into lightweight suffix reads.",
                  caption: "Cache store supplies precomputed prefix state in milliseconds."
                },
                {
                  label: "04 \u00b7 Pin",
                  heading: "Session affinity keeps multi-turn chats warm",
                  explanation: "Routing follow-up turns from the same conversation to the same replica preserves cache locality. High hit rates compound savings across agent loops.",
                  keyIdea: "Cache-aware routing multiplies prefix reuse in multi-turn agents.",
                  caption: "Affinity router returns follow-up turns to the cache-warm host."
                },
                {
                  label: "05 \u00b7 Measure",
                  heading: "Telemetry tracks hit ratio and saved tokens",
                  explanation: "Usage records report cached versus uncached input tokens on every call. Watching cache hit ratios catches accidental prompt mutations right away.",
                  keyIdea: "Monitor prefix cache hit rate as a first-class cost and speed metric.",
                  caption: "Fast response returns with cached-token savings logged."
                }
              ]
            }),
            buildLesson({
              id: "checkpoint-snapshots",
              title: "Session Checkpoint Snapshots",
              summary: "Saving resumable workflow checkpoints so interrupted jobs pick up cleanly.",
              minutes: 5,
              level: "Intermediate",
              baseTokens: 162,
              baseLatency: 49,
              outcomes: [
                "Record deterministic checkpoints after every completed workflow step.",
                "Resume interrupted tasks without repeating already-finished side effects.",
                "Attach idempotency keys to external tool calls.",
                "Support human approval pauses that resume hours later."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Start",
                  heading: "Every workflow receives a durable run ID",
                  explanation: "Long-running analyses and approval flows outlive single HTTP requests. Assigning a unique run identifier links all steps, retries, and pauses together.",
                  keyIdea: "Durable run IDs turn fragile requests into resumable jobs.",
                  caption: "Workflow starts with a persistent run identifier."
                },
                {
                  label: "02 \u00b7 Step",
                  heading: "Model finishes one logical unit of work",
                  explanation: "Each step produces a small serializable state transition rather than mutating hidden in-memory globals. Clean boundaries make snapshotting trivial.",
                  keyIdea: "Keep workflow state serializable at every step boundary.",
                  caption: "Model completes step planning and prepares state transition."
                },
                {
                  label: "03 \u00b7 Save",
                  heading: "Checkpoint writes atomically with step index",
                  explanation: "Once a tool action finishes, the runner commits the observation and incremented step number to durable storage. If the worker crashes a millisecond later, the work is safe.",
                  keyIdea: "Commit checkpoints right after side effects succeed.",
                  caption: "Durable store commits the atomic step snapshot."
                },
                {
                  label: "04 \u00b7 Resume",
                  heading: "Replacement worker loads the latest snapshot",
                  explanation: "On restart or after user approval, any available worker restores the saved state and continues from the next unexecuted step. Idempotency keys prevent duplicate actions.",
                  keyIdea: "Checkpoints plus idempotency make recovery safe and seamless.",
                  caption: "Worker reloads the saved checkpoint to resume cleanly."
                },
                {
                  label: "05 \u00b7 Complete",
                  heading: "Final status seals the workflow history",
                  explanation: "Closing the run marks the checkpoint sequence complete and exposes the final summary. Operators can inspect the exact step timeline anytime.",
                  keyIdea: "Checkpoints double as an exact audit log for complex runs.",
                  caption: "Completed workflow returns its verified final summary."
                }
              ]
            })
          ]
        },
        {
          id: "data",
          code: "M07",
          title: "Data",
          description: "How document chunking, index freshness, and golden datasets maintain grounded accuracy.",
          lessons: [
            buildLesson({
              id: "ingestion-pipelines",
              title: "Document Ingestion & Chunking",
              summary: "Cleaning source files and slicing them along natural headings for high-precision search.",
              minutes: 5,
              level: "Beginner",
              baseTokens: 150,
              baseLatency: 47,
              outcomes: [
                "Strip navigation boilerplate before indexing source documents.",
                "Split text along headings and paragraphs instead of arbitrary character counts.",
                "Attach document title and section breadcrumbs to every chunk.",
                "Deduplicate unchanged sections during incremental re-indexing."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Parse",
                  heading: "Raw sources normalize into clean structured blocks",
                  explanation: "HTML menus, repeated footers, and broken line wraps dilute search quality. A dedicated parser extracts headings, tables, and body paragraphs cleanly.",
                  keyIdea: "Clean parsing upstream improves retrieval more than fancy rerankers downstream.",
                  caption: "Source document strips boilerplate into clean semantic blocks."
                },
                {
                  label: "02 \u00b7 Slice",
                  heading: "Chunks follow natural section boundaries",
                  explanation: "Splitting on headings keeps explanations paired with their examples rather than slicing mid-sentence. Small overlaps preserve transitions across adjacent segments.",
                  keyIdea: "Structure-aware chunking keeps complete ideas intact.",
                  caption: "Processor divides content along natural heading boundaries."
                },
                {
                  label: "03 \u00b7 Enrich",
                  heading: "Metadata headers anchor every chunk",
                  explanation: "Prepending the document title, section path, and update date helps both embedding models and human readers understand a passage out of context.",
                  keyIdea: "A chunk should still make sense when read completely on its own.",
                  caption: "Indexing tool tags each chunk with title, path, and revision."
                },
                {
                  label: "04 \u00b7 Index",
                  heading: "Vectors and lexical terms write in sync",
                  explanation: "Storing both full-text tokens and dense embeddings under the same chunk ID enables hybrid queries later. Unchanged hashes skip redundant embedding calls.",
                  keyIdea: "Content hashing makes re-indexing fast and economical.",
                  caption: "Updated chunk records commit to both lexical and vector indexes."
                },
                {
                  label: "05 \u00b7 Serve",
                  heading: "Clean chunks yield sharper grounded answers",
                  explanation: "When user questions arrive, retrieval returns focused paragraphs with clear attribution instead of noisy fragments.",
                  keyIdea: "High-signal chunks directly raise answer accuracy.",
                  caption: "Search-ready passages power crisp grounded responses."
                }
              ]
            }),
            buildLesson({
              id: "index-freshness",
              title: "Index Freshness & Drift",
              summary: "Keeping retrieval indexes aligned with live edits, deletes, and permission changes.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 168,
              baseLatency: 54,
              outcomes: [
                "Propagate document edits and deletions promptly to search indexes.",
                "Track staleness lag between source updates and index visibility.",
                "Enforce current access controls at query time, not just ingest time.",
                "Detect stale or orphaned chunks with periodic reconciliation."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Change",
                  heading: "Source updates emit lightweight change events",
                  explanation: "Whenever a policy or guide changes, an event carries the document ID and new revision stamp. Event-driven updates keep indexes far fresher than nightly full scans.",
                  keyIdea: "Incremental change feeds keep knowledge current within minutes.",
                  caption: "Document edit event triggers targeted index refresh."
                },
                {
                  label: "02 \u00b7 Diff",
                  heading: "Pipeline replaces obsolete chunks atomically",
                  explanation: "New chunk versions write under the updated revision while superseded chunks mark for removal. Readers never observe half-indexed documents.",
                  keyIdea: "Atomic swaps prevent contradictory old and new chunks appearing together.",
                  caption: "Model index coordinator swaps updated sections cleanly."
                },
                {
                  label: "03 \u00b7 Prune",
                  heading: "Deletes remove stale passages immediately",
                  explanation: "Deleted or archived docs must disappear from search quickly so agents never cite retired guidance. Periodic sweeps catch any missed tombstones.",
                  keyIdea: "Handling deletes accurately is just as important as indexing new files.",
                  caption: "Index tool purges tombstoned chunks and refreshes filters."
                },
                {
                  label: "04 \u00b7 Scope",
                  heading: "Permissions filter results at query time",
                  explanation: "Checking caller roles against current access lists during retrieval ensures revoked users cannot surface cached private passages.",
                  keyIdea: "Always apply authorization filters at retrieval time.",
                  caption: "Authorized fresh passages return to the active context."
                },
                {
                  label: "05 \u00b7 Audit",
                  heading: "Freshness metrics expose silent pipeline stalls",
                  explanation: "Measuring median and tail sync lag reveals stalled queues before users notice outdated answers.",
                  keyIdea: "Alert on index lag so stale knowledge never goes unnoticed.",
                  caption: "Up-to-date grounded response returns with current revision date."
                }
              ]
            }),
            buildLesson({
              id: "evaluation-datasets",
              title: "Golden Evaluation Datasets",
              summary: "Curating representative test cases from real failure modes to measure progress.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 178,
              baseLatency: 57,
              outcomes: [
                "Build balanced evaluation sets covering routine, edge, and adversarial cases.",
                "Pair each example with clear pass criteria instead of vague impressions.",
                "Turn every resolved production bug into a permanent regression case.",
                "Refresh holdout slices periodically to avoid overfitting prompts."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Collect",
                  heading: "Real user patterns seed the test corpus",
                  explanation: "Anonymized production scenarios reveal the phrasing, ambiguity, and edge cases that synthetic examples miss. Grouping cases by intent exposes blind spots.",
                  keyIdea: "A small set of realistic cases beats thousands of artificial prompts.",
                  caption: "Representative prompt scenarios enter the curated dataset."
                },
                {
                  label: "02 \u00b7 Label",
                  heading: "Rubrics define observable pass conditions",
                  explanation: "Each case lists concrete checks such as required tool calls, forbidden claims, or exact extracted fields. Clear rubrics keep scoring consistent across reviewers.",
                  keyIdea: "Objective rubrics turn subjective quality reviews into repeatable scores.",
                  caption: "Evaluator maps candidate output against explicit rubric checks."
                },
                {
                  label: "03 \u00b7 Run",
                  heading: "Harness scores every case reproducibly",
                  explanation: "Automated runners execute the full dataset against candidate prompt or model updates and capture pass rates plus latency distributions.",
                  keyIdea: "Run identical cases side by side before shipping any change.",
                  caption: "Evaluation runner executes tools and collects graded assertions."
                },
                {
                  label: "04 \u00b7 Compare",
                  heading: "Diffs spotlight regressions alongside wins",
                  explanation: "Aggregate averages can hide severe regressions on one critical slice. Per-category breakdowns highlight exactly which cases improved or slipped.",
                  keyIdea: "Inspect failing diffs directly instead of trusting a single overall score.",
                  caption: "Graded scorecard highlights changed cases for review."
                },
                {
                  label: "05 \u00b7 Grow",
                  heading: "Every bug fix adds a lasting guard case",
                  explanation: "Whenever an unexpected mistake occurs in production, adding a minimal reproduction to the golden set ensures it stays fixed permanently.",
                  keyIdea: "Treat your evaluation dataset as living engineering infrastructure.",
                  caption: "Updated benchmark baseline approves confident deployment."
                }
              ]
            })
          ]
        },
        {
          id: "networking",
          code: "M08",
          title: "Networking",
          description: "How streaming edge gateways and tenant quotas protect throughput under bursty traffic.",
          lessons: [
            buildLesson({
              id: "streaming-gateways",
              title: "Streaming Edge Gateways",
              summary: "Delivering incremental token streams reliably across proxies and mobile networks.",
              minutes: 5,
              level: "Beginner",
              baseTokens: 140,
              baseLatency: 34,
              outcomes: [
                "Choose server-sent events for unidirectional token streaming.",
                "Disable proxy response buffering so chunks reach clients immediately.",
                "Send periodic heartbeats to keep idle connections alive.",
                "Propagate client aborts upstream so workers stop wasted generation."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Connect",
                  heading: "Client opens a persistent streaming response",
                  explanation: "The edge gateway terminates TLS close to the user and establishes a streaming tunnel to the backend service. Early header flush confirms connection health right away.",
                  keyIdea: "Flush response headers immediately so clients know work has started.",
                  caption: "Client request opens a low-latency stream at the edge gateway."
                },
                {
                  label: "02 \u00b7 Flush",
                  heading: "Unbuffered relays forward tokens as they arrive",
                  explanation: "Intermediate proxies often buffer several kilobytes by default, making streams appear frozen. Explicit flush settings deliver each token delta smoothly.",
                  keyIdea: "Always verify intermediate proxies do not buffer streaming chunks.",
                  caption: "Model emits incremental token deltas without buffering."
                },
                {
                  label: "03 \u00b7 Heartbeat",
                  heading: "Keepalive comments survive quiet tool pauses",
                  explanation: "During slow tool execution, no output tokens flow for several seconds. Lightweight heartbeat frames prevent mobile carriers and load balancers from dropping the socket.",
                  keyIdea: "Heartbeats keep long tool-assisted streams alive across strict proxies.",
                  caption: "Gateway emits keepalive pings while tools execute downstream."
                },
                {
                  label: "04 \u00b7 Cancel",
                  heading: "Client disconnect cancels upstream compute",
                  explanation: "If a user closes the tab or presses Stop, the gateway signals cancellation to the inference worker immediately. Freeing aborted runs protects shared capacity.",
                  keyIdea: "Propagate cancellation end-to-end so abandoned streams stop burning tokens.",
                  caption: "Cancel signals flow cleanly back to stop unused compute."
                },
                {
                  label: "05 \u00b7 Close",
                  heading: "Explicit done frame completes the stream",
                  explanation: "A terminal completion event distinguishes a clean finish from an unexpected network cut. Clients can safely trigger reconnect logic only on true drops.",
                  keyIdea: "Always send a final completion marker so clients detect truncation.",
                  caption: "Final done event closes the stream cleanly on the client."
                }
              ]
            }),
            buildLesson({
              id: "rate-limits-and-quotas",
              title: "Rate Limits & Tenant Quotas",
              summary: "Balancing request rates and token budgets fairly across multi-tenant workloads.",
              minutes: 5,
              level: "Intermediate",
              baseTokens: 154,
              baseLatency: 40,
              outcomes: [
                "Limit both requests per minute and tokens per minute per tenant.",
                "Use token-bucket bursts for smooth interactive usage.",
                "Reconcile estimated pre-check tokens with actual completion usage.",
                "Return clear retry-after guidance when limits trigger."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Identify",
                  heading: "Gateway maps each call to a tenant policy",
                  explanation: "API keys or session claims resolve to a rate tier specifying request caps, token budgets, and concurrent stream limits. Policy lookup happens in sub-millisecond memory caches.",
                  keyIdea: "Enforce limits on tokens as well as requests because prompt sizes vary wildly.",
                  caption: "Incoming prompt resolves tenant quota tier at the edge."
                },
                {
                  label: "02 \u00b7 Reserve",
                  heading: "Pre-flight check reserves estimated tokens",
                  explanation: "Before work starts, the limiter deducts input tokens plus an expected completion reserve from the tenant bucket. Oversized bursts reject early before touching model workers.",
                  keyIdea: "Reserve estimated capacity upfront to prevent noisy neighbors.",
                  caption: "Limiter reserves token allowance before forwarding to the model."
                },
                {
                  label: "03 \u00b7 Meter",
                  heading: "Tool and model usage tally under one budget",
                  explanation: "Multi-step agent turns draw from the same tenant meter so runaway loops cannot bypass simple per-endpoint request caps.",
                  keyIdea: "Meter entire workflows, not just the first inbound request.",
                  caption: "Downstream tool and model work reports usage to the meter."
                },
                {
                  label: "04 \u00b7 Reconcile",
                  heading: "Unused reserve refunds once the stream ends",
                  explanation: "If a reply finishes shorter than the initial estimate, the unused token reserve returns immediately to the tenant bucket. Accurate reconciliation keeps quotas fair.",
                  keyIdea: "Refunding unused reserves avoids penalizing short replies.",
                  caption: "Actual token count reconciles and refunds leftover reserve."
                },
                {
                  label: "05 \u00b7 Inform",
                  heading: "Response headers expose remaining headroom",
                  explanation: "Returning remaining quota and reset timing allows well-behaved clients to pace batch jobs smoothly without hitting sudden errors.",
                  keyIdea: "Transparent quota headers encourage cooperative client backoff.",
                  caption: "Response delivers output paired with updated quota headers."
                }
              ]
            })
          ]
        }
      ]
    },
    {
      id: "operations",
      title: "Operations",
      description: "Live telemetry, automated anomaly detection, and resilient fallback paths for running systems.",
      modules: [
        {
          id: "observe",
          code: "M09",
          title: "Observe",
          description: "How trace spans, tail-latency budgets, and token attribution expose where time and spend go.",
          lessons: [
            buildLesson({
              id: "trace-spans",
              title: "Distributed Trace Spans",
              summary: "Stitching prompt, model, and tool timings into one end-to-end flame graph.",
              minutes: 5,
              level: "Beginner",
              baseTokens: 146,
              baseLatency: 44,
              outcomes: [
                "Propagate one trace ID across gateway, model, and tool hops.",
                "Record structured attributes like model version, token count, and status.",
                "Pinpoint whether slowness came from queueing, model decode, or tools.",
                "Redact sensitive user text before shipping telemetry logs."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Tag",
                  heading: "Root span opens with a unique trace ID",
                  explanation: "At request entry, the gateway creates a root span carrying route name, tenant tier, and trace context headers. Every downstream hop inherits this identifier.",
                  keyIdea: "One shared trace ID connects every step of an AI request.",
                  caption: "Root trace span begins as the prompt enters the gateway."
                },
                {
                  label: "02 \u00b7 Record",
                  heading: "Model span captures version and token timing",
                  explanation: "Child spans wrap each model call, logging prompt tokens, output tokens, cache hits, and time-to-first-token. Version tags simplify root-cause comparisons.",
                  keyIdea: "Always log model revision and prompt version on every model span.",
                  caption: "Model span records token counts and first-token latency."
                },
                {
                  label: "03 \u00b7 Branch",
                  heading: "Tool spans expose hidden external slowdowns",
                  explanation: "Wrapping every retrieval query and API call in its own span immediately reveals whether a slow answer came from the model or a sluggish downstream dependency.",
                  keyIdea: "Tool spans prevent blaming the model for slow external services.",
                  caption: "Child span times the external tool invocation separately."
                },
                {
                  label: "04 \u00b7 Redact",
                  heading: "Privacy filters scrub sensitive fields at export",
                  explanation: "Before traces leave the service boundary, redaction rules mask credentials and personal identifiers while preserving lengths, error types, and timings.",
                  keyIdea: "Observe structure and timings safely without leaking private text.",
                  caption: "Sanitized span attributes export to the observability store."
                },
                {
                  label: "05 \u00b7 Inspect",
                  heading: "Flame graphs make bottlenecks obvious in seconds",
                  explanation: "Engineers open one trace view and see exact sequential versus parallel durations across the whole turn.",
                  keyIdea: "End-to-end traces shrink debugging time from hours to minutes.",
                  caption: "Complete trace closes cleanly alongside the user response."
                }
              ]
            }),
            buildLesson({
              id: "latency-budgets",
              title: "Tail Latency & Budgets",
              summary: "Measuring p50, p95, and p99 budgets across first-token wait and total duration.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 172,
              baseLatency: 65,
              outcomes: [
                "Set separate targets for time-to-first-token and full completion.",
                "Focus engineering effort on p95 and p99 outliers rather than averages.",
                "Allocate explicit millisecond budgets to retrieval, routing, and tools.",
                "Spot compounding tail delays inside multi-turn loops."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Budget",
                  heading: "Interactive flows split total latency into stages",
                  explanation: "Users judge responsiveness by how quickly the first meaningful feedback appears. Assigning clear budgets to intake, retrieval, and prefill exposes slippage early.",
                  keyIdea: "Averages hide slow user experiences; budget at p95 and p99.",
                  caption: "Request enters with explicit per-stage millisecond budgets."
                },
                {
                  label: "02 \u00b7 First Token",
                  heading: "Prefill and queueing dominate initial wait",
                  explanation: "Long system prompts, cache misses, and crowded queues directly stretch time-to-first-token. Keeping prompts concise pays immediate latency dividends.",
                  keyIdea: "Time-to-first-token is the single strongest driver of perceived speed.",
                  caption: "Model prefill stage consumes the primary first-token slice."
                },
                {
                  label: "03 \u00b7 Compound",
                  heading: "Sequential tool hops multiply tail variance",
                  explanation: "When a workflow chains four sequential calls, hitting a single p95 delay on any hop slows the whole request. Parallel calls and strict timeouts flatten the tail.",
                  keyIdea: "Each sequential hop raises the odds of hitting a slow tail outlier.",
                  caption: "Tool timeout caps prevent one slow call from blowing the budget."
                },
                {
                  label: "04 \u00b7 Slice",
                  heading: "Percentiles break down by route and prompt size",
                  explanation: "Grouping latency histograms by workflow type prevents short chat turns from masking slow document analyses.",
                  keyIdea: "Segment latency metrics by workload shape for clear signals.",
                  caption: "Stage timings return to update route-specific p95 histograms."
                },
                {
                  label: "05 \u00b7 Enforce",
                  heading: "Budget alerts trigger before users complain",
                  explanation: "Alerting on sustained p95 drift gives teams time to tune batching, caches, or timeouts while experience remains healthy.",
                  keyIdea: "Track budget burn rate so latency regressions are caught early.",
                  caption: "Within-budget response completes and logs final percentile metrics."
                }
              ]
            }),
            buildLesson({
              id: "cost-attribution",
              title: "Token Cost Attribution",
              summary: "Tagging every request by feature and workflow so spend stays transparent.",
              minutes: 4,
              level: "Beginner",
              baseTokens: 136,
              baseLatency: 39,
              outcomes: [
                "Attach feature, workflow, and environment tags to every model call.",
                "Separate input, cached-input, and output token pricing accurately.",
                "Identify top-spending prompts and runaway retry loops quickly.",
                "Compare cost per successful task rather than raw token volume alone."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Label",
                  heading: "Every call carries ownership tags",
                  explanation: "Tagging requests with feature name and workflow ID maps raw token bills directly to product capabilities. Untagged traffic makes optimization guesswork.",
                  keyIdea: "Never ship a new AI feature without a cost-attribution tag.",
                  caption: "Prompt carries feature and environment billing metadata."
                },
                {
                  label: "02 \u00b7 Weight",
                  heading: "Output tokens usually cost more than input tokens",
                  explanation: "Because decode steps are memory-bound and sequential, generated tokens carry higher unit pricing than cached or fresh input tokens. Concise response formatting saves real budget.",
                  keyIdea: "Distinguish input, cached, and output token weights in cost models.",
                  caption: "Model usage ledger weights input and output tokens distinctly."
                },
                {
                  label: "03 \u00b7 Rollup",
                  heading: "Multi-step runs sum across every turn and retry",
                  explanation: "A cheap single turn becomes expensive if a loop retries six times with full history attached. Rolling up cost by workflow ID reveals true task economics.",
                  keyIdea: "Measure cost per completed user task, not per individual API call.",
                  caption: "Tool and retry turns aggregate into the parent workflow total."
                },
                {
                  label: "04 \u00b7 Spot",
                  heading: "Unit-cost dashboards surface quick wins",
                  explanation: "Sorting features by spend highlights high-volume tasks where smaller models, prefix caching, or shorter schemas deliver immediate savings.",
                  keyIdea: "Optimize the top two workflows before micro-tuning minor routes.",
                  caption: "Cost metrics flow back into feature-level daily summaries."
                },
                {
                  label: "05 \u00b7 Report",
                  heading: "Teams see cost alongside quality and speed",
                  explanation: "Reviewing cost next to task success rate ensures optimizations preserve quality instead of creating frustrated retries.",
                  keyIdea: "The cheapest call is the one that succeeds accurately on the first try.",
                  caption: "Completed request logs transparent unit economics."
                }
              ]
            })
          ]
        },
        {
          id: "detect",
          code: "M10",
          title: "Detect",
          description: "How quality alerts and latency anomaly monitors catch silent regressions early.",
          lessons: [
            buildLesson({
              id: "quality-regression",
              title: "Quality Regression Alerts",
              summary: "Catching subtle drops in accuracy, format compliance, and citation fidelity.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 184,
              baseLatency: 59,
              outcomes: [
                "Monitor deterministic checks like schema validity and empty replies continuously.",
                "Sample live traffic for offline rubric grading.",
                "Track user thumbs, edits, and immediate re-asks as quality signals.",
                "Tie quality drops directly to recent prompt or model changes."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Sample",
                  heading: "Live traffic streams into lightweight quality checks",
                  explanation: "Even when HTTP status codes stay 200 OK, subtle prompt edits can break output structure or tone. Continuous checks catch silent semantic failures.",
                  keyIdea: "A 200 OK response does not guarantee a correct answer.",
                  caption: "Sampled live request enters the background quality pipeline."
                },
                {
                  label: "02 \u00b7 Verify",
                  heading: "Deterministic validators check format in real time",
                  explanation: "Fast checks verify JSON validity, required sections, and refusal rates on 100% of responses with near-zero overhead. Spikes trigger immediate warnings.",
                  keyIdea: "Run cheap deterministic format checks on every response.",
                  caption: "Model output passes real-time schema and completeness checks."
                },
                {
                  label: "03 \u00b7 Grade",
                  heading: "Async evaluators score sampled answers",
                  explanation: "Background evaluators inspect a stratified sample for grounding, clarity, and policy alignment against golden rubrics without slowing down live users.",
                  keyIdea: "Asynchronous grading measures nuance without adding user latency.",
                  caption: "Offline grading tool scores sampled traces against rubrics."
                },
                {
                  label: "04 \u00b7 Correlate",
                  heading: "Signals align against deployment markers",
                  explanation: "Overlaying format failures and user retry spikes onto release timestamps immediately points to the offending config, index, or model change.",
                  keyIdea: "Always chart quality signals alongside release markers.",
                  caption: "Regression detector links score dip to a recent config change."
                },
                {
                  label: "05 \u00b7 Alert",
                  heading: "Actionable alerts attach concrete failing examples",
                  explanation: "Instead of paging on a bare percentage drop, alerts link directly to representative anonymized traces so engineers diagnose causes fast.",
                  keyIdea: "Pair every quality alert with sample failing traces.",
                  caption: "Alert payload surfaces root cause and sample trace links."
                }
              ]
            }),
            buildLesson({
              id: "anomaly-signals",
              title: "Latency & Error Anomalies",
              summary: "Spotting sudden spikes in timeouts, rate limits, and tool failures automatically.",
              minutes: 5,
              level: "Intermediate",
              baseTokens: 160,
              baseLatency: 51,
              outcomes: [
                "Separate transient client errors from systemic backend failures.",
                "Compare current error rates against rolling time-of-day baselines.",
                "Detect silent stalls where output length drops unexpectedly.",
                "Group correlated alerts to avoid operator fatigue."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Baseline",
                  heading: "Rolling windows model normal traffic rhythm",
                  explanation: "Traffic volume and prompt length shift naturally between business hours and nights. Baseline bands prevent noisy false alarms during routine peaks.",
                  keyIdea: "Seasonality-aware baselines catch real anomalies with fewer false pages.",
                  caption: "Incoming telemetry compares against rolling baseline bands."
                },
                {
                  label: "02 \u00b7 Classify",
                  heading: "Errors split by provider, route, and status class",
                  explanation: "Separating quota rejections, upstream timeouts, and malformed tool replies prevents distinct root causes from blending into one blurry error graph.",
                  keyIdea: "Granular error categories accelerate triage.",
                  caption: "Classifier separates model timeouts from tool schema errors."
                },
                {
                  label: "03 \u00b7 Probe",
                  heading: "Synthetic canaries verify end-to-end health",
                  explanation: "Lightweight scheduled probes run fixed prompts every minute to verify connectivity and latency even when organic user traffic is quiet.",
                  keyIdea: "Synthetic probes catch outages before the first user arrives.",
                  caption: "Canary probe verifies live model and tool responsiveness."
                },
                {
                  label: "04 \u00b7 Dedup",
                  heading: "Correlated symptoms merge into one incident",
                  explanation: "When a single downstream database slows down, dozens of routes spike together. Grouping alerts by shared dependency keeps incident response calm and focused.",
                  keyIdea: "Alert on root dependencies rather than paging on every symptom.",
                  caption: "Detector groups linked tool slowdowns into a single signal."
                },
                {
                  label: "05 \u00b7 Escalate",
                  heading: "Clear runbook links guide immediate mitigation",
                  explanation: "Every high-priority alert points straight to the matching fallback switch or rollback playbook so recovery takes minutes.",
                  keyIdea: "Every page should map directly to a concrete mitigation action.",
                  caption: "Consolidated anomaly notice dispatches with runbook steps."
                }
              ]
            })
          ]
        },
        {
          id: "heal",
          code: "M11",
          title: "Heal",
          description: "How fallback model routing and tool circuit breakers preserve service during partial outages.",
          lessons: [
            buildLesson({
              id: "fallback-routing",
              title: "Model Fallback Routing",
              summary: "Failing over gracefully to backup regions or lighter models during provider outages.",
              minutes: 5,
              level: "Intermediate",
              baseTokens: 166,
              baseLatency: 53,
              outcomes: [
                "Define ordered fallback tiers with compatible prompt contracts.",
                "Trigger failover on fast connect timeouts and 5xx bursts.",
                "Prevent retry storms with jittered backoff and retry budgets.",
                "Tag fallback responses so telemetry tracks degraded periods."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Primary",
                  heading: "Router attempts the preferred primary endpoint",
                  explanation: "Under normal conditions, requests flow to the primary model tier tuned for best quality and lowest latency. A tight connect timeout guards against silent hangs.",
                  keyIdea: "Fast failure detection is the prerequisite for seamless fallback.",
                  caption: "Prompt routes first to the primary regional model pool."
                },
                {
                  label: "02 \u00b7 Detect",
                  heading: "Health tracker spots elevated primary failures",
                  explanation: "When consecutive timeouts or 5xx responses cross a short threshold, the router marks the primary pool degraded rather than making every caller wait out a full timeout.",
                  keyIdea: "Shared health state protects callers from repeating known timeouts.",
                  caption: "Health monitor flags elevated errors on the primary pool."
                },
                {
                  label: "03 \u00b7 Failover",
                  heading: "Traffic shifts to a pre-tested secondary tier",
                  explanation: "The router translates parameters cleanly and forwards the request to a backup region or smaller standby model whose prompt compatibility was verified in advance.",
                  keyIdea: "Test fallback paths regularly so they work when you actually need them.",
                  caption: "Router dispatches seamlessly to the healthy backup target."
                },
                {
                  label: "04 \u00b7 Probe",
                  heading: "Gradual probes test primary recovery",
                  explanation: "While backup serves users, a small trickle of probe traffic checks whether the primary pool has stabilized. Recovery shifts traffic back smoothly to avoid sudden spikes.",
                  keyIdea: "Ramp traffic back gradually instead of flipping 100% at once.",
                  caption: "Recovery probes confirm primary health before restoring traffic."
                },
                {
                  label: "05 \u00b7 Record",
                  heading: "Users stay unblocked while failover logs clearly",
                  explanation: "Responses complete reliably while trace metadata flags the fallback tier used. Teams review incidents calmly once stability returns.",
                  keyIdea: "Degraded continuity beats hard downtime for user-facing systems.",
                  caption: "Fallback response returns smoothly with tier metadata logged."
                }
              ]
            }),
            buildLesson({
              id: "circuit-breakers",
              title: "Tool Circuit Breakers",
              summary: "Isolating unhealthy external tools quickly so slow dependencies never stall agents.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 176,
              baseLatency: 48,
              outcomes: [
                "Use closed, open, and half-open circuit states around external tools.",
                "Return fast degraded notices to the model when a circuit opens.",
                "Prevent cascading worker exhaustion when one dependency hangs.",
                "Restore tool calls automatically after successful half-open probes."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Closed",
                  heading: "Healthy tool calls pass through normally",
                  explanation: "In the closed state, every tool invocation runs normally while a sliding counter tracks latency and failure ratios. Overhead is negligible.",
                  keyIdea: "Circuit breakers sit quietly until a dependency starts misbehaving.",
                  caption: "Normal request flows through the closed circuit wrapper."
                },
                {
                  label: "02 \u00b7 Trip",
                  heading: "Repeated timeouts trip the breaker open",
                  explanation: "If an external search or billing API hangs past its timeout across multiple calls, the breaker flips open. Workers stop piling up waiting threads.",
                  keyIdea: "Failing fast preserves capacity for all healthy features.",
                  caption: "Model call sees elevated tool failure rate trip the breaker."
                },
                {
                  label: "03 \u00b7 Short-Circuit",
                  heading: "Open breaker returns an immediate fallback message",
                  explanation: "Instead of waiting ten seconds to fail again, the tool wrapper immediately tells the model the service is temporarily unavailable. The agent can answer with cached facts or inform the user cleanly.",
                  keyIdea: "Let the model know a tool is unavailable so it adapts gracefully.",
                  caption: "Open circuit short-circuits instantly with a clear status note."
                },
                {
                  label: "04 \u00b7 Half-Open",
                  heading: "A single trial call tests whether health returned",
                  explanation: "After a cool-down timer, the breaker enters half-open mode and permits a few test calls through. Success closes the circuit; failure resets the cooldown.",
                  keyIdea: "Half-open probing enables automatic self-healing without manual resets.",
                  caption: "Half-open probe succeeds and re-enables the recovered tool."
                },
                {
                  label: "05 \u00b7 Protect",
                  heading: "Core assistant remains responsive throughout",
                  explanation: "Even while one integration struggles, unrelated tools and core responses keep running smoothly without cascading outages.",
                  keyIdea: "Isolation keeps single-tool incidents local instead of system-wide.",
                  caption: "Protected workflow finishes cleanly despite transient tool issues."
                }
              ]
            })
          ]
        }
      ]
    },
    {
      id: "delivery",
      title: "Delivery",
      description: "Versioned prompts, automated evaluations, and progressive rollouts that keep releases safe.",
      modules: [
        {
          id: "pipelines",
          code: "M12",
          title: "Pipelines",
          description: "How prompt versioning, pre-merge evals, and deterministic replay verify changes before ship.",
          lessons: [
            buildLesson({
              id: "prompt-versioning",
              title: "Prompt & Config Versioning",
              summary: "Managing prompts, schemas, and model settings as reviewed, versioned artifacts.",
              minutes: 5,
              level: "Beginner",
              baseTokens: 138,
              baseLatency: 41,
              outcomes: [
                "Keep prompt templates, tool schemas, and decoding params in one versioned bundle.",
                "Review prompt edits with diffs and rationale just like application code.",
                "Pin production traffic to immutable release labels.",
                "Correlate every live trace to its exact prompt bundle version."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Bundle",
                  heading: "Prompt, schema, and parameters move together",
                  explanation: "Changing a tool description without updating instructions causes subtle drift. Packaging instructions, schemas, and decoding knobs in one bundle keeps them aligned.",
                  keyIdea: "Version the entire prompt bundle as a single atomic unit.",
                  caption: "Versioned prompt bundle enters review with clear diff context."
                },
                {
                  label: "02 \u00b7 Review",
                  heading: "Clear diffs explain why wording changed",
                  explanation: "Peer review checks for ambiguous rules, accidental length bloat, and unintended tone shifts before changes merge.",
                  keyIdea: "Treat prompt edits with the same review discipline as source code.",
                  caption: "Model test pass verifies behavior against the updated bundle."
                },
                {
                  label: "03 \u00b7 Label",
                  heading: "Immutable release tags replace ad-hoc edits",
                  explanation: "Publishing creates a numbered snapshot rather than mutating a live string in place. Environments simply point to the chosen version tag.",
                  keyIdea: "Immutable tags make instant rollbacks effortless.",
                  caption: "Config registry publishes an immutable versioned bundle."
                },
                {
                  label: "04 \u00b7 Bind",
                  heading: "Runtime loads the pinned tag and logs its ID",
                  explanation: "Workers cache the active bundle locally and stamp every telemetry record with its exact revision ID.",
                  keyIdea: "Stamping revision IDs on traces links live outcomes to exact edits.",
                  caption: "Runtime binds the pinned revision and confirms checksum."
                },
                {
                  label: "05 \u00b7 Trace",
                  heading: "Every response stays auditable back to source",
                  explanation: "When questions arise weeks later, engineers can inspect the exact prompt and parameters that produced any past result.",
                  keyIdea: "Reproducibility starts with disciplined configuration versioning.",
                  caption: "Auditable response streams out tagged with bundle revision."
                }
              ]
            }),
            buildLesson({
              id: "automated-evals",
              title: "Automated Pre-Merge Evals",
              summary: "Gating pull requests with fast smoke checks and targeted regression suites.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 190,
              baseLatency: 61,
              outcomes: [
                "Run fast deterministic unit checks on every commit.",
                "Trigger targeted model evaluation suites when prompts or tools change.",
                "Compare candidate scores against the main branch baseline.",
                "Keep CI feedback fast enough that engineers actually trust and use it."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Trigger",
                  heading: "Prompt or schema diffs launch targeted suites",
                  explanation: "File-path triggers run relevant evaluation slices automatically whenever instructions, retrieval logic, or tool contracts change.",
                  keyIdea: "Run the right slice automatically so checks stay fast and relevant.",
                  caption: "Candidate change triggers the automated evaluation workflow."
                },
                {
                  label: "02 \u00b7 Smoke",
                  heading: "Fast structural assertions catch obvious breaks",
                  explanation: "Before spending model tokens, unit checks verify template placeholders, JSON schemas, and token length ceilings in milliseconds.",
                  keyIdea: "Fail fast on syntax and schema bugs before running model evals.",
                  caption: "Model harness validates candidate prompt templates and budgets."
                },
                {
                  label: "03 \u00b7 Benchmark",
                  heading: "Suite evaluates golden cases in parallel",
                  explanation: "The pipeline runs curated test prompts concurrently against a sandboxed environment and records pass rate, tool accuracy, and latency.",
                  keyIdea: "Parallel evaluation keeps pull-request feedback within minutes.",
                  caption: "Sandbox runner grades tool calls and rubric assertions."
                },
                {
                  label: "04 \u00b7 Diff",
                  heading: "Scorecard compares candidate versus baseline",
                  explanation: "A concise pull-request summary lists newly passing cases, newly failing cases, and token deltas so reviewers decide with evidence.",
                  keyIdea: "Delta reports focus attention on real behavioral changes.",
                  caption: "Baseline comparison highlights regressions before merge."
                },
                {
                  label: "05 \u00b7 Gate",
                  heading: "Passing thresholds approve safe promotion",
                  explanation: "Changes that satisfy quality and budget gates merge cleanly into the release pipeline without manual spreadsheet juggling.",
                  keyIdea: "Automated eval gates turn quality standards into daily habit.",
                  caption: "Approved change advances cleanly toward staged release."
                }
              ]
            }),
            buildLesson({
              id: "sandbox-replay",
              title: "Deterministic Sandbox Replay",
              summary: "Replaying recorded tool observations offline to debug agent behavior safely.",
              minutes: 6,
              level: "Intermediate",
              baseTokens: 182,
              baseLatency: 52,
              outcomes: [
                "Record sanitized tool responses alongside production traces.",
                "Replay multi-turn sessions locally without touching live customer data.",
                "Test prompt fixes against exact historical edge cases.",
                "Keep external side effects mocked during offline debugging."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Capture",
                  heading: "Sanitized session recordings preserve key inputs",
                  explanation: "Capturing the initial prompt and each returned tool observation creates a self-contained replay fixture. Sensitive tokens are scrubbed automatically.",
                  keyIdea: "Recorded fixtures capture messy real-world inputs cleanly.",
                  caption: "Sanitized replay fixture loads into the local sandbox."
                },
                {
                  label: "02 \u00b7 Stub",
                  heading: "Mock tool layer replays recorded observations",
                  explanation: "Instead of hitting live APIs or mutating production records, the sandbox serves the captured tool outputs deterministically.",
                  keyIdea: "Stubbed tools let you test agent fixes safely with zero side effects.",
                  caption: "Model runs new prompt logic against the replay harness."
                },
                {
                  label: "03 \u00b7 Step",
                  heading: "Engineer inspects diverging turns side by side",
                  explanation: "Comparing the original trace against the replayed run shows the exact turn where the updated prompt chose a better tool or avoided a mistake.",
                  keyIdea: "Side-by-side trace diffs pinpoint behavioral shifts immediately.",
                  caption: "Sandbox tool returns recorded payload without external calls."
                },
                {
                  label: "04 \u00b7 Verify",
                  heading: "Assertions confirm the original bug is resolved",
                  explanation: "Once the replayed trace passes all checks, the fixture converts directly into a permanent regression test.",
                  keyIdea: "Turn every debugged replay into a reusable regression case.",
                  caption: "Verified replay result confirms safe fix behavior."
                },
                {
                  label: "05 \u00b7 Ship",
                  heading: "Confident fixes move forward without guesswork",
                  explanation: "Offline replay shortens the debug loop from days of waiting on live traffic to minutes of deterministic local verification.",
                  keyIdea: "Deterministic replay makes agent debugging calm and repeatable.",
                  caption: "Validated fix returns ready for canary rollout."
                }
              ]
            })
          ]
        },
        {
          id: "releases",
          code: "M13",
          title: "Releases",
          description: "How canary traffic splits, runtime flags, and instant rollbacks control production exposure.",
          lessons: [
            buildLesson({
              id: "canary-rollouts",
              title: "Canary Traffic Splits",
              summary: "Exposing new prompts and models to a small slice of traffic before full rollout.",
              minutes: 5,
              level: "Beginner",
              baseTokens: 156,
              baseLatency: 45,
              outcomes: [
                "Route a small sticky percentage of sessions to the candidate version.",
                "Compare canary latency, errors, and quality directly against control.",
                "Promote in measured steps such as 5%, 25%, and 100%.",
                "Halt automatically if canary guardrails drift."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Split",
                  heading: "Traffic router assigns a small canary cohort",
                  explanation: "Deterministic session hashing sends 5% of sessions to the new release while keeping individual users on one consistent version throughout their chat.",
                  keyIdea: "Sticky session bucketing prevents jarring mid-conversation flips.",
                  caption: "Edge router assigns a 5% sticky slice to the candidate release."
                },
                {
                  label: "02 \u00b7 Serve",
                  heading: "Control and canary run side by side",
                  explanation: "Running both versions under identical live load removes time-of-day bias from comparisons. Both pools emit identical structured telemetry.",
                  keyIdea: "Side-by-side comparison isolates true release impact.",
                  caption: "Canary model handles live traffic alongside the stable baseline."
                },
                {
                  label: "03 \u00b7 Watch",
                  heading: "Guardrail monitors check errors and token spikes",
                  explanation: "Automated monitors watch format validity, latency p95, and cost per turn across the canary cohort during the bake window.",
                  keyIdea: "Always define concrete pass guardrails before raising traffic.",
                  caption: "Telemetry tools compare canary metrics against control bounds."
                },
                {
                  label: "04 \u00b7 Ramp",
                  heading: "Healthy cohorts step smoothly to wider reach",
                  explanation: "After passing each bake interval cleanly, traffic steps from 5% to 25% and then full rollout with zero user disruption.",
                  keyIdea: "Staged ramps shrink the blast radius of unexpected edge cases.",
                  caption: "Healthy guardrail checks approve the next traffic step."
                },
                {
                  label: "05 \u00b7 Promote",
                  heading: "Verified release becomes the new stable baseline",
                  explanation: "Once 100% promoted, the previous version remains warm briefly as a fast fallback before retiring.",
                  keyIdea: "Keep the prior version ready until post-release stability settles.",
                  caption: "Promoted release serves all users with verified health."
                }
              ]
            }),
            buildLesson({
              id: "feature-flags",
              title: "Runtime Feature Flags",
              summary: "Decoupling code deployment from feature activation with targeted runtime controls.",
              minutes: 4,
              level: "Beginner",
              baseTokens: 134,
              baseLatency: 37,
              outcomes: [
                "Gate risky tools and experimental models behind runtime flags.",
                "Target internal staff first before opening features to broader groups.",
                "Disable misbehaving capabilities instantly without redeploying code.",
                "Clean up retired flags promptly so logic stays readable."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Evaluate",
                  heading: "Request context evaluates active flag rules",
                  explanation: "On entry, a local in-memory ruleset checks tenant tier, workspace opt-in, and rollout percentage in microseconds without extra network hops.",
                  keyIdea: "Evaluate flags locally from cached rules so they add near-zero latency.",
                  caption: "Request evaluates cached runtime flag rules at entry."
                },
                {
                  label: "02 \u00b7 Gate",
                  heading: "Flags tailor available tools and model tiers",
                  explanation: "Turning a new tool on for internal testers only requires flipping a targeting rule rather than maintaining separate code branches.",
                  keyIdea: "Runtime flags decouple shipping code from exposing behavior.",
                  caption: "Model session receives only the capabilities enabled by flags."
                },
                {
                  label: "03 \u00b7 Override",
                  heading: "Kill switches disable faulty tools in seconds",
                  explanation: "If an experimental integration starts failing, toggling its flag off immediately removes it from active sessions while keeping the rest of the product online.",
                  keyIdea: "Every new external tool deserves an instant kill switch.",
                  caption: "Flag override safely bypasses a degraded experimental tool."
                },
                {
                  label: "04 \u00b7 Audit",
                  heading: "Flag state logs with every session trace",
                  explanation: "Recording active flag values on each trace makes it obvious why two requests followed different code paths.",
                  keyIdea: "Log evaluated flag states so debugging stays transparent.",
                  caption: "Active flag snapshot attaches cleanly to telemetry."
                },
                {
                  label: "05 \u00b7 Tidy",
                  heading: "Completed rollouts retire temporary flags",
                  explanation: "Once a feature stabilizes at 100%, removing stale flag branches keeps the codebase clean and easy to reason about.",
                  keyIdea: "Give temporary rollout flags an explicit cleanup date.",
                  caption: "Flag-controlled response completes cleanly for the user."
                }
              ]
            }),
            buildLesson({
              id: "safe-rollbacks",
              title: "Instant Rollback Playbooks",
              summary: "Reverting faulty prompt or routing releases cleanly within seconds.",
              minutes: 5,
              level: "Intermediate",
              baseTokens: 164,
              baseLatency: 46,
              outcomes: [
                "Keep previous prompt bundles and routing configs instantly selectable.",
                "Automate rollback triggers when severe error thresholds breach.",
                "Verify system recovery on live metrics right after reverting.",
                "Capture post-incident lessons as new pre-merge evaluation checks."
              ],
              scenes: [
                {
                  label: "01 \u00b7 Breach",
                  heading: "Severe guardrail breach halts the active rollout",
                  explanation: "When schema errors or latency timeouts cross an emergency threshold, the release controller stops ramping immediately instead of waiting for manual review.",
                  keyIdea: "Automate halt conditions so regressions stop growing at once.",
                  caption: "Guardrail breach flags the newly deployed revision."
                },
                {
                  label: "02 \u00b7 Revert",
                  heading: "Pointer flips back to the last known-good tag",
                  explanation: "Because bundles are immutable, rolling back simply repoints the active alias to the prior validated tag without rebuilding or redeploying containers.",
                  keyIdea: "Alias swaps turn multi-minute redeploys into sub-second rollbacks.",
                  caption: "Release controller restores the last known-good bundle tag."
                },
                {
                  label: "03 \u00b7 Propagate",
                  heading: "Workers refresh config and clear bad caches",
                  explanation: "Active replicas pick up the restored tag promptly and flush incompatible prompt-prefix keys so recovery takes effect across every node.",
                  keyIdea: "Remember to invalidate incompatible caches during rollback.",
                  caption: "Control plane syncs restored state across active workers."
                },
                {
                  label: "04 \u00b7 Confirm",
                  heading: "Live dashboards verify metrics return to normal",
                  explanation: "Operators confirm error rates, format validity, and p95 latency drop back inside baseline bands before closing the incident.",
                  keyIdea: "A rollback is only finished once live recovery metrics confirm it.",
                  caption: "Live telemetry confirms error and latency metrics stabilized."
                },
                {
                  label: "05 \u00b7 Learn",
                  heading: "Post-incident trace strengthens the eval suite",
                  explanation: "The failing scenario enters the golden test set so future releases catch the same edge case automatically before reaching users.",
                  keyIdea: "Close every rollback by adding a guard test that prevents recurrence.",
                  caption: "Stable service resumes while the new regression guard saves."
                }
              ]
            })
          ]
        }
      ]
    }
  ];

  /* ==========================================================================
     FLATTENED INDEXES FOR FAST LOOKUP
     ========================================================================== */
  const ALL_LESSONS = [];
  const LESSON_MAP = new Map();
  const MODULE_MAP = new Map();

  COURSE_DATA.forEach(function (track, trackIndex) {
    track.modules.forEach(function (mod, modLocalIndex) {
      const modEntry = {
        id: mod.id,
        code: mod.code,
        title: mod.title,
        trackId: track.id,
        trackTitle: track.title,
        trackIndex: trackIndex,
        moduleIndex: MODULE_MAP.size,
        lessons: mod.lessons
      };
      MODULE_MAP.set(mod.id, modEntry);

      mod.lessons.forEach(function (lesson) {
        const enriched = Object.assign({}, lesson, {
          trackId: track.id,
          trackTitle: track.title,
          trackIndex: trackIndex,
          moduleId: mod.id,
          moduleCode: mod.code,
          moduleTitle: mod.title,
          globalIndex: ALL_LESSONS.length
        });
        ALL_LESSONS.push(enriched);
        LESSON_MAP.set(enriched.id, enriched);
      });
    });
  });

  const TOTAL_LESSONS = ALL_LESSONS.length;
  const FIRST_LESSON_ID = ALL_LESSONS[0].id;

  /* ==========================================================================
     PERSISTED STATE (concept-atlas-progress-v1)
     ========================================================================== */
  function loadProgress() {
    const fallback = {
      completed: [],
      lastLesson: FIRST_LESSON_ID,
      lastScene: 0,
      appearance: "light"
    };
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return fallback;
      const completed = Array.isArray(parsed.completed)
        ? parsed.completed.filter(function (id) { return LESSON_MAP.has(id); })
        : [];
      const lastLesson = typeof parsed.lastLesson === "string" && LESSON_MAP.has(parsed.lastLesson)
        ? parsed.lastLesson
        : FIRST_LESSON_ID;
      const lastScene = Number.isInteger(parsed.lastScene) && parsed.lastScene >= 0 && parsed.lastScene < 5
        ? parsed.lastScene
        : 0;
      const appearance = parsed.appearance === "dark" ? "dark" : "light";
      return {
        completed: Array.from(new Set(completed)),
        lastLesson: lastLesson,
        lastScene: lastScene,
        appearance: appearance
      };
    } catch (_err) {
      return fallback;
    }
  }

  function saveProgress() {
    try {
      const payload = {
        completed: Array.from(state.completed),
        lastLesson: state.lastLesson,
        lastScene: state.lastScene,
        appearance: state.appearance
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_err) {
      // Ignore storage quota or privacy-mode errors gracefully
    }
  }

  const initial = loadProgress();
  const state = {
    view: "home",
    completed: new Set(initial.completed),
    lastLesson: initial.lastLesson,
    lastScene: initial.lastScene,
    appearance: initial.appearance,
    currentLessonId: initial.lastLesson,
    currentScene: initial.lastScene,
    activeTab: "explain",
    searchQuery: "",
    expandedModules: new Set([LESSON_MAP.get(initial.lastLesson).moduleId]),
    isPlaying: false,
    playTimer: null,
    drawerOpen: false
  };

  /* ==========================================================================
     DOM REFERENCES
     ========================================================================== */
  const skipLink = document.querySelector(".skip-link");

  // Home elements
  const homeView = document.getElementById("home-view");
  const startLearningLink = document.getElementById("start-learning-link");
  const courseOutlineLink = document.getElementById("course-outline-link");
  const resumeLearningSep = document.getElementById("resume-learning-sep");
  const resumeLearningLink = document.getElementById("resume-learning-link");
  const homeProgressText = document.getElementById("home-progress-text");
  const homeTracksEl = document.getElementById("home-tracks");

  // Lesson view elements
  const lessonView = document.getElementById("lesson-view");
  const breadcrumbList = document.getElementById("breadcrumb-list");
  const sidebarEl = document.getElementById("course-sidebar");
  const sidebarOpenBtn = document.getElementById("sidebar-open-btn");
  const sidebarCloseBtn = document.getElementById("sidebar-close-btn");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const sidebarProgressText = document.getElementById("sidebar-progress-text");
  const sidebarProgressBarWrap = document.getElementById("sidebar-progress-bar-wrap");
  const sidebarProgressFill = document.getElementById("sidebar-progress-fill");
  const sidebarSearchInput = document.getElementById("sidebar-search");
  const sidebarNavEl = document.getElementById("sidebar-nav");

  // Stage elements
  const stageModuleChip = document.getElementById("stage-module-chip");
  const stageModuleName = document.getElementById("stage-module-name");
  const stageLessonTitle = document.getElementById("stage-lesson-title");
  const stageLessonSummary = document.getElementById("stage-lesson-summary");
  const stageLevelChip = document.getElementById("stage-level-chip");
  const stageMinutesChip = document.getElementById("stage-minutes-chip");
  const stageSceneLabel = document.getElementById("stage-scene-label");
  const stageSceneCounter = document.getElementById("stage-scene-counter");
  const statInputTokens = document.getElementById("stat-input-tokens");
  const statOutputTokens = document.getElementById("stat-output-tokens");
  const statLatency = document.getElementById("stat-latency");
  const statCost = document.getElementById("stat-cost");
  const diagramPanel = document.getElementById("diagram-panel");
  const diagramHudStep = document.getElementById("diagram-hud-step");
  const diagramActiveBadge = document.getElementById("diagram-active-badge");
  const diagramFlowBadge = document.getElementById("diagram-flow-badge");
  const nodePromptSub = document.getElementById("node-prompt-sub");
  const nodeModelSub = document.getElementById("node-model-sub");
  const nodeToolsSub = document.getElementById("node-tools-sub");
  const diagramCaption = document.getElementById("diagram-caption");
  const sceneTimelineEl = document.getElementById("scene-timeline");
  const btnPrevScene = document.getElementById("btn-prev-scene");
  const btnPlayPause = document.getElementById("btn-play-pause");
  const playPauseLabel = document.getElementById("play-pause-label");
  const btnNextSceneStage = document.getElementById("btn-next-scene-stage");

  // Explain panel elements
  const tabExplain = document.getElementById("tab-explain");
  const tabScenes = document.getElementById("tab-scenes");
  const panelExplain = document.getElementById("panel-explain");
  const panelScenes = document.getElementById("panel-scenes");
  const explainSceneLabel = document.getElementById("explain-scene-label");
  const explainSceneCounter = document.getElementById("explain-scene-counter");
  const explainSceneHeading = document.getElementById("explain-scene-heading");
  const explainSceneText = document.getElementById("explain-scene-text");
  const explainKeyIdea = document.getElementById("explain-key-idea");
  const explainOutcomes = document.getElementById("explain-outcomes");
  const scenesJumpList = document.getElementById("scenes-jump-list");
  const btnMarkComplete = document.getElementById("btn-mark-complete");
  const markCompleteLabel = document.getElementById("mark-complete-label");
  const btnNextAction = document.getElementById("btn-next-action");
  const nextActionLabel = document.getElementById("next-action-label");
  const sceneLiveRegion = document.getElementById("scene-live-region");

  // Top bar & dialogs
  const openPlaygroundBtn = document.getElementById("open-playground-btn");
  const openCertificateBtn = document.getElementById("open-certificate-btn");
  const toggleAppearanceBtn = document.getElementById("toggle-appearance-btn");
  const playgroundDialog = document.getElementById("playground-dialog");
  const playgroundForm = document.getElementById("playground-form");
  const playgroundInput = document.getElementById("playground-input");
  const playgroundTokenCount = document.getElementById("playground-token-count");
  const playgroundStatus = document.getElementById("playground-status");
  const playgroundReply = document.getElementById("playground-reply");
  const certificateDialog = document.getElementById("certificate-dialog");
  const certPercent = document.getElementById("cert-percent");
  const certCount = document.getElementById("cert-count");
  const certProgressWrap = document.getElementById("cert-progress-wrap");
  const certProgressFill = document.getElementById("cert-progress-fill");
  const certMessage = document.getElementById("cert-message");

  /* ==========================================================================
     UTILITIES
     ========================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCompletionStats() {
    const count = state.completed.size;
    const pct = Math.round((count / TOTAL_LESSONS) * 100);
    return { count: count, total: TOTAL_LESSONS, pct: pct };
  }

  function applyAppearance() {
    const theme = state.appearance === "dark" ? "dark" : "light";
    lessonView.dataset.theme = theme;
    playgroundDialog.dataset.theme = theme;
    certificateDialog.dataset.theme = theme;
    const nextLabel = theme === "dark"
      ? "Switch lesson view to light appearance"
      : "Switch lesson view to dark appearance";
    toggleAppearanceBtn.setAttribute("aria-label", nextLabel);
    toggleAppearanceBtn.title = nextLabel;
  }

  function announceScene(lesson, sceneIndex) {
    const scene = lesson.scenes[sceneIndex];
    if (!sceneLiveRegion) return;
    sceneLiveRegion.textContent = "";
    window.requestAnimationFrame(function () {
      sceneLiveRegion.textContent =
        "Scene " + (sceneIndex + 1) + " of 5: " + scene.heading + ". " + scene.keyIdea;
    });
  }

  /* ==========================================================================
     PLAY / PAUSE AUTO-ADVANCE
     ========================================================================== */
  function stopPlayback() {
    if (state.playTimer !== null) {
      window.clearInterval(state.playTimer);
      state.playTimer = null;
    }
    state.isPlaying = false;
    updatePlayButtonUI();
  }

  function startPlayback() {
    stopPlayback();
    state.isPlaying = true;
    updatePlayButtonUI();
    state.playTimer = window.setInterval(function () {
      const lesson = LESSON_MAP.get(state.currentLessonId);
      if (!lesson || state.view !== "lesson") {
        stopPlayback();
        return;
      }
      const nextIndex = (state.currentScene + 1) % lesson.scenes.length;
      setScene(nextIndex, { announce: true, keepPlaying: true });
    }, PLAY_INTERVAL_MS);
  }

  function updatePlayButtonUI() {
    btnPlayPause.classList.toggle("is-playing", state.isPlaying);
    playPauseLabel.textContent = state.isPlaying ? "Pause" : "Play";
    btnPlayPause.setAttribute(
      "aria-label",
      state.isPlaying ? "Pause automatic scene playback" : "Play scenes automatically every 3 seconds"
    );
  }

  /* ==========================================================================
     HOME VIEW RENDERING
     ========================================================================== */
  function renderHome() {
    const stats = getCompletionStats();
    startLearningLink.setAttribute("href", "#/lesson/" + FIRST_LESSON_ID);

    if (stats.count > 0 || state.lastLesson !== FIRST_LESSON_ID) {
      const lastLessonObj = LESSON_MAP.get(state.lastLesson);
      if (lastLessonObj) {
        resumeLearningLink.href = "#/lesson/" + lastLessonObj.id;
        resumeLearningLink.textContent = "Resume: " + lastLessonObj.title;
        resumeLearningLink.hidden = false;
        resumeLearningSep.hidden = false;
      }
    } else {
      resumeLearningLink.hidden = true;
      resumeLearningSep.hidden = true;
    }

    homeProgressText.textContent = stats.count + " of " + stats.total + " lessons complete";

    const parts = [];
    COURSE_DATA.forEach(function (track) {
      parts.push(
        '<section class="track-section" id="track-' + escapeHtml(track.id) + '" aria-labelledby="track-heading-' + escapeHtml(track.id) + '">' +
          '<h2 class="track-heading" id="track-heading-' + escapeHtml(track.id) + '">' + escapeHtml(track.title) + "</h2>" +
          '<p class="track-description">' + escapeHtml(track.description || "") + "</p>" +
          '<div class="home-module-list">'
      );

      track.modules.forEach(function (mod) {
        const modNum = String(MODULE_MAP.get(mod.id).moduleIndex + 1).padStart(2, "0");
        parts.push(
          '<div class="home-module">' +
            '<h3 class="home-module-heading">Module ' + modNum + " &middot; " + escapeHtml(mod.title) + "</h3>" +
            '<p class="home-module-description">' + escapeHtml(mod.description || "") + "</p>" +
            '<div class="home-lesson-list">'
        );

        mod.lessons.forEach(function (lesson) {
          const isDone = state.completed.has(lesson.id);
          const indicator = isDone
            ? '<span class="home-lesson-check" aria-label="Completed" title="Completed">' +
                '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">' +
                  '<circle cx="8" cy="8" r="7" fill="currentColor" opacity="0.16"></circle>' +
                  '<path d="M5 8.2L7.1 10.3L11.2 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>' +
                "</svg>" +
              "</span>"
            : "";

          parts.push(
            '<p class="home-lesson-line">' +
              indicator +
              '<a class="home-lesson-link" href="#/lesson/' + escapeHtml(lesson.id) + '">' + escapeHtml(lesson.title) + "</a>" +
              '<span class="home-lesson-colon">: </span>' +
              '<span class="home-lesson-summary">' + escapeHtml(lesson.summary) + "</span>" +
            "</p>"
          );
        });

        parts.push("</div></div>");
      });

      parts.push("</div></section>");
    });

    homeTracksEl.innerHTML = parts.join("");
  }

  /* ==========================================================================
     LESSON VIEW RENDERING
     ========================================================================== */
  function renderSidebarProgress() {
    const stats = getCompletionStats();
    sidebarProgressText.textContent = stats.count + "/" + stats.total + " lessons complete";
    sidebarProgressBarWrap.setAttribute("aria-valuenow", String(stats.count));
    sidebarProgressFill.style.width = stats.pct + "%";
  }

  function renderSidebarList() {
    renderSidebarProgress();
    const query = state.searchQuery.trim().toLowerCase();
    const isFiltering = query.length > 0;
    const html = [];
    let matchCount = 0;

    COURSE_DATA.forEach(function (track, trackIndex) {
      const trackModuleBlocks = [];

      track.modules.forEach(function (mod) {
        const modLessons = isFiltering
          ? mod.lessons.filter(function (l) {
              return l.title.toLowerCase().indexOf(query) !== -1;
            })
          : mod.lessons;

        if (isFiltering && modLessons.length === 0) {
          return;
        }
        matchCount += modLessons.length;

        const doneInMod = mod.lessons.filter(function (l) {
          return state.completed.has(l.id);
        }).length;
        const isExpanded = isFiltering || state.expandedModules.has(mod.id);
        const listId = "mod-lessons-" + mod.id;
        const modNum = String(MODULE_MAP.get(mod.id).moduleIndex + 1).padStart(2, "0");

        let rowsHtml = "";
        modLessons.forEach(function (lesson) {
          const isActive = lesson.id === state.currentLessonId;
          const isDone = state.completed.has(lesson.id);
          const classes = "lesson-row-link" + (isActive ? " is-active" : "") + (isDone ? " is-complete" : "");
          rowsHtml +=
            "<li>" +
              '<a class="' + classes + '" href="#/lesson/' + escapeHtml(lesson.id) + '"' + (isActive ? ' aria-current="page"' : "") + ">" +
                '<span class="status-ring" aria-hidden="true">' +
                  '<svg viewBox="0 0 12 12" width="10" height="10" fill="none">' +
                    '<path d="M2.5 6.2L5 8.6L9.6 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>' +
                  "</svg>" +
                "</span>" +
                '<span class="lesson-row-title">' + escapeHtml(lesson.title) + "</span>" +
                '<span class="lesson-row-min tabular">' + lesson.minutes + " min</span>" +
              "</a>" +
            "</li>";
        });

        trackModuleBlocks.push(
          '<div class="module-card">' +
            '<button type="button" class="module-toggle" data-module-toggle="' + escapeHtml(mod.id) + '" aria-expanded="' + String(isExpanded) + '" aria-controls="' + escapeHtml(listId) + '">' +
              '<span class="module-badge tabular badge-track-' + trackIndex + '">' + modNum + "</span>" +
              '<span class="module-info">' +
                '<span class="module-name">' + escapeHtml(mod.title) + "</span>" +
                '<span class="module-progress tabular">' + doneInMod + "/" + mod.lessons.length + " complete</span>" +
              "</span>" +
              '<svg class="module-chevron" viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">' +
                '<path d="M5.5 7.5L10 12L14.5 7.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>' +
              "</svg>" +
            "</button>" +
            '<ul class="module-lessons" id="' + escapeHtml(listId) + '"' + (isExpanded ? "" : " hidden") + ">" +
              rowsHtml +
            "</ul>" +
          "</div>"
        );
      });

      if (trackModuleBlocks.length > 0) {
        html.push(
          '<section class="sidebar-track-group" aria-label="' + escapeHtml(track.title) + '">' +
            '<h3 class="sidebar-track-label">' + escapeHtml(track.title) + "</h3>" +
            '<div class="sidebar-track-modules">' + trackModuleBlocks.join("") + "</div>" +
          "</section>"
        );
      }
    });

    if (matchCount === 0) {
      sidebarNavEl.innerHTML =
        '<div class="sidebar-empty">No lessons match "' + escapeHtml(state.searchQuery.trim()) + '".</div>';
    } else {
      sidebarNavEl.innerHTML = html.join("");
    }
  }

  function renderBreadcrumb(lesson) {
    breadcrumbList.innerHTML =
      '<li class="breadcrumb-item"><a href="#/">Course</a><span class="breadcrumb-sep" aria-hidden="true">/</span></li>' +
      '<li class="breadcrumb-item"><span>' + escapeHtml(lesson.trackTitle) + '</span><span class="breadcrumb-sep" aria-hidden="true">/</span></li>' +
      '<li class="breadcrumb-item"><span>' + escapeHtml(lesson.moduleTitle) + '</span><span class="breadcrumb-sep" aria-hidden="true">/</span></li>' +
      '<li class="breadcrumb-item is-current" aria-current="page">' + escapeHtml(lesson.title) + "</li>";
  }

  function renderLessonMeta(lesson) {
    renderBreadcrumb(lesson);
    stageModuleChip.textContent = lesson.moduleCode;
    stageModuleName.textContent = lesson.moduleTitle;
    stageLessonTitle.textContent = lesson.title;
    stageLessonSummary.textContent = lesson.summary;
    stageLevelChip.textContent = lesson.level;
    stageMinutesChip.textContent = lesson.minutes + " min";

    // Outcomes list (4 per lesson)
    explainOutcomes.innerHTML = lesson.outcomes
      .map(function (item, idx) {
        return (
          '<li class="outcome-item">' +
            '<span class="outcome-num tabular" aria-hidden="true">' + (idx + 1) + "</span>" +
            "<span>" + escapeHtml(item) + "</span>" +
          "</li>"
        );
      })
      .join("");

    // Complete toggle button
    updateMarkCompleteButton(lesson.id);
  }

  function updateMarkCompleteButton(lessonId) {
    const isDone = state.completed.has(lessonId);
    btnMarkComplete.setAttribute("aria-pressed", String(isDone));
    markCompleteLabel.textContent = isDone ? "Completed" : "Mark complete";
  }

  function renderScene(lesson, sceneIndex) {
    const scene = lesson.scenes[sceneIndex];
    const sceneNum = sceneIndex + 1;
    const totalScenes = lesson.scenes.length;

    // Stage scene card header & stats
    stageSceneLabel.textContent = scene.label;
    stageSceneCounter.textContent = "Scene " + sceneNum + " of " + totalScenes;
    statInputTokens.textContent = scene.inputTokens.toLocaleString("en-US");
    statOutputTokens.textContent = scene.outputTokens.toLocaleString("en-US");
    statLatency.textContent = scene.latency + " ms";
    statCost.textContent = scene.cost;

    // Diagram variant & SVG labels
    diagramPanel.dataset.variant = scene.diagramVariant;
    const meta = DIAGRAM_META[scene.diagramVariant] || DIAGRAM_META["prompt-ingest"];
    diagramHudStep.textContent = "STEP " + sceneNum + "/" + totalScenes;
    diagramActiveBadge.textContent = meta.active;
    diagramFlowBadge.textContent = meta.flow;
    nodePromptSub.textContent = meta.promptSub;
    nodeModelSub.textContent = meta.modelSub;
    nodeToolsSub.textContent = meta.toolsSub;
    diagramCaption.textContent = scene.caption;

    // Scene timeline (5 clickable numbered nodes)
    sceneTimelineEl.innerHTML = lesson.scenes
      .map(function (sc, idx) {
        const shortTag = sc.label.indexOf("\u00b7") !== -1
          ? sc.label.split("\u00b7")[1].trim()
          : sc.label;
        const classes = "timeline-node" +
          (idx === sceneIndex ? " is-current" : "") +
          (idx < sceneIndex ? " is-visited" : "");
        return (
          '<button type="button" class="' + classes + '" data-scene-index="' + idx + '" aria-label="Go to Scene ' + (idx + 1) + ": " + escapeHtml(sc.heading) + '"' + (idx === sceneIndex ? ' aria-current="step"' : "") + ">" +
            '<span class="timeline-dot tabular">' + (idx + 1) + "</span>" +
            '<span class="timeline-label">' + escapeHtml(shortTag) + "</span>" +
          "</button>"
        );
      })
      .join("");

    // Stepper prev/next disabled states
    btnPrevScene.disabled = sceneIndex === 0;
    btnNextSceneStage.disabled = sceneIndex === totalScenes - 1;

    // Explain panel content
    explainSceneLabel.textContent = scene.label;
    explainSceneCounter.textContent = "Scene " + sceneNum + " / " + totalScenes;
    explainSceneHeading.textContent = scene.heading;
    explainSceneText.textContent = scene.explanation;
    explainKeyIdea.textContent = scene.keyIdea;

    // Scenes tab jump list
    scenesJumpList.innerHTML = lesson.scenes
      .map(function (sc, idx) {
        const activeClass = idx === sceneIndex ? " is-current" : "";
        return (
          "<li>" +
            '<button type="button" class="scene-jump-btn' + activeClass + '" data-jump-scene="' + idx + '"' + (idx === sceneIndex ? ' aria-current="step"' : "") + ">" +
              '<span class="scene-jump-num tabular">' + (idx + 1) + "</span>" +
              '<span class="scene-jump-text">' +
                '<span class="scene-jump-label">' + escapeHtml(sc.label) + "</span>" +
                '<span class="scene-jump-heading">' + escapeHtml(sc.heading) + "</span>" +
              "</span>" +
            "</button>" +
          "</li>"
        );
      })
      .join("");

    // Bottom primary button label ("Next scene" -> "Next lesson" on last scene)
    const isLastScene = sceneIndex === totalScenes - 1;
    nextActionLabel.textContent = isLastScene ? "Next lesson" : "Next scene";
  }

  function setScene(index, options) {
    const opts = options || {};
    const lesson = LESSON_MAP.get(state.currentLessonId);
    if (!lesson) return;
    const clamped = Math.max(0, Math.min(lesson.scenes.length - 1, index));
    if (!opts.keepPlaying) {
      stopPlayback();
    }
    state.currentScene = clamped;
    state.lastScene = clamped;
    state.lastLesson = lesson.id;
    saveProgress();
    renderScene(lesson, clamped);
    if (opts.announce) {
      announceScene(lesson, clamped);
    }
  }

  function setExplainTab(tabName) {
    const isExplain = tabName === "explain";
    state.activeTab = isExplain ? "explain" : "scenes";
    tabExplain.setAttribute("aria-selected", String(isExplain));
    tabExplain.tabIndex = isExplain ? 0 : -1;
    tabScenes.setAttribute("aria-selected", String(!isExplain));
    tabScenes.tabIndex = isExplain ? -1 : 0;
    panelExplain.hidden = !isExplain;
    panelScenes.hidden = isExplain;
  }

  /* ==========================================================================
     MOBILE SIDEBAR DRAWER
     ========================================================================== */
  function setDrawerOpen(open) {
    state.drawerOpen = Boolean(open);
    sidebarEl.classList.toggle("is-open", state.drawerOpen);
    drawerBackdrop.hidden = !state.drawerOpen;
    sidebarOpenBtn.setAttribute("aria-expanded", String(state.drawerOpen));
    if (state.drawerOpen) {
      sidebarCloseBtn.focus();
    } else if (window.innerWidth <= 1120 && state.view === "lesson") {
      sidebarOpenBtn.focus();
    }
  }

  /* ==========================================================================
     ROUTING (#/ and #/lesson/<id>)
     ========================================================================== */
  function parseRoute() {
    const hash = window.location.hash || "#/";
    const match = hash.match(/^#\/lesson\/([a-z0-9-]+)\/?$/i);
    if (match && LESSON_MAP.has(match[1])) {
      return { view: "lesson", lessonId: match[1] };
    }
    if (hash.indexOf("#/lesson/") === 0) {
      return { view: "lesson", lessonId: FIRST_LESSON_ID };
    }
    return { view: "home", lessonId: null };
  }

  function syncRoute() {
    const route = parseRoute();
    stopPlayback();
    if (state.drawerOpen) {
      state.drawerOpen = false;
      sidebarEl.classList.remove("is-open");
      drawerBackdrop.hidden = true;
      sidebarOpenBtn.setAttribute("aria-expanded", "false");
    }

    if (route.view === "lesson") {
      state.view = "lesson";
      const lesson = LESSON_MAP.get(route.lessonId) || ALL_LESSONS[0];
      const sameAsLast = state.lastLesson === lesson.id;
      state.currentLessonId = lesson.id;
      state.currentScene = sameAsLast ? state.lastScene : 0;
      state.lastLesson = lesson.id;
      state.lastScene = state.currentScene;
      state.expandedModules.add(lesson.moduleId);
      saveProgress();

      homeView.hidden = true;
      lessonView.hidden = false;
      skipLink.setAttribute("href", "#lesson-stage");
      document.title = lesson.title + " — Concept Atlas";

      applyAppearance();
      renderLessonMeta(lesson);
      renderScene(lesson, state.currentScene);
      renderSidebarList();
      window.scrollTo(0, 0);
    } else {
      state.view = "home";
      lessonView.hidden = true;
      homeView.hidden = false;
      skipLink.setAttribute("href", "#home-main");
      document.title = "Concept Atlas — See how modern AI systems really work";
      renderHome();
      window.scrollTo(0, 0);
    }
  }

  /* ==========================================================================
     DIALOGS (Native <dialog> + closedby fallback)
     ========================================================================== */
  function openPlayground() {
    stopPlayback();
    applyAppearance();
    if (!playgroundDialog.open) {
      playgroundDialog.showModal();
    }
  }

  function openCertificate() {
    stopPlayback();
    applyAppearance();
    const stats = getCompletionStats();
    certPercent.textContent = stats.pct + "%";
    certCount.textContent = stats.count + " of " + stats.total + " lessons complete";
    certProgressWrap.setAttribute("aria-valuenow", String(stats.count));
    certProgressFill.style.width = stats.pct + "%";

    if (stats.count === stats.total) {
      certMessage.textContent =
        "Great work finishing all 36 placeholder lessons! Keep going by revisiting any interactive diagram. Concept Atlas is a self-contained demo theme and does not issue real certificates.";
    } else if (stats.count > 0) {
      certMessage.textContent =
        "Keep going! You have completed " + stats.count + " of " + stats.total + " lessons (" + stats.pct + "%). Progress stays saved in your browser. Concept Atlas is a demo theme and does not issue real certificates.";
    } else {
      certMessage.textContent =
        "Keep going! Mark lessons complete as you explore all four tracks to track progress locally. Concept Atlas is a self-contained demo theme and does not issue real certificates.";
    }

    if (!certificateDialog.open) {
      certificateDialog.showModal();
    }
  }

  function runSimulatedPrompt(text) {
    const trimmed = text.trim();
    if (!trimmed) {
      playgroundTokenCount.textContent = "0 tokens";
      playgroundStatus.textContent = "Waiting for input";
      playgroundReply.textContent = "Enter a short prompt above and press Run to estimate tokens and view a simulated reply.";
      return;
    }

    const words = trimmed.split(/\s+/).filter(Boolean).length;
    const estTokens = Math.max(1, Math.round(words * 1.35 + trimmed.length / 18));
    playgroundTokenCount.textContent = estTokens + (estTokens === 1 ? " token" : " tokens");
    playgroundStatus.textContent = "Simulated locally";

    const lower = trimmed.toLowerCase();
    let reply = "Simulated reply: Parsed your prompt into " + estTokens + " estimated tokens, routed through the reasoning core, and formatted a concise grounded answer.";
    if (lower.indexOf("tool") !== -1 || lower.indexOf("json") !== -1 || lower.indexOf("schema") !== -1) {
      reply = "Simulated reply: Validated structured tool arguments cleanly, executed the read-only lookup, and merged the JSON payload into the response.";
    } else if (lower.indexOf("cache") !== -1 || lower.indexOf("latency") !== -1 || lower.indexOf("stream") !== -1) {
      reply = "Simulated reply: Matched the static instruction prefix in warm cache, reducing simulated first-token wait before streaming the output.";
    } else if (lower.indexOf("agent") !== -1 || lower.indexOf("loop") !== -1 || lower.indexOf("memory") !== -1) {
      reply = "Simulated reply: Completed one Plan-Act-Observe iteration within the step budget and saved the updated summary to working state.";
    }
    playgroundReply.textContent = reply;
  }

  // Fallback light-dismiss for browsers without <dialog closedby="any">
  if (typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype)) {
    const isOutsideDialog = function (event, dialog) {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach(function (dialog) {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", function (e) {
        pressedOutside = isOutsideDialog(e, dialog);
      });
      dialog.addEventListener("pointerup", function (e) {
        if (pressedOutside && isOutsideDialog(e, dialog)) {
          dialog.close();
        }
      });
    });
  }

  /* ==========================================================================
     EVENT LISTENERS
     ========================================================================== */
  window.addEventListener("hashchange", syncRoute);

  // Home "Course outline" link scrolls to first track section
  courseOutlineLink.addEventListener("click", function (event) {
    event.preventDefault();
    const firstTrack = homeTracksEl.querySelector(".track-section") || homeTracksEl;
    if (!firstTrack) return;
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    firstTrack.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  });

  // Sidebar search
  sidebarSearchInput.addEventListener("input", function () {
    state.searchQuery = sidebarSearchInput.value;
    renderSidebarList();
  });

  // Sidebar module expand/collapse + mobile lesson click
  sidebarNavEl.addEventListener("click", function (event) {
    const toggleBtn = event.target.closest("[data-module-toggle]");
    if (toggleBtn) {
      const modId = toggleBtn.getAttribute("data-module-toggle");
      if (state.expandedModules.has(modId)) {
        state.expandedModules.delete(modId);
      } else {
        state.expandedModules.add(modId);
      }
      renderSidebarList();
      return;
    }

    const lessonLink = event.target.closest(".lesson-row-link");
    if (lessonLink && state.drawerOpen) {
      setDrawerOpen(false);
    }
  });

  // Drawer open/close
  sidebarOpenBtn.addEventListener("click", function () {
    setDrawerOpen(true);
  });

  sidebarCloseBtn.addEventListener("click", function () {
    setDrawerOpen(false);
  });

  drawerBackdrop.addEventListener("click", function () {
    setDrawerOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && state.drawerOpen) {
      event.preventDefault();
      setDrawerOpen(false);
    }
  });

  // Timeline click + keyboard arrows
  sceneTimelineEl.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-scene-index]");
    if (!btn) return;
    const idx = Number(btn.getAttribute("data-scene-index"));
    setScene(idx, { announce: true });
  });

  sceneTimelineEl.addEventListener("keydown", function (event) {
    const btn = event.target.closest("[data-scene-index]");
    if (!btn) return;
    const current = Number(btn.getAttribute("data-scene-index"));
    let target = null;
    if (event.key === "ArrowRight") target = Math.min(4, current + 1);
    else if (event.key === "ArrowLeft") target = Math.max(0, current - 1);
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = 4;

    if (target !== null) {
      event.preventDefault();
      setScene(target, { announce: true });
      const nextFocus = sceneTimelineEl.querySelector('[data-scene-index="' + target + '"]');
      if (nextFocus) nextFocus.focus();
    }
  });

  // Stepper controls
  btnPrevScene.addEventListener("click", function () {
    setScene(state.currentScene - 1, { announce: true });
  });

  btnNextSceneStage.addEventListener("click", function () {
    setScene(state.currentScene + 1, { announce: true });
  });

  btnPlayPause.addEventListener("click", function () {
    if (state.isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
  });

  // Explain panel tabs + keyboard arrows
  tabExplain.addEventListener("click", function () {
    setExplainTab("explain");
  });

  tabScenes.addEventListener("click", function () {
    setExplainTab("scenes");
  });

  [tabExplain, tabScenes].forEach(function (tabEl) {
    tabEl.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const nextTab = state.activeTab === "explain" ? "scenes" : "explain";
        setExplainTab(nextTab);
        (nextTab === "explain" ? tabExplain : tabScenes).focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        setExplainTab("explain");
        tabExplain.focus();
      } else if (event.key === "End") {
        event.preventDefault();
        setExplainTab("scenes");
        tabScenes.focus();
      }
    });
  });

  // Scenes jump list
  scenesJumpList.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-jump-scene]");
    if (!btn) return;
    const idx = Number(btn.getAttribute("data-jump-scene"));
    setScene(idx, { announce: true });
  });

  // Mark complete toggle
  btnMarkComplete.addEventListener("click", function () {
    const id = state.currentLessonId;
    if (state.completed.has(id)) {
      state.completed.delete(id);
    } else {
      state.completed.add(id);
    }
    saveProgress();
    updateMarkCompleteButton(id);
    renderSidebarList();
  });

  // Bottom primary button ("Next scene" / "Next lesson")
  btnNextAction.addEventListener("click", function () {
    const lesson = LESSON_MAP.get(state.currentLessonId);
    if (!lesson) return;
    if (state.currentScene < lesson.scenes.length - 1) {
      setScene(state.currentScene + 1, { announce: true });
    } else {
      const nextLesson = ALL_LESSONS[(lesson.globalIndex + 1) % ALL_LESSONS.length];
      state.lastScene = 0;
      state.lastLesson = nextLesson.id;
      saveProgress();
      window.location.hash = "#/lesson/" + nextLesson.id;
    }
  });

  // Top bar buttons
  openPlaygroundBtn.addEventListener("click", openPlayground);
  openCertificateBtn.addEventListener("click", openCertificate);
  toggleAppearanceBtn.addEventListener("click", function () {
    state.appearance = state.appearance === "dark" ? "light" : "dark";
    saveProgress();
    applyAppearance();
  });

  // Dialog close buttons
  document.querySelectorAll("[data-close-dialog]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const id = btn.getAttribute("data-close-dialog");
      const dlg = document.getElementById(id);
      if (dlg && dlg.open) {
        dlg.close();
      }
    });
  });

  // Playground form submit
  playgroundForm.addEventListener("submit", function (event) {
    event.preventDefault();
    runSimulatedPrompt(playgroundInput.value);
  });

  /* ==========================================================================
     INITIALIZE
     ========================================================================== */
  applyAppearance();
  updatePlayButtonUI();
  syncRoute();
})();
