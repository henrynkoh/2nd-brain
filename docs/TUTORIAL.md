# Tutorial: Running the cohort with this app

This walkthrough is for **facilitators** and **participants** in the **7-day Seattle-area** “second brain” intensive (Obsidian + Markdown + Claude; **no** vector DB required).

---

## Part 1 — Environment (20 minutes)

### 1.1 Run the curriculum site locally

Follow [QUICKSTART.md](./QUICKSTART.md). Confirm the homepage loads.

### 1.2 Install participant tools (before Day 1)

Each team should have:

- **Obsidian** (or agreed Markdown editor) with **local folder** vault  
- **Claude** access (Anthropic account; Projects or Claude Code optional)  
- A place for **non-sensitive** sample docs (public articles, pitch outline, one-pager)  

**Do not** require proprietary customer data in shared demos; use redacted samples.

### 1.3 Open the reference video (optional pre-read)

From the app home or `src/lib/site.ts`, open the **source video** link. Skim **Day 1–2** segments so the cohort shares vocabulary for “RAW → Wiki → Indexes.”

---

## Part 2 — Week navigation (15 minutes)

### 2.1 Program overview

Open `/curriculum` and confirm:

- **Audience** and **group size** match your venue  
- **Prerequisites** are communicated (Obsidian + Claude)  
- **Materials** (Drive/Git templates) are shared  

### 2.2 Work day by day

For each day `1`–`7`:

1. Open `/curriculum/day/{n}`.  
2. Run **morning** content (theory + tie to video ideas).  
3. Run **hands-on workshop** blocks as written.  
4. Assign **homework**; optionally run **evening** async reflection.  
5. Check **deliverables** before dismissing the session.  

### 2.3 Prompts and `CLAUDE.md`

- Open `/prompts`.  
- Teams paste **`CLAUDE.md`** into repo root or Claude Project instructions.  
- Use **ingest**, **organize**, and **lint** prompts from the same page; adapt paths and safety rules.

### 2.4 Facilitator-only

- Open `/facilitator` for **sample schedule** and **facilitation patterns**.  
- Book **guest mentors** on Days **5–6** (see day pages for suggested roles).

### 2.5 Post-week

- Open `/post-week` for **metrics** and **challenges**.  
- Schedule **monthly lint** or office hours per cohort.

---

## Part 3 — Daily execution tips

| Day | Facilitator focus |
|-----|-------------------|
| 1 | **Completion bias**: vault exists + 3 notes with links, not perfect taxonomy. |
| 2 | Have **2–3 public articles** ready if teams lack material; watch **copyright** on shared demos. |
| 3 | Enforce **naming conventions** (`Entity/`, `Concept/`) before graph review. |
| 4 | Qualitative **token/context** story is enough; no need for exact billing numbers. |
| 5 | **Guest** briefed with 3 questions; **lint** exercise on a sample vault first. |
| 6 | Keep **integration** ideas scoped; avoid turning the week into an unrelated hackathon. |
| 7 | **Scorecard** + **maintenance calendar**; export **prompt zip** from `/prompts`. |

---

## Part 4 — Compliance and data hygiene

- **Anthropic / Obsidian / YouTube**: not affiliated with this curriculum; see footer.  
- **Secrets**: never paste API keys, customer PII, or unreleased financials into shared prompts.  
- **Marketing**: use disclaimers in [marketing/ADS-DISCLAIMERS.md](./marketing/ADS-DISCLAIMERS.md).

---

## Related docs

- [QUICKSTART.md](./QUICKSTART.md) — install and first routes  
- [MANUAL.md](./MANUAL.md) — routes, files, troubleshooting  
- [marketing/](./marketing/) — social, blog, email copy  
