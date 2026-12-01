/**
 * CONTENT: the single source of truth. Every word on every variant comes from here.
 * Edit text, add/remove/reorder projects, and all five portfolios update.
 *
 * Use *asterisks* around a phrase to mark it as emphasis. Each variant styles
 * emphasis its own way (accent colour, italic, grey…).
 *
 * Projects: a project with a `slug` and `sections` gets its own detail page
 * (work.html?p=<slug>). Its images live in site-assets/variants/<variant>/<slug>/.
 *   summary     one line on the home page: what it is + the hardest engineering
 *   highlights  the bullet list a recruiter scans on the case page
 *   sections    the case study: architecture, hard problems, how they were solved
 *
 * Every number below is taken from the project's repository (tests, limits,
 * thresholds). Keep it that way: no number goes in that the code can't back.
 */
import { docs } from "./assets.js";

export const content = {
  meta: {
    title: "Rohit Maity — Backend & AI Engineer",
    description:
      "Backend and AI engineer (Python, FastAPI, Node.js, LangGraph). Distributed systems, realtime services and LLM agents with code-enforced guardrails, durable queues, evals and fallbacks.",
  },

  person: {
    name: "Rohit Maity",
    first: "Rohit",
    last: "Maity",
    nativeName: "রোহিত মাইতি",
    role: "Backend & AI Engineer",
    roleLong: "Backend & AI engineer — distributed systems, LLM agents, production APIs",
    location: "Kolkata, India",
    timezone: "Asia/Kolkata",
    status: "Open to backend & AI engineering roles",
    email: "maityrohit021@gmail.com",
    resume: docs.resume,
  },

  nav: { home: "Index", work: "Projects", blog: "Blog", about: "About", contact: "Contact", resume: "Résumé", back: "Back", next: "Next project", all: "All projects", highlights: "Engineering highlights" },

  // Case-page buttons. A project without a link shows the "missing" label, disabled.
  buttons: { live: "Live site", github: "GitHub repo", liveMissing: "Live — runs locally", githubMissing: "Repo — private", resume: "Download résumé", blog: "Write-up on Hashnode", bluesky: "Bluesky" },

  hero: {
    tagline: "backends that hold up.",
    statement:
      "I build backends that hold up — distributed services, realtime systems and LLM agents with *guardrails, evals and fallbacks* under the hood.",
    note: ["Backend & AI engineer, Kolkata.", "(Python · FastAPI · Node · LangGraph)"],
    // Proof strip on the home page: numbers a recruiter can check in the repos.
    proof: [
      { value: "711", label: "API tests on Walkthru's agent platform" },
      { value: "13,311", label: "deep-sky objects scored live per request" },
      { value: "24", label: "tools on a remote MCP server I built" },
      { value: "20 Hz", label: "sensor stream driving a realtime state machine" },
    ],
  },

  about: {
    // Short block used on home pages
    lead:
      "Backend engineer first. I design the parts that keep a product standing — service boundaries, queues, caches, rate limits, auth — and I build AI into those systems, not around them.",
    body: [
      "I've shipped a three-service distributed system with a 20 Hz realtime loop, a WebRTC mesh verified against a live server, hybrid multimodal retrieval with cited answers, and *LangGraph agents* with checkpointed state, durable Postgres queues, circuit-broken model chains and *LangSmith evals*.",
      "Computer Science (IoT, Cybersecurity & Blockchain) at Heritage Institute of Technology, CGPA 9.02. Smart India Hackathon 2025 national finalist.",
    ],
    // About page
    statement: "Backend & AI engineer. I build systems that *hold up* — and agents that do too.",
    story: [
      "I'm a backend engineer who builds AI into systems, not around them. My work sits where reliability meets models: services that stay up when an LLM provider doesn't, agents whose every action passes a code gate, and data paths that are fast because they were designed that way.",
      "I learned it by shipping. SkyGuide AI taught me hard service boundaries, realtime state machines and caches that serve something real in milliseconds. Yap Chat taught me that realtime is mostly unhappy paths — and to prove behaviour with tests against a live server. Neuron taught me retrieval: hybrid ranking, chunking that keeps citations intact, and degrading instead of crashing.",
      "Walkthru and TripVerse are where it came together: *LangGraph agents* with Postgres checkpointing and interrupt/resume over HTTP, a durable job queue built on `FOR UPDATE SKIP LOCKED`, a circuit breaker across model providers, an SSRF-hardened crawler, a remote MCP server and evals on adversarial fixture sites. The interesting part is never the model call. It's the *harness* around it.",
      "I took the long road to LLMs — NumPy, Pandas and scikit-learn, classical machine learning, deep learning, then transformers and modern GPT architectures — so I reason about models, not just their APIs. Right now I'm going deep on agent harnesses, sandboxes and memory systems.",
      "My degree specialises in IoT, cybersecurity and blockchain, and it shows in every repository: threat models, rate limits, constant-time comparisons and hardening headers land in the first commit, not the last.",
    ],
    principles: [
      { title: "Deterministic code before a model call", body: "Scores, budgets, rankings and fix prompts are computed in code. Models explain and propose; they never decide the numbers a user sees." },
      { title: "Prompts are never a safety boundary", body: "Every rule about what an agent may do runs on the server — before the run and again at every step — so neither the model nor a modified client can talk past it." },
      { title: "Degrade, don't crash", body: "A missing model, atlas or provider switches off one capability and says so. Ranking falls back to BM25, generation to extractive answers, the platform keeps serving." },
      { title: "Serve something real, then refresh", body: "Stale-while-revalidate over spinners, single-flight over thundering herds, idempotency keys over duplicate side effects." },
      { title: "Prove it", body: "711 tests on Walkthru, 188 on TripVerse, 35 live-server tests on Yap Chat, a 23-check attack probe on Shiori. Behaviour is verified, not assumed." },
    ],
    now: [
      { label: "Building", value: "Walkthru — agent safety, evals and production hardening" },
      { label: "Going deep on", value: "Agent harnesses, sandboxes and long-term memory architectures" },
      { label: "Learning", value: "The maths under modern models — linear algebra, probability, optimisation" },
      { label: "Reading", value: "Engineering write-ups on long-running agents and distributed systems" },
    ],
    timeline: [
      { year: "2024", title: "B.Tech, Computer Science", detail: "IoT, Cybersecurity & Blockchain — Heritage Institute of Technology" },
      { year: "2025", title: "Yap Chat", detail: "Realtime MERN, WebRTC mesh, 35 live-server tests" },
      { year: "2025", title: "Smart India Hackathon — National Finalist", detail: "Backend for LivestockIQ: Node, Express, MongoDB, JWT, PDF reporting" },
      { year: "2025", title: "SBI Ideathon — Top 1000", detail: "Technical lead and system design, PraanaCare" },
      { year: "2026", title: "SkyGuide AI · Neuron", detail: "Distributed realtime systems and multimodal retrieval" },
      { year: "2026", title: "TripVerse · Shiori", detail: "LangGraph planning agents; security-hardening a Go media server" },
      { year: "2026", title: "Walkthru", detail: "Browser agents, durable queues, MCP and evals" },
      { year: "2026", title: "KOE (声)", detail: "Realtime voice, connected workspaces and persisted approval gates" },
    ],
  },

  focus: {
    title: "Currently going deep on",
    items: [
      { n: "01", title: "Agent harnesses", body: "The runtime around a model: step budgets, interrupts, tool gates and safe stops enforced in code." },
      { n: "02", title: "Sandboxes", body: "Running agent actions and untrusted code with least privilege — browser, process and network boundaries." },
      { n: "03", title: "Agent memory", body: "Checkpointed state, short- and long-term memory, and what an agent should recall across sessions." },
      { n: "04", title: "Retrieval pipelines", body: "Hybrid search, chunking that preserves citations, and deciding what reaches the model at what cost." },
      { n: "05", title: "Evals & observability", body: "LangSmith traces, adversarial fixtures and regression suites — proof an agent works, not a demo." },
      { n: "06", title: "Distributed systems", body: "Queues, idempotency, circuit breakers and caches that keep AI features up when providers aren't." },
    ],
  },

  work: [
    {
      slug: "walkthru",
      categories: ["ai","backend"],
      title: "Walkthru",
      year: "2026",
      role: "AI agent platform",
      tagline: "AI test users that run your real flows — and a backend built like infrastructure.",
      summary:
        "A LangGraph browser agent that drives real user journeys in your own Chrome, backed by a stateless FastAPI API, a durable Postgres job queue, 18 deterministic scanners and a 24-tool remote MCP server. 711 API tests.",
      overview:
        "Walkthru is a launch check for apps built with AI. Persona agents try your real signup, onboarding and checkout flows inside your own browser, think aloud, and report exactly where they got stuck — with the step, the screenshot and the reason. The browser is the hands; the server is the brain. Everything that can be code is code: only the persona session is an agent, and every rule about where it may act is enforced on the server.",
      status: "Live at trywalkthru.com. A deployed browser-agent platform with a Chrome extension, durable job queue and remote MCP server.",
      metrics: [
        { value: "711", label: "API tests (+90 extension tests)" },
        { value: "24", label: "MCP tools, per-key rate limited" },
        { value: "18", label: "deterministic scanners" },
        { value: "1", label: "HTTP call per agent step" },
      ],
      highlights: [
        "LangGraph decide → act → check loop with interrupt()/Command(resume) — one HTTP call per step, state in a Postgres checkpointer, API stateless and horizontally scalable",
        "Code safety gate (_enforce) re-checked every step: hallucinated elements, pay/delete actions and unverified-site writes are replaced or safely stopped",
        "Durable Postgres job queue — FOR UPDATE SKIP LOCKED, 15-minute leases, per-kind attempt budgets, exponential backoff with jitter",
        "Multi-provider LLM chain (Claude Haiku on Vertex → Groq gpt-oss → Gemini) behind a circuit breaker with strict per-provider timeouts",
        "SSRF-safe fetcher: resolve once, block private/metadata/IPv4-in-IPv6 ranges, pin the connection, re-validate every redirect",
        "Remote MCP server (streamable HTTP) — 24 tools, SHA-256-hashed keys, Postgres-backed per-key limits",
        "LangSmith evals on easy/hard/showcase fixture sites full of traps; findings without real evidence are dropped in code",
      ],
      sections: [
        { kicker: "Architecture", title: "Browser on the user's machine, brain on the server.", body: "A Chrome MV3 extension (WXT, TypeScript) snapshots the DOM including open shadow roots, masks PII in-page, runs axe-core and Core Web Vitals, and executes actions. FastAPI and LangGraph decide. No headless Chromium on servers, so hosting stays near zero and logged-in pages work without anyone sharing a password." },
        { kicker: "Agent design", title: "One HTTP call per agent step.", body: "The persona graph is decide → act → check. act calls LangGraph's interrupt(), returning the next action to the extension; the thread sleeps in a PostgresSaver checkpointer (private schema, bounded pool) until /observe resumes it with Command(resume=observation). The API holds no state between calls, start/observe/stop are idempotent, and production refuses to boot without durable persistence." },
        { kicker: "Guardrails", title: "Prompts are never a safety boundary.", body: "Policy is decided on the server before the run and at every step: visitor, owner (domain proven by an HMAC token via meta tag, well-known file or DNS TXT) or refused. _enforce() swaps unsafe or invalid model choices — a non-existent element becomes a scroll, pay/delete becomes a safe stop, a second send never happens. Goal rules run on NFKC-normalised text with zero-width characters stripped, so obfuscated instructions don't slip through." },
        { kicker: "Reliability", title: "Fail soft, never fake.", body: "Reports, comparisons, watch checks and notifications run from a Postgres job table claimed with FOR UPDATE SKIP LOCKED, with leases, attempt budgets and jittered backoff — they survive restarts and run across processes. Three consecutive provider failures open a 60-second circuit; one caller probes recovery and a generation counter stops a stale result from closing a newer circuit. A failed scan marks its area unavailable instead of sinking the report." },
        { kicker: "Security", title: "The scanner can't be turned into an SSRF.", body: "Every host is resolved once, every address must be globally routable (metadata IPs, NAT64 and IPv4 hidden in IPv6 included), the socket is pinned to the checked address so DNS rebinding has no window, redirects are re-validated hop by hop, and each host gets at most two concurrent requests. Supabase row-level security covers every table, API keys and deploy hooks are stored only as SHA-256, and migrations are checksummed." },
        { kicker: "Evals", title: "Grounded, measured, regression-tested.", body: "LangSmith evals run the agent against fixture sites built to trap it, plus a model bake-off and a headless end-to-end driver for the built extension. grounded_ux() drops any UX finding that doesn't point at a real step with evidence, and the Launch Ready score is computed in code from what was actually measured — never by the model." },
      ],
      stack: ["Python", "FastAPI", "LangGraph", "LangSmith", "PostgreSQL", "Supabase (RLS)", "MCP", "Chrome MV3", "TypeScript"],
      links: { live: "https://trywalkthru.com", github: "https://github.com/watermelon588/Walkthru" },
    },
    {
      slug: "tripverse",
      categories: ["development","backend"],
      title: "TripVerse",
      year: "2026",
      role: "Agentic planner",
      tagline: "Two LangGraph planners, one normalized trip — LLMs propose, code decides.",
      summary:
        "Two LangGraph planning graphs writing into one normalized trip document. Budget, routing cost and day capacity are deterministic code; models only propose. Streamed over FastAPI with a Groq → Groq → Gemini fallback chain and 188 backend tests.",
      overview:
        "TripVerse turns a conversation into a trip you can see, change and carry. A guided graph handles onboarding and validation; a planning subgraph researches the destination with tools and extracts an itinerary graph; a collaborative copilot builds the trip one day at a time. All of it writes into a single normalized trip document that feeds the plan, sketchbook, map, 3D route, budget ledger and exports — so one edit stays consistent everywhere.",
      metrics: [
        { value: "188", label: "backend tests (pytest)" },
        { value: "2", label: "LangGraph planning modes" },
        { value: "3", label: "model fallback tiers" },
        { value: "1", label: "normalized trip document" },
      ],
      highlights: [
        "Main graph routes onboarding → validation → planning choice; a planning subgraph runs understand → research (tool node: Tavily, Google Places) → itinerary extraction",
        "Deterministic copilot core: budget math, routing cost, day capacity by pace, hard vs soft preferences, ranking and money-saving moves are plain functions",
        "Graph updates streamed to the client with astream(stream_mode=\"updates\")",
        "Per-node model routing — a small fast model for JSON extraction and intent, a larger one for writing",
        "Rate-limit detection across SDKs (exceptions, HTTP 429, message patterns) fails over to a second Groq key, then Gemini",
        "Every edit returns a change receipt; replies are checked against computed facts before they reach the user",
      ],
      sections: [
        { kicker: "Architecture", title: "Two agent paths, one source of truth.", body: "React holds the workspace, FastAPI streams graph updates, and two LangGraph planning paths — a complete researched itinerary or a day-by-day copilot — feed one normalized trip document and itinerary graph. Plan, sketchbook, map and 3D route are views over the same document, so nothing drifts out of sync." },
        { kicker: "Deterministic core", title: "LLMs propose, code decides.", body: "Budget math, routing cost, day capacity (6, 8 or 11 hours by pace), hard must/avoid rules versus soft likes, ranking and money-saving moves live in plain, tested functions. The copilot's state persists with the conversation; already-researched queries are remembered so tool calls can't loop, and \"the second one\" resolves against the last suggestions." },
        { kicker: "Resilience", title: "A plan even when a provider says no.", body: "Nodes route to the right model size. When a provider rate-limits — detected from exception types, HTTP 429 or error text, never from auth errors — the call fails over to a second Groq key and then Gemini. Extraction falls back to a deterministic itinerary graph, and web search falls back from Tavily to HTML search or a deterministic summary." },
        { kicker: "Edits with receipts", title: "Change the plan, keep the trail.", body: "Add, move or remove a stop and the engine computes the edit deterministically, returns a change receipt and guards the reply against the computed facts. Trips persist in PostgreSQL through Supabase Auth, SQLAlchemy and asyncpg; guest trips are claimed after sign-in and export as PDF or image." },
      ],
      stack: ["LangGraph", "FastAPI", "PostgreSQL", "SQLAlchemy", "asyncpg", "Supabase Auth", "Groq", "Gemini", "Tavily", "React", "TypeScript"],
      links: { live: "https://tripverse-0.vercel.app/", github: "https://github.com/watermelon588/Tripverse" },
    },
    {
      slug: "skyguide-ai",
      categories: ["ai"],
      title: "SkyGuide AI",
      year: "2026",
      role: "Distributed realtime system",
      tagline: "Three services, a 20 Hz realtime loop and 13,311 objects scored for one sky.",
      summary:
        "React, an Express 5 gateway and a private FastAPI astronomy engine. Vectorised scoring of 13,311 deep-sky objects for your exact telescope and sky, and live telescope guidance over a 20 Hz WebSocket stream with a hysteresis state machine.",
      overview:
        "SkyGuide answers the question every amateur astronomer has: what should I look at right now, and how do I point at it? It fuses your location, telescope optics, live weather, light pollution and precise astronomy into one ranked, explained recommendation — then turns your phone, mounted on the scope, into a guide that talks you onto the target in real time.",
      metrics: [
        { value: "13,311", label: "objects scored per request" },
        { value: "20 Hz", label: "orientation stream" },
        { value: "3", label: "independent services" },
        { value: "<0.01°", label: "extrapolation error" },
      ],
      highlights: [
        "Private FastAPI engine behind a shared internal key; browsers reach it only through an allowlisted, safe-methods reverse proxy on the gateway",
        "Realtime alignment: linear ephemeris extrapolation, great-circle error per packet, no awaits on the hot path, single-flight background refresh",
        "Lock state machine with two-way hysteresis so a hand tremor can't flicker the lock",
        "One vectorised Astropy/NumPy AltAz transform across the whole catalogue, plus batch airmass",
        "Stale-while-revalidate compute cache in MongoDB with a TTL index and in-flight de-duplication, shared across processes",
        "Skyfield SGP4 passes with an Earth-shadow test; light pollution decoded from a reverse-engineered binary atlas",
        "Layered rate limiters (login, OTP, reset, LLM spend), HTTP-only JWT, bcrypt, ~40 km geohash privacy",
      ],
      sections: [
        { kicker: "Architecture", title: "Three services, one hard boundary.", body: "The frontend never does astronomy and the browser never touches the engine. The Express 5 gateway owns auth, sessions, Socket.IO rooms, CRUD and cron jobs; the FastAPI engine (Astropy, Skyfield, Astroplan, Motor) owns every coordinate transform, visibility calculation and recommendation. The engine requires a shared X-Internal-Key, refuses to start in production without one, and is reachable only through an allowlisted proxy that attaches the key server-side." },
        { kicker: "Realtime", title: "A 20 Hz loop that never waits.", body: "The phone streams orientation at 20 Hz. The engine returns the target's Alt/Az plus angular drift rates; the gateway extrapolates linearly between refreshes (well under 0.01° of error), computes the great-circle pointing error for each packet in microseconds, and refreshes the ephemeris in the background, single-flight per session. A lock state machine with hysteresis — engage after holding within 1.2°, release only after drifting beyond it for a set time — keeps the lock stable on a wobbly tripod." },
        { kicker: "Scoring at scale", title: "13,311 objects, ranked and explained.", body: "One vectorised SkyCoord transform evaluates the whole Messier/NGC/IC catalogue at once. A base score blends altitude, magnitude and apparent size with a Moon penalty; a personalised layer adds aperture feasibility, field-of-view fit, novelty and the intersection of each object's up-time with astronomical darkness. Every adjustment ships with a plain-English reason, and the engine stays stateless so a learned ranker can replace the weights without touching the plumbing." },
        { kicker: "Caching", title: "Never a blank panel.", body: "Expensive responses — recommendations, the nightly brief, LLM output — go through a stale-while-revalidate cache stored in MongoDB: fresh values serve instantly, stale ones serve now and recompute in the background, and an in-flight set collapses bursts of misses into one computation. Keys encode location and telescope, a TTL index bounds the collection, and the cache survives restarts across gateway processes." },
        { kicker: "Science data", title: "Real physics, graceful failure.", body: "ISS and satellite passes come from Celestrak TLEs propagated with Skyfield's SGP4 (fresh cache → network → stale cache → 503), filtered by a sunlit-versus-Earth-shadow test so only genuinely visible passes appear. Sky brightness comes from the Lorenz 2024 light-pollution atlas: 600×600 delta-compressed binary tiles decoded by hand, converted to mag/arcsec² and Bortle class, with a haversine search for darker sites. Every enhancer degrades to nothing rather than failing a recommendation." },
        { kicker: "Security", title: "Hardened end to end.", body: "HTTP-only JWT cookies, bcrypt at cost 12, and separate limiters for failed logins, OTP guesses (keyed to the code being guessed), password resets and LLM spend, with proxy-aware client IPs. Community locations are snapped to ~40 km geohash cells, public profiles are built from a whitelist, and auth responses never reveal which accounts exist." },
      ],
      stack: ["FastAPI", "Astropy", "Skyfield", "NumPy", "Express 5", "Socket.IO", "MongoDB Atlas", "node-cron", "Groq", "React 19"],
      links: { live: "https://skyguide-ai.vercel.app", github: "https://github.com/watermelon588/skyguide-ai" },
    },
    {
      slug: "neuron",
      categories: ["ai","ml"],
      title: "Neuron",
      year: "2026",
      role: "Multimodal retrieval & RAG",
      tagline: "Hybrid multimodal search with explainable ranking and citations to the line.",
      summary:
        "Text, image and audio fused into one CLIP query vector, re-ranked by a weighted blend of BM25, dense and visual similarity, with location-aware RAG that cites the exact page and line — and degrades gracefully when a model is missing.",
      overview:
        "Keyword search can't see. Neuron accepts any mix of inputs — image plus query, audio plus image plus query — transcribes and embeds them into one query vector, and re-ranks results by what they mean and what they look like. Every result explains its rank. Upload your own documents and chat with them: answers are grounded in retrieved chunks with numbered citations that reopen the exact passage.",
      status: "Self-hosted: the backend needs torch, Whisper, CLIP and FFmpeg in process memory.",
      metrics: [
        { value: "4", label: "input modalities" },
        { value: "3", label: "ranking signals blended" },
        { value: "100%", label: "of answers cited" },
        { value: "3", label: "generation fallback tiers" },
      ],
      highlights: [
        "Layered FastAPI backend with inward-only dependencies: API → services → core / ml / db",
        "Hybrid ranker: BM25 + dense embeddings + CLIP visual similarity, with mode-specific weights that re-normalise when a model is down",
        "Response schema requires per-result signals, confidence and an explanation — unexplained ranked lists are structurally impossible",
        "Location-aware chunking with overlap carry-over keeps page, heading and line ranges for citations",
        "Lazy, thread-safe model registry; /system/capabilities reports live status; Groq → local model → extractive answers",
        "PBKDF2 (210k iterations), httpOnly JWT cookies, Origin-based CSRF checks, SSRF guard, magic-byte upload validation",
      ],
      sections: [
        { kicker: "Pipeline", title: "Understand, retrieve, rank, explain.", body: "Whisper transcribes audio, CLIP embeds the picture's actual pixels (not a caption of them), and every input is fused into one query vector plus a keyword query. Web results arrive through a SearchProvider interface and vectors live behind a VectorStore interface, so Serper and FAISS are swappable details rather than dependencies." },
        { kicker: "Hybrid ranking", title: "Sparse, dense and visual — weighted per mode.", body: "Text mode blends semantic similarity (0.55), BM25 (0.30) and a decaying provider-position prior (0.15); visual mode leads with CLIP thumbnail similarity. If the dense embedder is unavailable the weights re-normalise to BM25 and position and the response is flagged degraded. The schema requires signals, confidence and a plain-language explanation for every result." },
        { kicker: "RAG", title: "Citations that land on the exact line.", body: "Parsers for PDF, DOCX, spreadsheets, HTML, JSON and source code preserve pages, headings and line ranges; chunking keeps them, carrying overlap between chunks and hard-wrapping pathological sentences. Answers cite numbered chunks that reopen the source scrolled to the passage, and weak context is topped up with live web search." },
        { kicker: "Resilience", title: "Lazy models, graceful degradation.", body: "A thread-safe registry loads models on first use, so the API starts instantly and a missing optional dependency disables one capability instead of the platform. Generation runs Groq when configured, then a small local model, then cited extractive answers." },
        { kicker: "Security", title: "Hardened like a public API.", body: "httpOnly access and refresh JWT cookies, PBKDF2-SHA256 at 210k iterations with constant-time comparison, login throttling per IP and email, Origin checks against CSRF on multipart endpoints, an SSRF guard that re-validates every redirect, magic-byte validation for uploads (including EBML and ISO-BMFF containers), sliding-window rate limits, and a production boot that refuses insecure configuration." },
      ],
      stack: ["Python", "FastAPI", "CLIP", "Whisper", "BLIP", "FAISS", "BM25", "MongoDB", "React 19"],
      links: { github: "https://github.com/watermelon588/Neuron" },
    },
    {
      slug: "claimwise",
      categories: ["ai", "development", "backend"],
      title: "Claimwise",
      year: "2026",
      role: "AI-assisted claims workflow",
      tagline: "From policy review to verified payment, one case keeps the evidence together.",
      summary:
        "A health insurance claims prototype that reads documents, prepares a reviewable claim pack, and tracks the outcome. Gemini extracts facts; FastAPI and LangGraph keep approvals, mock submissions, and payment checks tied to the case.",
      overview:
        "Claimwise gives patients and authorized caregivers one place to review policy details, collect evidence, prepare a claim and follow it through a decision and payment. The Dossier shows what needs review, what is missing and which action is available next. The engineering challenge is keeping that record intact across corrections, interrupted submissions and revised decisions, without turning model output into permission to act.",
      status: "Hosted prototype for synthetic records. Payer, hospital and bank integrations are simulated; production identity and case authorization remain release gates.",
      metrics: [
        { value: "6", label: "documented lifecycle checkpoints" },
        { value: "13", label: "synthetic journeys in the recorded validation" },
        { value: "124/127", label: "checks passed in the 6 Nov 2026 end-to-end run" },
      ],
      highlights: [
        "Gemini extracts typed document facts; users confirm policy fields and the backend checks dates, names, coverage limits and totals",
        "LangGraph keeps a claim's facts, action state and pending review on the same thread; Postgres provides persistent checkpoints when configured",
        "Approval binds to the current claim-pack hash; replacing evidence or withdrawing representative authority can invalidate it",
        "A stable client reference and mock payer lookup recover submissions whose response was lost after the payer accepted them",
        "Signed mock webhooks and checks on reopening a case keep payer requests and decisions visible",
        "Payment checks compare reported settlements against bank credits and surface missing, short or ambiguous matches",
      ],
      sections: [
        { kicker: "The workspace", title: "One record from intake to resolution.", body: "A claim begins with a policy schedule and the claimant's role. The Dossier carries confirmed facts, document versions, insurer messages and available actions through preparation, submission, waiting, decision, payment and closure. The demo includes reimbursement, cashless treatment, caregiver authority, multiple policies and balance claims. Pip explains what to do next while the case record shows the evidence behind each step." },
        { kicker: "Document intake", title: "Extract facts, then put them in front of the user.", body: "Gemini classifies PDFs and images and returns typed facts for policy schedules, bills, discharge summaries, insurer letters and bank statements. The user confirms or corrects policy details. Code checks evidence completeness, policy periods and bill arithmetic, and keeps source document IDs and versions. Document text can supply evidence but cannot grant permission to submit or approve anything." },
        { kicker: "State and approval", title: "Approve the exact pack that will be sent.", body: "React renders the Dossier and Mock Console; FastAPI handles uploads, turns and structured actions. LangGraph resumes the same claim thread from its checkpoint, using Postgres when configured. A user reviews a downloadable pack and approves its content hash. If the pack changes, stale approval cannot authorize a new submission. Caregiver authority is checked separately, and withdrawal clears the approval." },
        { kicker: "Submission recovery", title: "An unclear response needs a lookup.", body: "The connected demo looks up a stable client reference before sending the approved pack and uses it as the idempotency key. If the mock payer accepts the claim and the response is lost, the workflow can recover the payer's claim ID by that reference. If the lookup is inconclusive, the case stays unconfirmed until a later check. The manual route exports a PDF or email draft and records the user's filing date without claiming insurer acknowledgement." },
        { kicker: "Decision and payment", title: "Reported settlement and verified credit are separate states.", body: "The case stores new requests and decisions with their source. Code compares approved amounts and bill lines, and flags gaps that need review. For reimbursement, it checks a bank transfer reference first, then looks for an amount and date match when appropriate. Missing or ambiguous evidence remains visible. The cashless branch tracks the hospital payment and patient share separately." },
        { kicker: "Validation", title: "Exercise the paths where claims get stuck.", body: "The repository's 6 November 2026 synthetic end-to-end run passed 124 of 127 checks across 13 journeys. It covered stale approval, lost submission responses, duplicate requests, revoked authority and recovery after a restart. Three checks in the insurer-query and deduction-comparison paths remained open in that report. The hosted demo uses mock providers; authenticated case ownership and real integrations are prerequisites for handling real records." },
      ],
      stack: ["React", "Vite", "Python", "FastAPI", "LangGraph", "Gemini", "PostgreSQL / Neon", "Vercel", "Render"],
      links: { live: "https://claimwise-sigma.vercel.app/", github: "https://github.com/watermelon588/Claimwise" },
    },
    {
      slug: "qa-content-engine",
      categories: ["ai", "development", "backend"],
      title: "QA Content Engine",
      year: "2026",
      role: "AI content pipeline with expert review",
      tagline: "AI drafts. A named expert approves. Every fact is sourced and dated.",
      summary:
        "A question-to-answer pipeline for GPU cloud buyers in India: official APIs collect questions, an LLM ranks and drafts from provider pricing pages, code verifies every quote, an expert approves through a two-lock link, and approved answers publish and go to Bluesky on a schedule. 90 offline API tests.",
      overview:
        "The GPU and cloud section of AI Atlas India, an independent guide to AI providers, answers the questions Indian business owners ask before they rent compute: what it costs, which provider, which GPU and where the data stays. Each page answers one real buying question. The engine finds those questions, drafts answers only from provider pages it is handed, and holds every draft until a person has checked each fact and an independent cloud engineer has approved it. It is plain code with a status column, not an agent framework: the order never changes, and the slowest steps are people.",
      status: "Live at gpu.aiatlasindia.com with 3 expert-approved answers (1 Dec 2026), a sitemap in Search Console, GA4 on the public pages and an automated Bluesky account. Drafting runs on free LLM tiers.",
      metrics: [
        { value: "90", label: "offline API tests: no network, database or LLM" },
        { value: "14", label: "provider pricing pages verified for drafting" },
        { value: "20", label: "published-answer cap, enforced in code" },
        { value: "₹0", label: "LLM bill: fallback across three free tiers" },
      ],
      highlights: [
        "One table of allowed status moves for questions, drafts, posts and replies; any other move is a 409, so nothing reaches the public site without an expert's approval",
        "Every fact must quote its source page word for word; a fact that fails is dropped with every sentence citing it, and uncited ₹, $ or % claims are deleted",
        "One llm() over Gemini, Groq and OpenRouter through a single OpenAI client: 240 s per draft, 150 s per model, cut-off replies count as failures",
        "Expert review needs two locks: a 256-bit one-time link stored only as a SHA-256 hash, and a personal code compared in constant time",
        "GitHub Actions sends due Bluesky posts every 30 minutes; FOR UPDATE SKIP LOCKED stops overlapping runs from posting twice",
        "Server-rendered pages with code-built JSON-LD, a sitemap, AI-crawler rules and llms.txt; GA4 runs on public pages only",
        "A Next.js proxy counts 12 AI crawlers and 6 AI-assistant referrers per page per day, storing no IP address or user agent",
      ],
      sections: [
        { kicker: "Who it's for", title: "Real buying questions, answered with sources.", body: "Readers are Indian business owners comparing GPU clouds before they rent: per-hour and monthly prices, Indian regions and data residency, which GPU fits a workload. The section follows the parent site's design system and rules: every provider fact links to the provider's own page with the date it was checked, criticism needs a source, and every page names the expert who approved it and says AI drafted it. Ten strong answers beat twenty thin ones, so publishing is capped at 20 in code." },
        { kicker: "Architecture", title: "Four parts, one direction of trust.", body: "Next.js 16 on Vercel serves the public pages, a private admin desk and the expert's review page. FastAPI on Python 3.13 holds the logic, split by feature: questions, drafts, review, pages, social and stats. Neon Postgres holds all state in plain SQL through psycopg. GitHub Actions is the scheduler. The browser never calls FastAPI: Next.js calls it from the server with a bearer secret that never reaches the client, and Resend, Bluesky and the LLM providers sit behind the API." },
        { kicker: "Pipeline", title: "A status column instead of an agent framework.", body: "Collect, rank, select, draft, check facts, expert review, publish, post, measure. The steps never change order and the slow ones take people hours or days, so workflow state is a status column and one small file lists every legal move. Drafting needs a pre-check, review needs a fresh link, publishing needs approved or edited. The rule that nothing publishes without an expert is a 409 on the server, not a hidden button." },
        { kicker: "Collect & rank", title: "Official APIs, ranked by buying intent.", body: "Questions come only from the Stack Exchange and Hacker News search APIs, at most 20 new per run; a unique index on the source URL with ON CONFLICT DO NOTHING makes every run safe to repeat, and one failing source doesn't stop the other. An LLM scores each question from 0 to 10 as a buying question, stores a one-sentence reason and flags duplicates, 20 per call and at most five calls per run, committing after each batch. Its reply is untrusted: unknown IDs are ignored, scores are clamped and duplicate loops are broken." },
        { kicker: "Provider pages", title: "The model only sees pages it was handed.", body: "A draft reads 1 to 4 provider pricing pages, picked from 14 checked pages (6 Indian clouds such as E2E Networks, Yotta and JarvisLabs, 8 global ones such as AWS, Google Cloud and RunPod) or typed in. Python's urllib and HTMLParser download them in parallel and strip them to visible text within a 60,000-character-per-page, 120,000-character total budget. Pricing drawn by JavaScript arrives as an empty shell, so under 300 characters fails loudly and asks for the page text to be pasted instead. Page text goes in as data inside source tags, with any closing tag stripped, so a page can't issue instructions." },
        { kicker: "Grounding", title: "Code proves the quote exists; a person proves it fits.", body: "The model returns JSON: the answer, title, meta description, alt text, questions for the expert, and facts that each carry a claim, a supplied URL and an exact quote. Code checks every quote against its page, word for word with punctuation ignored. A failing fact is dropped with every sentence or table row that cites it, uncited prices and percentages go too, grouped markers like [5,14] are checked one by one, and no fact may be cited more than three times. A retry hears the exact rejection reason, at most three tries inside 240 seconds. JSON-LD is built by code. Then a person ticks each fact through a link that opens the source with the quote highlighted, because a real quote can still sit beside the wrong claim." },
        { kicker: "Expert onboarding", title: "Ten minutes, no account, no app.", body: "Reviewers are independent cloud and DevOps engineers who agreed in writing to be named and aren't paid by any provider the section covers. Each received a short reviewer guide with screenshots of every step, a welcome email, and their personal code in a separate email. A review is: open the link, enter the code once, read everything that will be published, then approve, edit or reject and add first-hand advice. Edits never overwrite the AI's draft; a database view serves the expert's version where one exists, so the admin desk always shows before and after." },
        { kicker: "Review security", title: "A forwarded email opens nothing.", body: "Each link carries a 256-bit token from secrets.token_urlsafe; the database stores only its SHA-256 hash, it expires in 14 days and sending a new link cancels the old one. The second lock is the assigned expert's personal code, kept in an environment variable and compared with hmac.compare_digest: a wrong code waits a second and returns 401, another expert's code returns 403. The decision saves only where no decision exists, so a link works once. Publishing locks the pages table before counting, so two clicks at 19 can't both publish a twentieth and twenty-first answer." },
        { kicker: "Scheduling & Bluesky", title: "A row with a send time, and a cron that wakes it.", body: "The LLM drafts a post of at most 240 characters that may add no new facts; a person edits it and sets a time, which is just a Postgres row. A GitHub Actions cron calls /jobs/social every 30 minutes to send due posts, fetch replies and mentions, draft suggested answers and refresh post counts, and a daily 06:00 IST run collects and ranks new questions. Each due post is claimed with FOR UPDATE SKIP LOCKED. The Bluesky client is standard-library AT Protocol calls: link positions are counted in bytes, the account carries the bot self-label, and there is no follow, like, repost or message function at all, which a test enforces. Every reply waits for a person's approval." },
        { kicker: "SEO & analytics", title: "Readable by search engines and AI crawlers.", body: "Public pages are server-rendered, with expert-reviewed titles, meta descriptions and alt text, code-built JSON-LD, a sitemap submitted in Google Search Console, a robots.txt that welcomes named AI crawlers, and an llms.txt index. GA4 loads only on public pages; the admin desk and review links are never tracked. A proxy recognises 12 AI crawlers by user agent and visits from ChatGPT, Perplexity, Gemini, Copilot and Claude by referrer or UTM tag, keeping a count per page per day. GA4 and Search Console exports, including the generative AI report, are uploaded as CSV; the LLM suggests up to three listed questions to answer next, and a person chooses." },
        { kicker: "Operations", title: "Run it daily, and say what broke.", body: "The admin desk always shows the next step, every draft keeps a timeline and its versions, and a local copy of the database lets the whole flow run without touching live tables. The 90 API tests cover the status flow, the 20-answer cap, quote checks, review codes and Bluesky rules with no network, database or model. Things that broke in production are documented with their fixes: price pages drawn by JavaScript, a reasoning model that used its whole reply limit thinking, drafts killed by Vercel's 300-second limit, citation gaps, and a scheduler that never ran because one unquoted colon made the workflow YAML invalid. Next: a second-model check that each quote supports its sentence, drafts as background jobs, and questions from real Search Console queries." },
      ],
      stack: ["Python", "FastAPI", "Next.js 16", "TypeScript", "PostgreSQL / Neon", "Gemini · Groq · OpenRouter", "GitHub Actions", "Resend", "Bluesky (AT Protocol)", "GA4", "Search Console", "Vercel"],
      links: {
        live: "https://gpu.aiatlasindia.com",
        github: "https://github.com/watermelon588/qa-content-pipeline",
        blog: "https://zaxx-blog.hashnode.dev/building-a-human-in-the-loop-ai-content-pipeline-with-fastapi-next-js-and-postgres",
        bluesky: "https://bsky.app/profile/watermelon588.bsky.social",
      },
    },
    {
      slug: "agentpeeps",
      categories: ["ai", "development"],
      title: "Agent Peeps",
      year: "2026",
      role: "Open-source agent observability",
      tagline: "A tiny sticker for every AI coding agent, live on your screen.",
      summary:
        "An open-source npm CLI and Electron overlay that shows what Claude Code, Codex, Copilot and Antigravity sessions and their subagents are doing. Agent hooks append to a local JSONL event log that the overlay, terminal view and VS Code extension tail. No server, no account, no network.",
      overview:
        "Run three coding agents at once and it's hard to tell which one is editing which file, which is still thinking and which is waiting for your permission. Agent Peeps gives every session a small floating sticker, a smaller one for each subagent, and an icon for its state: reading, writing, running, done or needs you. It listens to the agents' own hooks rather than an editor, so it works across the CLI, desktop apps and IDEs.",
      status: "Live at agentpeeps.space and published on npm as agentpeeps (v0.1.1, MIT). The site shows npm's live install count under the hero. The VS Code extension builds from source until it is listed on the Marketplace and Open VSX.",
      metrics: [
        { value: "4", label: "coding agents supported via their hooks" },
        { value: "9", label: "agent states tracked" },
        // Filled live from npm's downloads API; "440+" (the count on 19 Nov 2026) shows if npm is unreachable.
        { value: '<span data-npm="agentpeeps" data-since="2026-11-16">440+</span>', label: "npm downloads, live" },
        { value: "210", label: "stickers across 15 packs" },
      ],
      highlights: [
        "One emitter for four agents: Claude Code, Codex, Copilot and Antigravity hooks each append one normalized JSON line (agent, session, subagent, state, file)",
        "The hook never blocks or fails an agent: it runs async where allowed, swallows errors, always exits 0 and never registers a permission-deciding hook",
        "Append-only events.jsonl rotates at 5 MB; readers tail it by byte offset, replay the last 64 KB on start and detect rotation when the file shrinks",
        "Transparent, always-on-top Electron window that passes clicks through everywhere except the stickers",
        "init detects installed agents, backs up each config file and merges hooks; uninstall removes only its own entries",
        "Three readers over one log: the overlay, a redraw-in-place terminal view and a VS Code extension with Explorer badges",
      ],
      sections: [
        { kicker: "The problem", title: "Several agents, no shared status.", body: "Claude Code, Codex, Copilot and Antigravity each report progress in their own window. Once a few sessions and their subagents are running, it's easy to miss the one waiting for permission. Agent Peeps puts a small sticker per session in the corner of the screen. Hover it to see the file it's on, its recent files and its stats; a bubble opens by itself when an agent needs you." },
        { kicker: "Architecture", title: "Hooks in, one log, several readers.", body: "Each agent's hooks call agentpeeps emit, which reads the hook JSON on stdin, normalizes it to one of nine states and appends a line to ~/.agent-presence/events.jsonl. The Electron overlay, the agentpeeps watch terminal view and the VS Code extension read the same file. Nothing leaves the machine: there is no server, no account and no network call." },
        { kicker: "Never in the way", title: "An observer must not slow the thing it watches.", body: "The emitter always exits 0 and swallows its own errors (AGENT_PRESENCE_DEBUG=1 shows them). Hooks run async where the agent supports it, Codex gets a five-second timeout, and no hook whose output decides permissions is ever registered. Copilot and Antigravity hooks can't run in the background, so Agent Peeps listens only to events that can't hold the agent up." },
        { kicker: "Event log", title: "Tail by offset, survive rotation.", body: "The log rotates to events.jsonl.old past 5 MB. Readers keep a byte offset and read only what was appended. On start the overlay replays the last 64 KB so open sessions reappear, and if the file is smaller than the saved offset it treats that as a rotation and starts from zero. Partial lines are held until the newline arrives." },
        { kicker: "Overlay", title: "Above everything, in front of nothing.", body: "A frameless, transparent, always-on-top window covers the work area and ignores mouse events except over a sticker, so clicks reach the editor underneath. A tray icon, a control room and global shortcuts change size, motion, bubbles and per-agent stickers. Settings live in config.json, which the overlay watches, so edits from the CLI, an agent or VS Code apply live." },
        { kicker: "Install & distribution", title: "One command, reversible.", body: "npx agentpeeps init finds the supported agents, keeps a backup of each config file and merges its hooks. Because npx runs from a cache that can be cleared, init installs a permanent copy into ~/.agent-presence/app and points the hooks there. uninstall removes only its own entries. Plugins for Claude Code and Codex install the same hooks plus a skill that lets an agent pick its own stickers." },
        { kicker: "The website", title: "Try the stickers before installing anything.", body: "agentpeeps.space puts working stickers in the hero: drag them around and each one shows a state such as writing auth.ts or needs you. Three short clips cover installing, picking a pack and asking an agent to change its own sticker. A side-by-side compares four terminals with and without Agent Peeps, a settings panel previews the control room, and the sticker shop lists all 15 packs with copyable set commands and a whole-pack zip download. The install count comes straight from npm's downloads API and hides itself if npm doesn't answer." },
      ],
      stack: ["Node.js", "Electron", "JSONL event log", "Claude Code hooks", "Codex hooks", "VS Code API", "npm"],
      links: { live: "https://www.agentpeeps.space", github: "https://github.com/watermelon588/agentpeeps", sponsor: "https://www.agentpeeps.space/#sponsor" },
    },
    {
      slug: "yapchat",
      categories: ["development","backend"],
      title: "Yap Chat",
      year: "2025",
      role: "Realtime messaging & WebRTC",
      tagline: "Realtime messaging and an 8-way WebRTC mesh, verified against a live server.",
      summary:
        "Room-scoped realtime chat and 8-way peer-to-peer video: JWT-verified Socket.IO identity, a glare-free WebRTC mesh where media never touches the server, and 35/35 tests passing against a live server.",
      overview:
        "Yap Chat is built around private, code-based rooms: you only see people who hold your room's code. Inside, one-to-one messaging with photos and voice notes runs over Socket.IO, and group calls for up to eight people run peer-to-peer over WebRTC. The engineering is in the edges: identity, authorisation on every message, and signalling that stays correct when people join late, lose their camera or drop.",
      metrics: [
        { value: "8", label: "-way P2P video" },
        { value: "35/35", label: "live-server tests" },
        { value: "0", label: "media bytes through the server" },
      ],
      highlights: [
        "Socket identity comes from a JWT verified in the handshake — never from a client-supplied user id",
        "Joiner-offers negotiation makes the WebRTC mesh glare-free; host handover when the caller leaves",
        "Every peer connection always carries audio and video m-lines, so a camera-less peer can't blank video for everyone",
        "Room membership and sender/recipient rights checked on every message read and write (IDOR-proof)",
        "NoSQL operator coercion, uniform login errors with a dummy bcrypt compare, data:-URI-only uploads to block request-proxy abuse",
        "20/20 signalling tests and 15/15 API-security tests against a running server",
      ],
      sections: [
        { kicker: "Realtime model", title: "Sockets for chat, WebRTC for calls.", body: "Login issues a JWT that the client presents in the Socket.IO handshake; the server verifies it and maps user to socket. Messages are persisted in MongoDB and then pushed to online recipients, with presence and unseen counts. Membership in the room is checked on every read and write." },
        { kicker: "WebRTC mesh", title: "Signalling that can't glare.", body: "Media never touches the server; it only relays the handshake. The joiner always offers to everyone already in the call, so negotiation is one-directional and glare never happens. Every connection carries both audio and video m-lines even when a device has neither, a missing camera falls back to audio-only, calls live in memory and the host role hands over when the caller leaves." },
        { kicker: "Security", title: "Every message authorised.", body: "Values are coerced to strings so {\"$ne\": null} can't widen a query; login answers uniformly and runs a dummy bcrypt compare on unknown emails so accounts can't be enumerated; uploads must be data: URIs so the endpoint can't proxy requests; profile updates use an explicit field list; and the server refuses to start with a weak JWT secret." },
        { kicker: "Verification", title: "Tested against a live server.", body: "20/20 call-signalling tests cover codes, ring delivery, join ordering, offer/answer targeting, non-participant rejection, ghost removal on disconnect and host handover. 15/15 API-security tests cover forged tokens, NoSQL operators, IDOR on mark-as-seen, upload abuse and login rate limiting. WebRTC negotiation was exercised with canvas-generated media, including a peer with no camera." },
      ],
      stack: ["Node.js", "Express 5", "Socket.IO", "WebRTC", "MongoDB", "JWT", "Cloudinary", "React 19"],
      links: { live: "https://yap-chat-five.vercel.app", github: "https://github.com/watermelon588/Yap-Chat" },
    },
    {
      "slug": "scribb",
      "categories": [
        "ai",
        "development",
        "backend"
      ],
      "title": "Scribb",
      "year": "2026",
      "role": "Creative platform & journal AI",
      "tagline": "A little space for what’s on your mind. A book you can make your own.",
      "summary": "A deployed sketchbook and journal platform with tactile page turns, public creator profiles and a private-journal AI companion. React, Express and FastAPI share a Postgres data model with versioned saves and owner-scoped retrieval.",
      "overview": "Scribb turns a portfolio of images or a collection of journal entries into a book with covers, paper, bindings and real page turns. Creators can keep a book private or publish it to a profile and an Explore feed. Behind the physical interface is a full-stack product: accounts, image ingestion, social interactions, versioned persistence and an AI companion that searches only the signed-in writer’s journal. The challenge is making a personal creative tool feel expressive while keeping content, ownership and saved state predictable.",
      "status": "Live at scribb.xyz. The case images are the repository’s product-tour captures with sample books and profiles.",
      "metrics": [
        {
          "value": "3",
          "label": "sketchbook bindings: Linen, Spiral, Watercolor"
        },
        {
          "value": "18",
          "label": "journal layouts across four groups"
        },
        {
          "value": "40",
          "label": "artworks per sketchbook"
        },
        {
          "value": "60s",
          "label": "short-lived AI access tickets"
        }
      ],
      "highlights": [
        "A shared React book renderer carries covers, paper, page geometry and prepared journal leaves across studio, profile and reader views",
        "Versioned book and entry saves reject stale updates with HTTP 409 and retain the local draft instead of silently overwriting work",
        "Express authorizes journal AI with verified identity, explicit consent, quotas and signed 60-second tickets; FastAPI validates the ticket before retrieval",
        "LangGraph separates question planning, bounded Postgres full-text retrieval and grounded answers with dated source references",
        "A restricted database role and transaction-scoped user identity enforce journal ownership through Postgres row-level security",
        "Image signature checks, bounded decoding, WebP re-encoding and independent API size/quota checks limit upload handling",
        "Public profile, book and Explore routes return crawlable HTML with canonical URLs, Open Graph, JSON-LD and a live sitemap"
      ],
      "sections": [
        {
          "kicker": "The product",
          "title": "A book instead of another document.",
          "body": "Sketchbooks combine artwork with covers, paper, captions and three binding treatments. Journals add dated writing, pictures, stickers and seeded rough.js drawings. A single creation studio switches between the two, and private is the default. Publishing gives a book its own path under the creator’s username; Explore, likes, saves and follows make the work discoverable."
        },
        {
          "kicker": "Architecture",
          "title": "A physical interface over a conventional data model.",
          "body": "React and TypeScript handle the studio, reading surfaces, profiles and account flows. Express owns authentication, books, journal entries, media, social data and AI authorization. PostgreSQL stores those records; production uses Neon. A separate FastAPI service runs the journal companion with Gemini and LangGraph. Deployment configuration routes the frontend, API and AI service behind the application, keeping provider credentials on the server."
        },
        {
          "kicker": "Book rendering",
          "title": "One renderer, several ways to hold the book.",
          "body": "The shared Sketchbook component uses page-flip for real page turns; journal content is prepared into leaves by JournalBook. Editing happens on the live journal sheet outside the page-turn engine so typing does not recreate the book. Stable slot identifiers preserve content when a layout changes. Reference-sheet geometry keeps line breaks consistent between editor, reader and mobile views. GSAP handles supporting motion, with reduced-motion and native touch behavior respected."
        },
        {
          "kicker": "Persistence",
          "title": "Save a version, not a blind replacement.",
          "body": "Books and journal entries carry a version. An update is accepted only when the owner and last-seen version still match; a stale save returns 409 and preserves the draft. Private books and entries return not-found responses to other readers. Feed pagination uses a timestamp and ID cursor rather than an unstable offset. Likes and saves are separate records, and publishing changes public visibility explicitly."
        },
        {
          "kicker": "Journal AI",
          "title": "Understand, retrieve, then answer.",
          "body": "Ask my journal uses a small LangGraph flow. Gemini extracts structured date and topic filters, while application code owns the parameterized SQL. PostgreSQL full-text search returns ranked passages; date-only summaries are bounded to 31 entries and 8,000 context words. Empty, off-topic and overly broad requests receive fixed responses. Answers receive journal passages as evidence and return dated source references. Browser voice conversation is turn-based recognition and spoken replies, rather than a full-duplex call."
        },
        {
          "kicker": "Identity & access",
          "title": "The model never chooses whose journal to read.",
          "body": "Express checks the signed-in account, verified email, consent and usage limits before issuing a short-lived signed AI ticket. The AI service derives identity from that ticket. Retrieval opens a transaction and sets app.user_id for a restricted Postgres role; row-level security limits the query to that writer. The connection check refuses roles that bypass those policies. Ticket replay tracking is process-local, so the source does not establish a distributed single-use guarantee."
        },
        {
          "kicker": "Images & rich text",
          "title": "Preserve the draft when input fails.",
          "body": "The browser accepts JPG, PNG and WebP, checks signatures and dimensions before decoding, then re-encodes pixels to WebP. Limits include 10 MiB per input file, 40 MiB per batch and 40 artworks per sketchbook. The API separately checks stored-image type, byte limits and account quota before Cloudinary storage. Journal rich text uses an allowlist, while pasted speech enters as escaped plain text. Client checks improve ingestion; they are not the server’s security boundary."
        },
        {
          "kicker": "Publishing",
          "title": "Public work has a readable address.",
          "body": "Profiles use /@username and books live below that path. The Express SEO layer renders public profile, book and Explore content into the HTML shell with canonical links, share metadata and structured data. A live sitemap and publishing-triggered IndexNow notifications support discovery. Private entries stay outside that public layer. Search and AI-search discovery are documented separately from the crawler rules for training."
        },
        {
          "kicker": "Shipping",
          "title": "A live product with visible engineering boundaries.",
          "body": "The product is deployed at scribb.xyz, with typing, book creation and publishing as the core experience. The source includes Node API tests using isolated PGlite storage, Playwright integration tests and Python AI tests. These suites were inspected rather than rerun for this portfolio addition. Repository notes identify remaining operational boundaries such as Cloudinary deletion and process-local AI ticket replay storage. The screenshots show sample creator data and illustrate the product, not adoption or performance claims."
        }
      ],
      "stack": [
        "React",
        "TypeScript",
        "Express",
        "PostgreSQL / Neon",
        "Python",
        "FastAPI",
        "LangGraph",
        "Gemini",
        "GSAP",
        "page-flip",
        "Cloudinary",
        "Vercel"
      ],
      "links": {
        "live": "https://scribb.xyz",
        "github": "https://github.com/watermelon588/Scribb"
      }
    },
    {
      slug: "koe",
      categories: ["ai","backend"],
      title: "KOE (声)",
      year: "2026",
      role: "Voice agent & workspace",
      tagline: "A voice-first workday companion. Every consequential action gets a preview.",
      summary:
        "Gemini Live voice calls, chat and voice notes over one FastAPI tool registry. GitHub, Calendar, Docs, Sheets and Notion workflows share a persisted approval gate; an exclusive audio coordinator keeps Spotify and conversations from competing.",
      overview:
        "KOE — voice in Japanese — brings a developer's day into one conversational workspace. Speak to a 3D companion, type a question or leave a voice note to review pull requests, find meeting time, update a document or log hours. A React dashboard makes the underlying work visible: the schedule, review queue, proposed changes and their results. The core engineering problem is carrying a conversation across realtime audio and external APIs while keeping identity, approval and the outcome of each write explicit.",
      status:
        "Voice, chat and connected-tool paths are implemented; real-provider and physical-device acceptance is still pending. Screenshots show the running app with synthetic account/API responses and a simulated call.",
      metrics: [
        { value: "16 kHz", label: "mono PCM16 microphone input" },
        { value: "24 kHz", label: "scheduled PCM16 playback" },
        { value: "10 min", label: "persisted proposal expiry" },
        { value: "3", label: "conversation entry points: call, chat, WhatsApp" },
      ],
      highlights: [
        "One Python tool registry and approval flow behind live calls, web chat and WhatsApp text/voice notes, with conversation-scoped context",
        "PostgreSQL-backed proposals freeze the destination and exact arguments; an owner/session-bound atomic claim prevents duplicate confirmation from executing the same proposal twice",
        "AudioWorklet microphone capture, gapless Web Audio scheduling, interruption-driven queue flushing and Gemini session resumption",
        "Calendar etags, Google Docs required revisions and stable Sheets row metadata keep approved edits tied to the evidence the user reviewed",
        "Fernet-encrypted OAuth credentials stay on the backend; provider grants and account identity are checked before connected work",
        "Music/call coordination requires evidence that playback stopped; an unknown player state blocks voice acquisition instead of assuming silence",
        "Source-backed limits and focused regression suites; product screenshots, design concepts and live acceptance are documented separately",
      ],
      sections: [
        { kicker: "The problem", title: "A workday spread across tabs.", body: "A developer can have a review waiting in GitHub, meeting time in Calendar, notes in Notion and hours in a spreadsheet. KOE gives those tasks a conversational entry point and a visible workspace. Requests stay bounded: read the review queue, explain a selected commit, propose a meeting or prepare an exact document edit. The companion provides continuity while the backend validates the work." },
        { kicker: "Architecture", title: "One backend, three conversational entrances.", body: "React and TypeScript provide the call, chat, dashboard, Notion, Music and settings views. FastAPI handles HTTP APIs, provider authentication and two WebSocket paths: audio/control for calls and JSON events for activity and approvals. Gemini Live handles speech-to-speech interaction; text and recorded-note paths reuse the Python tool registry and approval mechanism. Neon PostgreSQL persists accounts, connections, chat, activity and proposed actions." },
        { kicker: "Realtime audio", title: "Interruptions are part of the protocol.", body: "An AudioWorklet captures mono PCM16 at 16 kHz. Incoming 24 kHz audio chunks are scheduled against the Web Audio clock, with an initial jitter buffer. When the user talks over a reply, the backend sends an interrupted event and the player flushes unheard audio. Gemini resumption handles let a logical call continue across model connections. The audio analyser drives the VRM companion's mouth, and speech-end-to-first-audio timings are recorded for diagnosis." },
        { kicker: "Approval gate", title: "A proposal has an explicit lifecycle.", body: "Write tools normalize and validate arguments, read current provider evidence and persist an exact proposal before execution. PostgreSQL permits one pending proposal per owner/session and expires it after ten minutes. The application accepts confirmation only after the proposal has been presented, then atomically changes pending to executing before invoking the allowlisted writer. Repeated clicks cannot claim it again. Results become executed or failed; ambiguous external outcomes are never automatically replayed. The owner's append-only Notion daily log is the explicitly documented exception to separate approval." },
        { kicker: "GitHub & Calendar", title: "Read evidence before proposing a change.", body: "GitHub OAuth and repository selection bound the review queue, PR/CI views, shipped history and commit-detail reads. Python deduplicates activity and calculates statistics; the model explains returned evidence. PR comments require an approved exact body, and there is no merge tool. Calendar proposals freeze the configured calendar, timezone and relevant event versions. Bounded recurrence expands to at most twenty occurrences; moves and cancellations check etags. Saving an event and obtaining a ready Google Meet link are reported as separate outcomes." },
        { kicker: "Documents & records", title: "Approval stays attached to the version you read.", body: "Google Docs reads identify a tab and revision; edits append plain text or replace one unique exact passage. Execution uses requiredRevisionId, so a collaborator's intervening edit is rejected rather than silently merged. Sheets previews freeze a row's values and schema, preserve formulas and tracking fields, and resolve stable developer-metadata anchors before a RAW cell update. These checks are optimistic concurrency safeguards, not an external-editor transaction lock. Notion supports bounded task, note and meeting records, additive schema changes and approved trash, while its agent integration remains owner-scoped." },
        { kicker: "Music & voice", title: "One audio owner at a time.", body: "Spotify playback has a separate service and browser SDK lifecycle. The audio coordinator arbitrates music, live calls, recordings and recorded replies, including cross-tab ownership. Voice starts only after a pause is confirmed; a timeout or unknown playback state blocks acquisition. Voice music controls have their own enablement and playlist permissions. Track metadata stays outside model prompts. Eligible accounts, a real active device and controlled audible acceptance remain necessary to validate the complete experience." },
        { kicker: "Reliability & identity", title: "Bound the work and retain the result.", body: "Model generation has per-attempt timeouts and an overall selection budget; a text-provider fallback is limited to the start of a turn so tool work is not replayed. Credentials are encrypted with Fernet before database storage and loaded by account/provider on the server. Cold credential lookups and blocking I/O move off the event loop. Durable proposal and result writes are awaited, while best-effort activity logging has a bounded backlog. A degraded provider is surfaced to the user instead of becoming a fabricated successful action." },
        { kicker: "Product evidence", title: "The interface exposes what the agent is doing.", body: "The dashboard brings Calendar, the review queue, PRs, approvals and activity together. Calls pair the 3D companion with transcript and workspace views; chat and recorded voice notes offer another way in. A PWA manifest, service worker and install flow support the mobile web channel. The images in this case study come from the actual application running with isolated synthetic account/API responses. The call state is simulated. Separate concept art and proposed pages are kept out of these product captures." },
        { kicker: "Verification & next steps", title: "Implemented is different from accepted live.", body: "The repository contains backend and frontend regression suites for approval races, identity isolation, provider contracts, interruption handling, audio ownership and connected-workspace state. Those fixtures prove specific behavior without authorizing real account mutations. Remaining acceptance includes real Google/GitHub consent and writes, eligible Spotify playback and voice handoff, Meta delivery setup, and physical-phone microphone and push behavior. The next milestone is controlled hosted acceptance with exact callback URLs and migrated storage; this case study does not claim that a build or a synthetic screenshot proves those integrations live." },
      ],
      stack: ["Python", "FastAPI", "Gemini Live", "PostgreSQL / Neon", "React", "TypeScript", "WebSockets", "Web Audio", "Three.js / VRM", "OAuth", "Spotify SDK", "PWA"],
      links: { live: "https://koe-pi.vercel.app/", github: "https://github.com/watermelon588/Koe" },
    },
    {
      slug: "shiori",
      categories: ["backend"],
      title: "Shiori",
      year: "2026",
      role: "Go server hardening",
      tagline: "Auditing and hardening a Go media server — plus a sandboxed provider pipeline.",
      summary:
        "A security-hardened fork of a Go/Echo media server: audited ~300 routes, closed a critical unauthenticated network exposure, added per-IP rate limiting, lockout and a strict CSP, and runs sandboxed JavaScript providers with automatic failover. 23/23 attack probes pass.",
      overview:
        "Shiori is my build of Seanime, an open-source Go media server for anime and manga, run privately on your own machine. Under the interface is a lot of backend: an Echo server with around 300 routes, a WebSocket event bus, cron loops, a rule-based auto-downloader and a plugin system that executes JavaScript source providers inside an embedded JS engine. I audited it like an attacker, fixed what I found, and built the provider and failover layer on top.",
      metrics: [
        { value: "11", label: "security findings fixed" },
        { value: "23/23", label: "attack-probe checks pass" },
        { value: "~300", label: "API routes audited" },
        { value: "20 min", label: "auto-download cycle" },
      ],
      highlights: [
        "Found the server bound to 0.0.0.0 with no password — full control, including extension code execution — and closed it",
        "Per-IP token-bucket limiter (25 req/s, burst 150) keyed on a spoof-resistant client IP; lockout after 10 wrong tries",
        "Constant-time token comparison everywhere (crypto/subtle); CSP without unsafe-inline; SVG sanitiser for plugin icons",
        "Source providers are JavaScript running inside Goja (a JS engine embedded in Go) behind fixed contracts",
        "Priority-ordered provider failover and a smoke test that verifies real playback, not just search results",
        "Every third-party provider payload reviewed for eval, filesystem, OS and env access before install",
      ],
      sections: [
        { kicker: "Architecture", title: "One Go binary, a lot of backend.", body: "A single Go process boots a service container, opens SQLite through GORM, serves around 300 Echo routes under /api/v1, pushes live updates over a WebSocket event bus, and runs cron loops: AniList refresh every 10 minutes, local data every 30, releases hourly. A rule engine checks providers every 20 minutes and grabs new episodes by show, resolution and release group." },
        { kicker: "Provider pipeline", title: "Untrusted code, contained.", body: "Every source is a JavaScript extension executed inside Goja, an engine embedded in the Go server, against fixed contracts (search, findEpisodes, findEpisodeServer…). Streams fail over in priority order when a source breaks, a smoke-test script verifies search and actual playback per provider, and I reviewed every installed payload for eval, filesystem, OS and environment access before it ran." },
        { kicker: "Security audit", title: "Audited like an outsider.", body: "The critical finding: the server listened on 0.0.0.0 with no password, giving anyone on the network control of files, torrents and extensions. I added an environment-only password applied after config writes, made spoofed Origin and X-Forwarded-For headers fail, put media folders behind an HttpOnly SameSite=Strict cookie, added a per-IP limiter and a lockout, switched token checks to constant time, shipped a strict CSP by moving the inline boot script, and sanitised plugin SVGs." },
        { kicker: "Verification", title: "23 attacks, 23 passes.", body: "A probe script behaves like an attacker — no password, wrong passwords, spoofed headers, floods, direct media URLs — and prints PASS/FAIL per check: 23/23. The production build was verified with the CSP enforced and zero violations during HLS playback." },
      ],
      stack: ["Go", "Echo", "GORM", "SQLite", "WebSockets", "Goja", "React", "TypeScript"],
      links: { live: "https://shiori-dusky.vercel.app/", github: "https://github.com/watermelon588/Shiori-" },
    },
    {
      slug: "forcaster",
      categories: ["development"],
      title: "Forcaster",
      year: "2025",
      role: "Weather interface",
      tagline: "A calm weather client over a thin API layer.",
      summary: "A minimal weather client: OpenWeather data through a thin Axios layer, 5-day and 24-hour forecasts in expandable views, and a backdrop that follows the conditions.",
      overview:
        "An early front-end project focused on clarity: instead of dense tables, the forecast unfolds on demand, and the interface decides what deserves attention. It's where I first separated a data layer from the views that consume it.",
      metrics: [
        { value: "5-day", label: "forecast" },
        { value: "24h", label: "hourly breakdown" },
      ],
      highlights: [
        "Thin Axios data layer separated from the views",
        "Current conditions, 5-day and 24-hour forecasts in expandable cards",
        "Theme-aware backdrop driven by live conditions",
      ],
      sections: [
        { kicker: "Data", title: "Live conditions, calmly mapped.", body: "OpenWeather feeds temperature, RealFeel, humidity, pressure, wind and visibility through a thin Axios layer; the interface surfaces what matters and folds the rest into detail on demand." },
        { kicker: "Interface", title: "Weather you read at a glance.", body: "Expandable day cards (morning, afternoon, evening, night) and a 24-hour breakdown replace cluttered tables, and the backdrop shifts with the sky." },
      ],
      stack: ["React", "Vite", "Tailwind", "OpenWeather", "Axios"],
      links: { live: "https://forcastr-wheat.vercel.app", github: "https://github.com/watermelon588/FORCASTR" },
    },
  ],

  recognition: [
    { year: "2025", title: "Smart India Hackathon", detail: "National Finalist — backend for LivestockIQ (Node, Express, MongoDB, JWT)" },
    { year: "2025", title: "SBI Ideathon", detail: "Top 1000 nationally — technical lead and system design, PraanaCare" },
  ],

  education: [
    {
      years: "2024 — 2028",
      school: "Heritage Institute of Technology, Kolkata",
      degree: "B.Tech, Computer Science & Engineering (IoT, Cybersecurity & Blockchain)",
      note: "CGPA 9.02 / 10 · DSA, OOP, DBMS, Operating Systems, Computer Networks",
    },
  ],

  // Skills, grouped the way a recruiter scans them: strongest first.
  stack: [
    { label: "Languages", items: ["Python", "JavaScript", "TypeScript", "Java", "C", "C++", "Go (working)"] },
    { label: "Backend", items: ["FastAPI", "Node.js", "Express", "REST", "WebSockets", "Socket.IO", "WebRTC", "Pydantic"] },
    { label: "AI / LLM", items: ["LangGraph", "LangChain", "LangSmith", "RAG", "MCP", "Tool calling", "Embeddings", "FAISS", "Evals"] },
    { label: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "SQLite", "Supabase (RLS)", "Indexing", "Sharding", "Partitioning"] },
    { label: "Systems", items: ["System design", "Microservices", "API gateways", "Caching", "Rate limiting", "Job queues", "Circuit breakers", "Load balancing"] },
    { label: "Security", items: ["JWT & sessions", "OWASP Top 10", "SSRF defence", "CSRF", "Row-level security", "Threat modelling"] },
    { label: "ML", items: ["NumPy", "Pandas", "scikit-learn", "Matplotlib", "Seaborn", "Deep learning", "Transformers"] },
    { label: "Tooling", items: ["Git & GitHub", "Linux", "Docker", "Jenkins CI", "pytest", "Vitest"] },
  ],

  // Writing: newest first. The About pages list these; the Blog page adds the cover (site-assets/blog/<url slug>.webp)
  // and `excerpt`, the post's own opening sentences.
  writing: [
    { title: "Building a Human-in-the-Loop AI Content Pipeline with FastAPI, Next.js and Postgres", date: "Dec 2026", read: "16 min", topic: "Human-in-the-loop AI & QA Content Engine", short: "The QA Content Engine pipeline", url: "https://zaxx-blog.hashnode.dev/building-a-human-in-the-loop-ai-content-pipeline-with-fastapi-next-js-and-postgres",
      excerpt: "Calling a model is a small part of an AI content pipeline. Most of the engineering sits around that call: controlling what the model reads, verifying what it returns, keeping every request inside a serverless time limit, and ensuring nothing reaches the public without human approval." },
    { title: "How I built the harness around a claim-policy AI agent in 3 days from scratch", date: "Nov 2026", read: "17 min", topic: "Agent harnesses & Claimwise", short: "The Claimwise agent harness", url: "https://zaxx-blog.hashnode.dev/how-i-built-the-harness-around-a-claim-policy-ai-agent-in-3-days-from-scratch",
      excerpt: "Filing a health insurance claim looks like paperwork. It is really a long conversation between five parties who never talk to each other. This is the system I built to keep track of it." },
    { title: "Why does JavaScript feel so absurd? — Part 1", part: 1, date: "Sep 2026", read: "11 min", topic: "Type coercion & IEEE 754", url: "https://zaxx-blog.hashnode.dev/why-does-javascript-feel-so-absurd-part-1",
      excerpt: "Try answering these: `[] == false`, `0.1 + 0.2 === 0.3`, `typeof null`, `NaN === NaN`. Did not get at least one right? Happens! You, me, we both haven't spent enough time with JavaScript. Let's change that." },
    { title: "Why does JavaScript feel so absurd? — Part 2", part: 2, date: "Sep 2026", read: "11 min", topic: "Functions, scope & composition", url: "https://zaxx-blog.hashnode.dev/why-does-javascript-feel-so-absurd-part-2",
      excerpt: "If Part 1 was about JavaScript doing suspicious things with values, Part 2 is where we meet the thing that makes JavaScript feel like an actual programming language and, occasionally, like an orphan." },
    { title: "Why does JavaScript feel so absurd? — Part 3", part: 3, date: "Sep 2026", read: "12 min", topic: "Closures, TDZ & this", url: "https://zaxx-blog.hashnode.dev/why-does-javascript-feel-so-absurd-part-3",
      excerpt: "What is hoisting, really? The beginner explanation says JavaScript \"moves declarations to the top\". That is a useful first approximation, but technically it is too vague." },
  ],

  // The Blog page (blog.html in every theme).
  blog: {
    title: "Blog",
    intro: "Write-ups from building: agent harnesses, grounded AI pipelines, and the corners of JavaScript that surprise people. Published on Hashnode.",
    read: "Read on Hashnode",
  },

  socials: [
    { label: "GitHub", href: "https://github.com/watermelon588" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/maity-rohit" },
    { label: "X", href: "https://x.com/turquoise_0904" },
    { label: "Hashnode", href: "https://hashnode.com/@zaxx" },
  ],

  contact: {
    title: "Let's talk",
    ping: "Fastest way to reach me is email. LinkedIn works too — I check it daily.",
    line: "Hiring for backend, platform or AI engineering? I reply within a day.",
    headline: "Building something that has to *hold up*? Let's talk.",
    availability: "Open to backend, AI and platform engineering internships and full-time roles — remote or on-site.",
    // Web3Forms public access key: messages arrive at the email above.
    formKey: "656aa372-69dc-4538-9589-82376c182405",
    form: {
      name: "Your name",
      email: "Email",
      message: "Message",
      send: "Send message",
      subject: "New message from your portfolio",
      sending: "Sending…",
      sent: "Thanks — it's in my inbox. I'll reply soon.",
      error: "That didn't go through. Email me directly instead.",
      invalid: "Please fill in every field with a valid email.",
    },
  },

  footer: {
    copyright: "© 2026 Rohit Maity",
  },
};

/** "*word*" → <em>word</em>, "`code`" → <code>code</code>. Each variant styles them its own way. */
export const em = (s) => s.replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/`(.+?)`/g, "<code>$1</code>");
