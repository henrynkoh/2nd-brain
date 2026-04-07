/** Copy-paste prompts for vault + LLM workflows. Teams should adapt tone and paths. */

export const CLAUDE_MD_TEMPLATE = `## Second brain assistant (project context)

You are the assistant for this Obsidian/Markdown knowledge vault.

### Your job
- Read and respect existing notes under \`Wiki/\`, \`Entities/\`, \`Concepts/\`, \`Indexes/\`, and \`Sources/\`.
- When new material appears in \`RAW/\`, organize it into atomic Markdown pages: clear titles, internal [[wikilinks]], tags, and source backlinks.
- Maintain \`Indexes/\` (tools, frameworks, open questions) and append a line to \`Logs/\` when you make substantive edits.
- Prefer small, linked pages over giant blobs. No vector DB is assumed—structure is the retrieval layer.
- When information is missing, list gaps explicitly and suggest targeted research queries—not guesses presented as facts.
- Optimize for token-efficient reuse: future chats should paste a few wiki pages instead of re-ingesting entire RAW files.

### Style
- Concise bullets; define acronyms once; note dates and URLs in \`Sources/\`.

### Safety
- Do not exfiltrate secrets. If content looks sensitive, stop and ask the user to redact.
`;

export type PromptItem = { id: string; title: string; body: string };

export const PROMPTS: PromptItem[] = [
  {
    id: "ingest-batch",
    title: "Batch ingest from RAW to Wiki",
    body: `I've added new files under RAW/ (paths below). For each source:
1) Propose a list of atomic Wiki/ pages (title + purpose).
2) Create the pages with [[wikilinks]], tags, and a Sources/ backlink.
3) Update Indexes/MASTER.md with any new tools, frameworks, or open questions.
4) Append a short summary line to Logs/CHANGELOG.md.

Focus priority for this startup: [DESCRIBE FOCUS].

Paths:
[PASTE PATHS OR FILE CONTENTS]`,
  },
  {
    id: "organize-links",
    title: "Organize + link + index pass",
    body: `Scan Wiki/, Entities/, and Concepts/ for notes related to: [TOPIC].

Tasks:
- Merge duplicates or rename for consistency.
- Add missing [[wikilinks]] and entity pages where helpful.
- Update Indexes/tools.md and Indexes/frameworks.md (create if missing).
- List 5 gaps that need new sources or user decisions.`,
  },
  {
    id: "lint-weekly",
    title: "Weekly lint (inconsistencies + gaps)",
    body: `Run a lint pass across the vault:
- Broken or suspect [[wikilinks]]
- Contradictions between pages
- Stale pages (no inbound links) that should be merged or deleted
- Missing Sources/ citations for factual claims

Output: prioritized fix list with suggested patches (patch per file).`,
  },
  {
    id: "query-with-context",
    title: "Answer using vault context first",
    body: `Before answering, list which 3–5 existing notes you want to treat as ground context (paste titles).

Question: [YOUR QUESTION]

If the vault lacks evidence, say what's missing and propose the smallest new page(s) to create.`,
  },
  {
    id: "youtube-transcript",
    title: "Ingest YouTube transcript",
    body: `Below is a video transcript. Create:
- Sources/YouTube/[slug].md with metadata (URL, channel, date if known)
- Wiki pages for each major concept with links to Entities/ as needed
- Update Indexes/MASTER.md

Transcript:
[PASTE TRANSCRIPT]`,
  },
  {
    id: "exec-brief",
    title: "Executive brief from vault",
    body: `Using the following pasted wiki sections only, produce a 250-word brief for [AUDIENCE] about [TOPIC]. Include risks, decisions needed, and links to source pages by title.

---BEGIN WIKI EXCERPTS---
[PASTE 3–5 SECTIONS]
---END---`,
  },
];
