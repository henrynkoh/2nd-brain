import type { CurriculumDay } from "./types";

export const PROGRAM_OVERVIEW = {
  audience:
    "Founders and early team members (1–5 people per startup) from greater Seattle early-stage startups.",
  cohortExamples: [
    "Pioneer Square Labs",
    "Madrona Venture Labs",
    "Techstars Seattle",
    "Founder Institute Seattle",
    "AI2 Incubator",
    "Startups in Action / SURF Incubator meetups",
  ],
  groupSize: "8–12 startups (max ~20–25 participants) for interactive workshops.",
  duration: "7 days (e.g. Monday–Sunday): daily 2–4 hour facilitated blocks plus homework.",
  format: "Mix of in-person (Seattle co-working or incubator space) and hybrid Zoom.",
  goals: [
    "Every participant ships a working Markdown vault (second brain) with ingested material, indexes, links, and maintenance habits.",
    "Teams can use it for research, shared context, lower token spend on LLM chats, and compounding knowledge.",
  ],
  prerequisites: [
    "Laptop with internet",
    "Obsidian (free) installed",
    "Anthropic Claude access (3.5+ or Projects) or equivalent LLM",
    "Willingness to use non-sensitive company or research materials for exercises",
  ],
  materials: [
    "Shared Google Drive or GitHub repo with templates (CLAUDE.md, index templates)",
    "Sample public AI/research articles and YouTube transcripts",
    "Optional: 1–2 guest mentors from local AI/startup scene (e.g. AI2 or Madrona affiliates) on Days 5–6",
  ],
  cost: "~$0–50 per person in Claude tokens during setup week; prefer free tiers where possible.",
  seattleVenues: [
    { name: "SURF Incubator", note: "Frequent startup meetups; good for hybrid cohorts." },
    { name: "WeWork / The Riveter / local accelerator spaces", note: "Book a room with screens for graph demos." },
  ],
} as const;

export const POST_PROGRAM = {
  ongoing: [
    "Weekly virtual check-ins for the first month",
    "Shared resource repo: prompts, CLAUDE.md examples, Seattle-specific research seeds (e.g. GeekWire, UW CS, accelerator reports)",
  ],
  metrics: [
    "100% of participants have a functional vault",
    "Average 20+ wiki pages created",
    "Reported time and token savings vs. unstructured chat",
    "At least one actionable insight per startup from graph or gap analysis",
  ],
  challenges: [
    {
      issue: "Token costs during bulk ingestion",
      mitigation: "Batch by theme; use cheaper models for first-pass Markdown cleanup; ingest in chunks.",
    },
    {
      issue: "Sensitive data",
      mitigation: "Keep proprietary vaults offline or encrypted; use redacted samples in cohort exercises.",
    },
    {
      issue: "Adoption after the week",
      mitigation: "Start with personal vault; expand to team Git sync; calendar monthly lint half-days.",
    },
  ],
} as const;

