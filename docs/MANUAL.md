# Manual — Seattle Second Brain Week (web app)

## 1. Purpose

This application is a **static curriculum viewer** for a **7-day, greater Seattle** cohort that teaches **startup teams** to build a lightweight **Markdown “second brain”** using:

- **Obsidian** (or any Markdown editor) with **wikilinks** and graph view  
- A **single folder vault** with `RAW`, `Wiki`, `Indexes`, etc.  
- **Claude** (claude.ai, Projects, or Claude Code) to **organize** notes—not a vector database  

The app does **not** connect to Obsidian or Anthropic; it documents how cohorts should work.

**Source video (conceptual alignment):** `https://www.youtube.com/watch?v=nldkPgp3aIA`

---

## 2. Technical stack

| Item | Version / note |
|------|----------------|
| Framework | Next.js 16 (App Router) |
| React | 19 |
| Styling | Tailwind CSS 4 |
| Rendering | Static generation for day routes (`generateStaticParams`) |

**Repository layout (source, not `node_modules` / `.next`):**

```
seattle-second-brain-curriculum/
├── README.md
├── docs/
│   ├── QUICKSTART.md
│   ├── TUTORIAL.md
│   ├── MANUAL.md          ← this file
│   └── marketing/         ← ad & post templates
├── src/
│   ├── app/               ← routes (pages)
│   ├── components/        ← CopyButton, SiteHeader
│   └── lib/               ← curriculum data, prompts, disclaimers
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 3. Routes reference

| URL path | Description |
|----------|-------------|
| `/` | Landing: positioning, cohort snapshot, 7-day list |
| `/curriculum` | Program overview: audience, prerequisites, materials, rhythm |
| `/curriculum/day/[1–7]` | Single day: objectives, video ideas, steps, workshop, homework, deliverables |
| `/prompts` | `CLAUDE.md` template + copy-paste prompts |
| `/facilitator` | Logistics, sample schedule, facilitation patterns |
| `/post-week` | Ongoing support, metrics, challenges |

---

## 4. Data modules (`src/lib/`)

| File | Role |
|------|------|
| `site.ts` | `SITE_NAME`, `SOURCE_VIDEO_URL` |
| `disclaimer.ts` | Footer disclaimer text |
| `types.ts` | `CurriculumDay` shape |
| `curriculum-days.ts` | `PROGRAM_OVERVIEW`, `POST_PROGRAM`, `CURRICULUM_DAYS` |
| `curriculum.ts` | Re-exports + `getDay()` |
| `prompts.ts` | `CLAUDE_MD_TEMPLATE`, `PROMPTS` |

To **edit curriculum text**, change `curriculum-days.ts` / `prompts.ts` and redeploy. There is no CMS.

---

## 5. Components

- **`SiteHeader`**: Global navigation.  
- **`CopyButton`** (client): Copies text via `navigator.clipboard`. Requires **HTTPS** or `localhost`.

---

## 6. Scripts

| Command | Effect |
|---------|--------|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |

---

## 7. Troubleshooting

| Issue | What to try |
|--------|-------------|
| **Copy** does nothing | Use `localhost` or HTTPS; check clipboard permissions. |
| **Workspace root warning** during build | Multiple `package-lock.json` files in parent paths; run commands from `seattle-second-brain-curriculum`; often benign. |
| **404 on day route** | Only days `1`–`7` are valid. |
| **Stale content after edit** | Hard refresh; restart `next dev`; rebuild for production. |

---

## 8. Legal and educational posture

- Footer states the site is **not** affiliated with Anthropic, Obsidian, or YouTube.  
- Marketing copy must avoid guaranteed **token savings**, **revenue**, or **AI outcomes**. See [marketing/ADS-DISCLAIMERS.md](./marketing/ADS-DISCLAIMERS.md).

---

## 9. Glossary

| Term | Meaning |
|------|---------|
| `RAW` | Inbox for unprocessed Markdown/PDF text exports |
| `Wiki` | Curated, linked pages |
| `Indexes` | Tables of tools, frameworks, open questions |
| Second brain | Personal/company knowledge system in Markdown + links |
