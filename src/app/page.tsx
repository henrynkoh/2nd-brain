import Link from "next/link";

import { GitHubFab } from "@/components/landing/GitHubFab";
import { LandingNavDesktop, LandingNavMobile } from "@/components/landing/LandingNav";
import { CURRICULUM_DAYS, POST_PROGRAM, PROGRAM_OVERVIEW } from "@/lib/curriculum-days";
import { SOURCE_VIDEO_URL, getGithubBlobUrl } from "@/lib/site";

const features = [
  {
    title: "Video-aligned execution",
    desc: "Each day maps concepts from the source walkthrough—Markdown vault, links, indexes, graph, token-aware workflows.",
    accent: "from-violet-500/40 to-indigo-600/25",
    border: "border-violet-500/30",
    icon: "▸",
  },
  {
    title: "No vector DB required",
    desc: "Structure + wikilinks + LLM organization as the retrieval layer—practical for 8–12 Seattle startups in one week.",
    accent: "from-emerald-500/40 to-teal-600/25",
    border: "border-emerald-500/30",
    icon: "◇",
  },
  {
    title: "Facilitator-ready",
    desc: "Morning / workshop / homework / evening rhythm, Seattle venue ideas, mentor slots, and post-week metrics.",
    accent: "from-amber-500/40 to-orange-600/25",
    border: "border-amber-500/30",
    icon: "◎",
  },
  {
    title: "Prompt library",
    desc: "CLAUDE.md template plus ingest, lint, and query prompts you can paste into Claude or Claude Code.",
    accent: "from-sky-500/40 to-cyan-600/25",
    border: "border-sky-500/30",
    icon: "✦",
  },
] as const;

const flowSteps = [
  { step: "1", title: "Collect", desc: "Drop PDFs, notes, and transcripts into RAW.", color: "from-violet-500/30 to-fuchsia-500/20" },
  { step: "2", title: "Organize", desc: "Let Claude structure Wiki pages + wikilinks.", color: "from-fuchsia-500/30 to-pink-500/20" },
  { step: "3", title: "Connect", desc: "Entities, indexes, Obsidian graph review.", color: "from-emerald-500/30 to-cyan-500/20" },
  { step: "4", title: "Query", desc: "Paste small context packs—save tokens.", color: "from-cyan-500/30 to-sky-500/20" },
  { step: "5", title: "Maintain", desc: "Weekly lint, logs, gap research.", color: "from-amber-500/30 to-orange-500/20" },
] as const;