export const CURRICULUM_DAYS: CurriculumDay[] = [
  {
    day: 1,
    title: "Introduction & setup — the five-minute system",
    focus:
      "Why a Markdown knowledge bank beats one-off chats; stand up folder vault, Obsidian, CLAUDE.md, and first pages.",
    objectives: [
      "Explain knowledge compounding vs. volatile chat threads.",
      "Create a local vault with a clear folder contract (RAW → Wiki → Indexes).",
      "Author a CLAUDE.md that instructs the LLM to organize, link, and index without embeddings.",
    ],
    videoIdeas: [
      "Systems for dozens of videos/topics: nodes, backlinks, patterns.",
      "Why simple Markdown + links + indexes can beat heavyweight RAG for many teams: RAM-managed, token-efficient.",
      "Philosophy: treat knowledge like a bank; pour in data; let the LLM propose relationships.",
    ],
    practicalSteps: [
      "Create a root folder (e.g. `MyStartupWiki`).",
      "Install Obsidian and open the folder as a vault.",
      "Add subfolders: `RAW`, `Wiki`, `Indexes`, `Logs`, `Concepts`, `Entities`, `Sources`.",
      "Create `CLAUDE.md` with project instructions (see Prompts page for a full template).",
      "Seed initial files: company one-pager, recent pitch deck (as Markdown), 1–2 public articles relevant to the startup.",
    ],
    morningWorkshop: {
      morning: [
        "Facilitator walkthrough of the video’s core thesis (15–20 min).",
        "Demo: new folder → Obsidian vault → graph view with 3–5 linked notes.",
      ],
      workshop: [
        "Each startup creates their vault and adds 1–2 real company or research docs.",
        "Round-robin: name your vault and one link you want the system to preserve long-term.",
      ],
    },
    homework: [
      "Add 5–10 raw documents (PDFs exported to text/Markdown, notes, articles) into `RAW`.",
      "Open Obsidian graph view; note one surprising cluster.",
    ],
    eveningOptional: "Slack/Discord: share one graph screenshot or one question about folder structure.",
    facilitatorNotes: [
      "Keep Day 1 lightweight: completion bias matters more than perfect taxonomy.",
      "If someone has no pitch deck, use a product description + one competitor landing page saved as Markdown.",
    ],
    deliverables: [
      "Working vault on disk with `CLAUDE.md` and seeded folders.",
      "At least three notes in `Wiki` or `RAW` with intentional `[[wikilinks]]`.",
    ],
  },
  {
    day: 2,
    title: "Data collection & ingestion",
    focus: "Feed the system efficiently: documents, web, transcripts, and batch prompts.",
    objectives: [
      "Convert heterogeneous inputs into Markdown suitable for the vault.",
      "Run a batch ingestion prompt that creates multiple Wiki pages and connections.",
      "Track rough token usage so teams see cost/throughput tradeoffs.",
    ],
    videoIdeas: [
      "Drop originals into the LLM; instruct it to place sources in RAW then organize into Wiki.",
      "Obsidian Web Clipper for web pages; transcripts for YouTube.",
      "Example from the video: one article → many atomic pages (e.g. 10–14 min segment: many pages from one source).",
    ],
    practicalSteps: [
      "Convert PDFs and docs to Markdown (Claude, pandoc, or native export).",
      "Batch prompt: “Familiarize with these files. Create multiple Markdown pages in Wiki. Chunk by concept. Emphasize [your focus, e.g. AI agents for our product]. Link entities and sources.”",
      "For video: paste transcript or summary; tag as `Sources/YouTube/...`.",
      "Startup-specific: ingest market research, competitor pages, interview notes, technical papers.",
    ],
    morningWorkshop: {
      morning: [
        "Facilitator live-ingests a public AI article end-to-end (projector).",
        "Show before/after: one blob in RAW vs. many Wiki pages with links.",
      ],
      workshop: [
        "Each team ingests one company-relevant document with facilitator support.",
        "Compare token estimates: raw paste vs. summarized pages already in Wiki.",
      ],
    },
    homework: [
      "Ingest 10–20 items (papers, notes, competitor intel).",
      "Log approximate token usage for ingestion session (Anthropic usage UI or rough word count × multiplier).",
    ],
    eveningOptional: "Share one ingestion prompt that worked well; one that needs tuning.",
    facilitatorNotes: [
      "Have 2–3 canned public articles ready if teams lack material.",
      "Remind about copyright: public sources for shared demos; private docs stay local.",
    ],
    deliverables: [
      "`RAW` populated with dated sources; `Wiki` contains structured pages with backlinks to `Sources`.",
      "Short `Logs/ingestion-YYYY-MM-DD.md` entry listing what was added.",
    ],
  },
  {
    day: 3,
    title: "Organization, relationships & graph view",
    focus: "Build connections: people, orgs, concepts, tools — and read the graph for patterns.",
    objectives: [
      "Use the LLM to propose insertion points, links, and tags.",
      "Create entity pages and a master index of frameworks, tools, and concepts.",
      "Interpret graph clusters as product or market signals.",
    ],
    videoIdeas: [
      "Claude compares and matches relationships across notes.",
      "Graph view surfaces backlinks and unexpected bridges (e.g. tool → research line → competitor).",
      "From one article: spin out pages and relationships (e.g. link to OpenAI, a technique, a paper).",
    ],
    practicalSteps: [
      "Run an organization prompt: “Decide insertion points, create links and tags; use consistent entity naming.”",
      "Build `Indexes/tools.md`, `Indexes/frameworks.md`, or a single `Indexes/MASTER.md` as needed.",
      "Review graph: list three patterns relevant to your startup (e.g. infra + market trend).",
      "Pair exercise: connect product idea to two ingested research notes with explicit `[[links]]`.",
    ],
    morningWorkshop: {
      morning: [
        "Facilitator projects graph of a sample vault; narrates clusters.",
      ],
      workshop: [
        "Pair teams: swap laptops for 5 minutes to stress-test link clarity (optional if trust).",
        "Group: one graph per startup on screen — quick feedback on naming and orphans.",
      ],
    },
    homework: [
      "Organize backlog in RAW; promote or merge duplicates.",
      "Add 5–10 new connections manually or via Claude with review.",
    ],
    eveningOptional: "Post one ‘aha’ connection the graph revealed.",
    facilitatorNotes: [
      "Encourage naming conventions early (`Entity/`, `Concept/`) to reduce graph noise.",
    ],
    deliverables: [
      "Updated index files with curated lists.",
      "Fewer orphan nodes; at least ten intentional cross-links added today.",
    ],
  },
  {
    day: 4,
    title: "Querying, search & efficiency",
    focus: "Daily Q&A: pull relevant wiki context first; measure token savings vs. naive chat.",
    objectives: [
      "Query the vault: “What do we know about X? What gaps remain?”",
      "Establish a habit: paste relevant wiki sections into Claude before asking long questions.",
      "Apply to startup workflows: market, roadmap, pitch, competitor tracking.",
    ],
    videoIdeas: [
      "Search across the whole base; keep a small ‘recent context’ scratchpad (video’s HeartCache-style idea).",
      "Token efficiency: wiki supplies durable context instead of re-uploading full sources every time.",
      "Executive assistant pattern: read wiki first, then act.",
    ],
    practicalSteps: [
      "Run sample queries against your vault (in Claude with project or folder attachment, or via CLI if using Claude Code).",
      "Compare: (A) fresh chat with no context vs. (B) chat with 3–5 linked wiki pages pasted in — note quality and tokens.",
      "Pick three startup tasks: e.g. research a new tech, summarize customer feedback, draft a one-paragraph memo.",
    ],
    morningWorkshop: {
      morning: [
        "Facilitator demonstrates side-by-side token/latency narrative (qualitative is fine).",
      ],
      workshop: [
        "Live Q&A: volunteers ask questions about their vault; group critiques answers.",
      ],
    },
    homework: [
      "Use the system for three real startup tasks; paste results or summaries into `Logs/`.",
    ],
    eveningOptional: "Share one task where the wiki clearly saved time or tokens.",
    facilitatorNotes: [
      "If teams use Claude Projects, show how to attach vault or sync via Git.",
    ],
    deliverables: [
      "`Logs/day-4-queries.md` with three completed tasks and lessons learned.",
      "A short ‘context pack’ list: which pages to open before common question types.",
    ],
  },
  {
    day: 5,
    title: "Maintenance, linting & gap-filling",
    focus: "Keep the system alive: logs, audits, lint passes, and light web research.",
    objectives: [
      "Maintain `Log.md` / dated logs and `Index.md` with ownership.",
      "Run a lint-style prompt: inconsistencies, gaps, missing links.",
      "Plan team sharing: Git + Obsidian, or a shared company vault policy.",
    ],
    videoIdeas: [
      "Periodic pass through wiki to find gaps; fill with targeted web search.",
      "Standing instruction: when new content arrives, route through RAW → Wiki → Index update.",
    ],
    practicalSteps: [
      "Create or update `Logs/CHANGELOG.md` describing what changed and why.",
      "Weekly lint prompt: “Scan for inconsistencies, broken links, duplicate entities. Suggest merges. Propose gaps to research.”",
      "Discuss scaling: optional Git remote, `.gitignore` for secrets, branch strategy for teams.",
    ],
    morningWorkshop: {
      morning: [
        "Group lint on a facilitator sample vault (projector).",
        "Optional guest mentor (15–20 min): how they maintain knowledge systems at work.",
      ],
      workshop: [
        "Teams run lint on their vault and commit to three fixes.",
      ],
    },
    homework: [
      "Lint your vault; add 3–5 new items and update indexes.",
    ],
    eveningOptional: "Share the single biggest inconsistency you found.",
    facilitatorNotes: [
      "Guest mentor slot: pre-brief with 3 questions to keep it practical.",
    ],
    deliverables: [
      "Lint notes in `Logs/` with resolved issues.",
      "Updated `Indexes/` after new items.",
    ],
  },
  {
    day: 6,
    title: "Advanced uses & startup integration",
    focus: "Domain-specific prompts, team workflows, and where this system intentionally stops.",
    objectives: [
      "Tailor prompts to domain (AI, biotech, SaaS, climate, etc.).",
      "Map onboarding and meeting-prep workflows to the wiki.",
      "Discuss optional product tie-ins: agents reading internal memory — without overbuilding.",
    ],
    videoIdeas: [
      "Sweet spot: hundreds of rich pages, not millions; semantic RAG is optional, not required on day one.",
      "Future direction: more “RAM-like” knowledge tools in 2026.",
      "Combine personal and company vaults with clear boundaries.",
    ],
    practicalSteps: [
      "Author domain prompts: e.g. “You are assisting a Seattle B2B SaaS on security reviews — cite wiki pages.”",
      "Design onboarding: new hire reads `Indexes/MASTER.md` + three entity pages in week one.",
      "Seattle tie-in: add links to local ecosystem (e.g. AI2 blog posts, Madrona essays, UW events) as `Sources`.",
      "2-minute pitch to the group: what value your second brain creates this quarter.",
    ],
    morningWorkshop: {
      morning: [
        "Brainstorm integrations: Notion export, Slack digest, weekly email from `Logs`.",
      ],
      workshop: [
        "Lightning pitches: 2 minutes each startup.",
        "Optional second guest: operator perspective on knowledge hygiene.",
      ],
    },
    homework: [
      "Integrate the wiki into one core workflow (e.g. weekly strategy meeting agenda driven from `Indexes`).",
    ],
    eveningOptional: "Optional: post one integration idea you will not pursue (scope discipline).",
    facilitatorNotes: [
      "Keep productization ideas scoped; avoid turning the week into a hackathon unless cohort wants it.",
    ],
    deliverables: [
      "Written domain prompt in `Wiki/` or `Indexes/prompts.md`.",
      "One workflow change documented in `Logs/`.",
    ],
  },
  {
    day: 7,
    title: "Review, scaling & next steps",
    focus: "Close the loop: collection → organization → query → maintenance; plan the next 90 days.",
    objectives: [
      "Share vaults in small groups; celebrate concrete wins.",
      "Quantify success: pages, links, time saved, insights.",
      "Build a maintenance calendar and optional opt-in community exchange.",
    ],
    videoIdeas: [
      "Full cycle recap; weaknesses: keep it small/personal; avoid unfunded complexity.",
      "Roadmap: grow toward larger word counts with monthly lint days.",
    ],
    practicalSteps: [
      "Small-group demos: walk through graph + one index.",
      "Fill a simple scorecard: pages created, top insight, one gap still open.",
      "Schedule monthly lint; optionally plan shared Seattle founders’ vault snippets (opt-in, public links only).",
      "Closing: certificates, photo, networking; distribute template pack and prompt library.",
    ],
    morningWorkshop: {
      morning: [
        "Reflection prompts: What will you do in the first week? First month?",
      ],
      workshop: [
        "Group Q&A; capture FAQ into `Wiki/FAQ-from-cohort.md` (facilitator).",
      ],
    },
    homework: [
      "Optional: send facilitator one metric and one testimonial line for the alumni page.",
    ],
    eveningOptional: "None — celebrate offline.",
    facilitatorNotes: [
      "Export a zip of facilitator templates (CLAUDE.md, indexes) from the app’s Prompts page.",
    ],
    deliverables: [
      "Completed scorecard and maintenance calendar (even a table in Markdown).",
      "Team decision: personal-only vs. shared Git-backed vault.",
    ],
  },
];
