# Seattle Second Brain Week

Next.js site for a **7-day, Seattle-area startup cohort** that executes a practical “second brain” workflow: **Obsidian + Markdown + Claude** (no vector database required), aligned to [this walkthrough](https://www.youtube.com/watch?v=nldkPgp3aIA).

## Documentation

| Doc | Purpose |
|-----|---------|
| [docs/QUICKSTART.md](./docs/QUICKSTART.md) | Install, run, first clicks (under ~5 minutes) |
| [docs/TUTORIAL.md](./docs/TUTORIAL.md) | Facilitator/participant walkthrough for the week |
| [docs/MANUAL.md](./docs/MANUAL.md) | Routes, repo layout, scripts, troubleshooting |
| [docs/marketing/](./docs/marketing/) | Social, blog, newsletter, and email copy templates |

## Run locally

```bash
cd seattle-second-brain-curriculum
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### GitHub links (landing FAB + docs)

Create `.env.local`:

```bash
NEXT_PUBLIC_GITHUB_REPO_URL=https://github.com/henrynkoh/2nd-brain
```

This powers the bottom-right **GitHub** button and the **Repository docs** section links on the home page (`…/blob/main/docs/…`). If unset, the FAB falls back to `https://github.com` and doc cards show setup instructions instead of links.

## Scripts

- `npm run dev` — development server  
- `npm run build` — production build  
- `npm run start` — serve production build  
- `npm run lint` — ESLint  

## Content map (source)

- `src/lib/curriculum-days.ts` — program overview + seven daily curricula  
- `src/lib/prompts.ts` — `CLAUDE.md` template and copy-paste prompts  
- `src/app/` — App Router pages (home, program, days 1–7, prompts, facilitator, post-week)  
- `src/lib/site.ts` — site name + canonical source video URL  

## Stack

Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript.

## Legal / educational posture

The app and docs describe **professional education** for founders and teams. It is **not** affiliated with Anthropic, Obsidian, or YouTube. Do not promise specific business or AI cost outcomes in public marketing; use the disclaimer blocks in [docs/marketing/ADS-DISCLAIMERS.md](./docs/marketing/ADS-DISCLAIMERS.md).