export default function HomePage() {
  return (
    <>
      <LandingNavMobile />

      <div className="relative flex min-h-[calc(100vh-8rem)] min-w-0">
        <aside
          className="hidden lg:fixed lg:left-0 lg:top-14 lg:z-30 lg:flex lg:h-[calc(100vh-3.5rem)] lg:w-[17rem] lg:shrink-0 lg:flex-col lg:border-r lg:border-white/10 lg:bg-zinc-950/95 lg:backdrop-blur-xl"
          aria-label="Section navigation"
        >
          <div className="flex-1 overflow-y-auto overscroll-y-contain [scrollbar-width:thin] [scrollbar-color:rgba(167,139,250,0.35)_transparent]">
            <LandingNavDesktop />
          </div>
          <div className="border-t border-white/10 p-3 text-[10px] leading-relaxed text-zinc-500">
            Scroll the page or tap a section. Active item updates as you read.
          </div>
        </aside>

        <main className="min-w-0 flex-1 lg:ml-[17rem]">
          {/* Hero */}
          <section
            id="hero"
            className="landing-section relative overflow-hidden border-b border-white/10 px-4 py-16 sm:px-6 sm:py-24"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-95"
              style={{
                background:
                  "radial-gradient(ellipse 80% 60% at 20% 10%, rgba(139, 92, 246, 0.4), transparent 55%), radial-gradient(ellipse 70% 50% at 80% 30%, rgba(52, 211, 153, 0.22), transparent 50%), radial-gradient(ellipse 50% 40% at 50% 90%, rgba(251, 191, 36, 0.12), transparent 45%)",
              }}
            />
            <div className="landing-grid-bg pointer-events-none absolute inset-0 opacity-[0.4]" aria-hidden />
            <div className="relative mx-auto max-w-4xl">
              <div className="mb-6 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
                  Greater Seattle startups
                </span>
                <span className="rounded-full border border-violet-500/35 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
                  Obsidian + Claude
                </span>
                <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200">
                  7 days · hands-on
                </span>
              </div>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Build a{" "}
                <span className="bg-gradient-to-r from-violet-300 via-emerald-300 to-amber-200 bg-clip-text text-transparent">
                  second brain
                </span>{" "}
                your team can actually run
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-300">
                One scrollable hub for the full cohort: turn the{" "}
                <a
                  href={SOURCE_VIDEO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-violet-300 underline-offset-4 hover:underline"
                >
                  source video workflow
                </a>{" "}
                (Markdown folder, Obsidian graph, Claude as organizer) into daily objectives and deliverables—without
                embeddings or heavy infra.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#program"
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:brightness-110"
                >
                  Explore program
                </a>
                <Link
                  href="/curriculum/day/1"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
                >
                  Open Day 1 page
                </Link>
                <Link
                  href="/prompts"
                  className="inline-flex items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-100 backdrop-blur-sm transition hover:bg-emerald-500/20"
                >
                  Prompts &amp; CLAUDE.md
                </Link>
              </div>
            </div>
          </section>

          {/* Why */}
          <section id="why" className="landing-section border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-violet-400/90">Why this week</h2>
              <p className="mt-2 max-w-2xl text-3xl font-bold text-white">Compound knowledge like interest</p>
              <p className="mt-3 max-w-2xl text-zinc-400">
                Startups ship fast; context gets lost in chats. This cohort installs a lightweight habit—ingest → organize →
                query → maintain—so research, pitching, and AI-assisted work reuse durable notes instead of paying full
                context tax every time.
              </p>
              <div className="mt-10 grid gap-4 lg:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 to-transparent p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-violet-300">Source</p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Concepts align with a public walkthrough—folder wiki, graph view, LLM as organizer—not a hosted RAG
                    stack.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/15 to-transparent p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">Teams</p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Optional Git sync later; week one is habits and structure your whole team can inspect.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-amber-500/15 to-transparent p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-amber-300">Seattle</p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Cohort-sized for real discussion—pair work, graph reviews, and mentor slots on Days 5–6.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Program */}
          <section id="program" className="landing-section border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-fuchsia-400/90">Program</h2>
              <p className="mt-2 text-3xl font-bold text-white">Goals, prerequisites &amp; rhythm</p>
              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-fuchsia-500/20 bg-zinc-900/50 p-6">
                  <h3 className="font-semibold text-white">Goals</h3>
                  <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                    {PROGRAM_OVERVIEW.goals.map((g) => (
                      <li key={g} className="flex gap-2 border-l-2 border-fuchsia-500/50 pl-3">
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
                  <h3 className="font-semibold text-white">Daily rhythm</h3>
                  <ul className="mt-4 space-y-3 text-sm text-zinc-400">
                    <li>
                      <span className="text-violet-300">Morning (1–2h):</span> theory + tie to the video ideas.
                    </li>
                    <li>
                      <span className="text-emerald-300">Workshop (1–2h):</span> guided implementation.
                    </li>
                    <li>
                      <span className="text-amber-300">Homework (1–3h):</span> apply to your startup.
                    </li>
                    <li>
                      <span className="text-zinc-500">Evening (optional ~30m):</span> async progress share.
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
                  <h3 className="font-semibold text-white">Prerequisites</h3>
                  <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-400">
                    {PROGRAM_OVERVIEW.prerequisites.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
                  <h3 className="font-semibold text-white">Materials</h3>
                  <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-400">
                    {PROGRAM_OVERVIEW.materials.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-zinc-500">{PROGRAM_OVERVIEW.cost}</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Link
                  href="/curriculum"
                  className="inline-flex rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
                >
                  Full program page →
                </Link>
              </div>
            </div>
          </section>

          {/* Cohort */}
          <section id="cohort" className="landing-section border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-emerald-400/90">Cohort</h2>
              <p className="mt-2 text-3xl font-bold text-white">Who &amp; where</p>
              <div className="mt-10 grid gap-8 lg:grid-cols-2">
                <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-b from-emerald-500/10 to-transparent p-6">
                  <h3 className="font-semibold text-white">Audience &amp; size</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{PROGRAM_OVERVIEW.audience}</p>
                  <p className="mt-4 text-sm text-zinc-500">{PROGRAM_OVERVIEW.groupSize}</p>
                  <p className="mt-2 text-sm text-zinc-500">{PROGRAM_OVERVIEW.duration}</p>
                  <p className="mt-2 text-sm text-zinc-500">{PROGRAM_OVERVIEW.format}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
                  <h3 className="font-semibold text-white">Example partner channels</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {PROGRAM_OVERVIEW.cohortExamples.map((x) => (
                      <li
                        key={x}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                      >
                        {x}
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt-8 font-semibold text-white">Venue ideas</h3>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                    {PROGRAM_OVERVIEW.seattleVenues.map((v) => (
                      <li key={v.name}>
                        <strong className="text-zinc-300">{v.name}</strong> — {v.note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Workflow */}
          <section id="flow" className="landing-section border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-cyan-400/90">Workflow</h2>
              <p className="mt-2 text-3xl font-bold text-white">From RAW to maintained wiki</p>
              <p className="mt-3 max-w-2xl text-zinc-400">
                The full loop you will rehearse every day—visual map for facilitators and participants.
              </p>
              <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:flex-wrap">
                {flowSteps.map((s, i) => (
                  <div key={s.step} className="flex min-w-0 flex-1 items-stretch gap-3 lg:min-w-[12rem]">
                    <div
                      className={`flex flex-1 flex-col rounded-2xl border border-white/10 bg-gradient-to-br ${s.color} p-5`}
                    >
                      <span className="font-mono text-xs font-bold text-white/80">{s.step}</span>
                      <p className="mt-2 font-semibold text-white">{s.title}</p>
                      <p className="mt-2 text-sm text-zinc-300">{s.desc}</p>
                    </div>
                    {i < flowSteps.length - 1 ? (
                      <div className="hidden items-center text-zinc-600 lg:flex" aria-hidden>
                        →
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Features */}
          <section id="features" className="landing-section border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-violet-400/90">Features</h2>
              <p className="mt-2 text-3xl font-bold text-white">What makes this curriculum usable</p>
              <ul className="mt-12 grid gap-4 sm:grid-cols-2">
                {features.map((f) => (
                  <li
                    key={f.title}
                    className={`group relative overflow-hidden rounded-2xl border ${f.border} bg-zinc-900/40 p-6 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/10`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br opacity-0 transition group-hover:opacity-100 ${f.accent}`}
                      aria-hidden
                    />
                    <div className="relative">
                      <span className="font-mono text-xl text-violet-300" aria-hidden>
                        {f.icon}
                      </span>
                      <h3 className="mt-3 text-lg font-semibold text-white">{f.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 7 days */}
          <section id="days" className="landing-section border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-amber-400/90">Seven days</h2>
              <p className="mt-2 text-3xl font-bold text-white">Objectives, steps &amp; homework</p>
              <ol className="mt-10 space-y-4">
                {CURRICULUM_DAYS.map((d) => (
                  <li key={d.day}>
                    <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5 transition hover:border-violet-500/35">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/30 to-emerald-500/20 text-sm font-bold text-white">
                            {d.day}
                          </span>
                          <div>
                            <p className="font-semibold text-white">{d.title}</p>
                            <p className="mt-1 text-sm text-zinc-500">{d.focus}</p>
                            <ul className="mt-3 list-inside list-disc text-xs text-zinc-500">
                              {d.objectives.slice(0, 2).map((o) => (
                                <li key={o}>{o}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <Link
                          href={`/curriculum/day/${d.day}`}
                          className="shrink-0 rounded-lg border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/20"
                        >
                          Full day →
                        </Link>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Prompts */}
          <section id="prompts" className="landing-section border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-emerald-400/90">Prompts</h2>
              <p className="mt-2 text-3xl font-bold text-white">CLAUDE.md + copy-paste library</p>
              <p className="mt-3 max-w-2xl text-zinc-400">
                Batch ingest, organize, lint, and query prompts—ready for Claude Projects or Claude Code. Copy buttons on the
                dedicated page.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/prompts"
                  className="inline-flex rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 hover:brightness-110"
                >
                  Open prompts page
                </Link>
              </div>
            </div>
          </section>

          {/* Facilitate */}
          <section id="facilitate" className="landing-section border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-rose-400/90">Facilitate</h2>
              <p className="mt-2 text-3xl font-bold text-white">Run the week with confidence</p>
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <Link
                  href="/facilitator"
                  className="group rounded-2xl border border-rose-500/25 bg-gradient-to-br from-rose-500/15 to-transparent p-8 transition hover:border-rose-400/50"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-rose-300">Guide</p>
                  <p className="mt-2 text-xl font-bold text-white">Facilitator checklist</p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Sample schedule, timing blocks, mentor slots, and patterns that keep cohorts unblocked.
                  </p>
                  <span className="mt-6 inline-block text-sm font-medium text-rose-300 group-hover:underline">Open →</span>
                </Link>
                <Link
                  href="/post-week"
                  className="group rounded-2xl border border-sky-500/25 bg-gradient-to-br from-sky-500/15 to-transparent p-8 transition hover:border-sky-400/50"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-sky-300">After Day 7</p>
                  <p className="mt-2 text-xl font-bold text-white">Post-week support</p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Ongoing check-ins, metrics, and challenge mitigations for alumni.
                  </p>
                  <span className="mt-6 inline-block text-sm font-medium text-sky-300 group-hover:underline">Open →</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Success */}
          <section id="success" className="landing-section border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-amber-400/90">Success</h2>
              <p className="mt-2 text-3xl font-bold text-white">Post-program metrics &amp; challenges</p>
              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-amber-500/20 bg-zinc-900/50 p-6">
                  <h3 className="font-semibold text-white">Metrics</h3>
                  <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                    {POST_PROGRAM.metrics.map((m) => (
                      <li key={m} className="flex gap-2">
                        <span className="text-amber-400">✓</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
                  <h3 className="font-semibold text-white">Challenges</h3>
                  <ul className="mt-4 space-y-4 text-sm">
                    {POST_PROGRAM.challenges.map((c) => (
                      <li key={c.issue}>
                        <p className="font-medium text-zinc-200">{c.issue}</p>
                        <p className="mt-1 text-zinc-500">{c.mitigation}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-8">
                <p className="text-xs uppercase tracking-wide text-zinc-500">Ongoing</p>
                <ul className="mt-2 list-inside list-disc text-sm text-zinc-400">
                  {POST_PROGRAM.ongoing.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Docs */}
          <section id="docs" className="landing-section border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-indigo-400/90">Repository docs</h2>
              <p className="mt-2 text-3xl font-bold text-white">Quickstart, manual &amp; tutorial</p>
              <p className="mt-3 max-w-2xl text-zinc-400">
                In the GitHub repo, the{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-zinc-200">docs/</code> folder has install
                steps, route reference, facilitator walkthrough, and marketing templates. Links below work when{" "}
                <code className="rounded bg-white/10 px-1 text-xs">NEXT_PUBLIC_GITHUB_REPO_URL</code> points at your repo.
              </p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {(
                  [
                    { path: "docs/QUICKSTART.md", label: "QUICKSTART.md", desc: "Install & first clicks" },
                    { path: "docs/MANUAL.md", label: "MANUAL.md", desc: "Routes, lib, troubleshooting" },
                    { path: "docs/TUTORIAL.md", label: "TUTORIAL.md", desc: "Cohort walkthrough" },
                    { path: "docs/marketing/README.md", label: "marketing/README.md", desc: "Social, email, blog copy" },
                  ] as const
                ).map((r) => {
                  const href = getGithubBlobUrl(r.path);
                  return (
                    <li key={r.path}>
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-2xl border border-white/10 bg-zinc-900/30 p-5 transition hover:border-indigo-500/40 hover:bg-zinc-900/50"
                        >
                          <p className="font-semibold text-white">{r.label}</p>
                          <p className="mt-1 text-sm text-zinc-500">{r.desc}</p>
                          <span className="mt-3 inline-block text-xs font-medium text-indigo-400">Open on GitHub →</span>
                        </a>
                      ) : (
                        <div className="rounded-2xl border border-dashed border-white/15 bg-zinc-900/20 p-5">
                          <p className="font-semibold text-zinc-300">{r.label}</p>
                          <p className="mt-1 text-sm text-zinc-500">{r.desc}</p>
                          <p className="mt-3 text-xs text-zinc-600">
                            Set <code className="rounded bg-white/10 px-1">NEXT_PUBLIC_GITHUB_REPO_URL</code> to enable
                            links.
                          </p>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-6 text-sm text-zinc-500">
                Locally, files live at <code className="rounded bg-white/10 px-1">seattle-second-brain-curriculum/docs/</code>.
              </p>
            </div>
          </section>

          {/* CTA */}
          <section id="cta" className="landing-section px-4 py-16 sm:px-6 sm:py-24">
            <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/15 via-zinc-900/80 to-emerald-500/15 p-8 text-center sm:p-12">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Start the week</h2>
              <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400">
                Jump into Day 1, copy prompts, or share this page with your cohort. Use the left nav (desktop) or chips
                (mobile) to move between sections anytime.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/curriculum/day/1"
                  className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-100"
                >
                  Day 1 →
                </Link>
                <Link
                  href="/prompts"
                  className="rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/5"
                >
                  Prompts
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>

      <GitHubFab />
    </>
  );
}
