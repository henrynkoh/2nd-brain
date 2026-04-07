import Link from "next/link";

import { PROGRAM_OVERVIEW } from "@/lib/curriculum-days";
import { SOURCE_VIDEO_URL } from "@/lib/site";

export const metadata = {
  title: "Facilitator guide",
};

const sampleSchedule = [
  { block: "Week before", items: ["Confirm room + A/V", "Share prerequisites + install links", "Seed Drive/Git with templates"] },
  {
    block: "Each day",
    items: [
      "00:00–00:10 — Check-in, parking lot questions",
      "00:10–01:10 — Morning: theory + tie to video",
      "01:10–01:20 — Break",
      "01:20–02:50 — Workshop: live demo + team work",
      "02:50–03:00 — Deliverables recap + homework",
    ],
  },
  { block: "Day 5–6", items: ["Reserve mentor slots (15–20 min)", "Collect bio + 3 questions for each guest"] },
  { block: "Day 7", items: ["Small-group demos (45–60 min)", "Closing circle + photos + template zip"] },
] as const;

export default function FacilitatorPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-wrap gap-3 text-xs text-zinc-500">
        <Link href="/" className="transition hover:text-white">
          Home
        </Link>
        <span>·</span>
        <span className="text-zinc-600">Facilitator</span>
      </div>

      <h1 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">Facilitator checklist</h1>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-400">
        Use this alongside the day pages. The cohort assumes a technical facilitator comfortable with Obsidian, Markdown, and
        Claude Projects or Claude Code—plus patience for founders who are new to wikilinks.
      </p>

      <div className="mt-10 space-y-6 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-6">
        <h2 className="text-lg font-semibold text-white">Source video</h2>
        <p className="text-sm text-zinc-400">
          Keep the{" "}
          <a href={SOURCE_VIDEO_URL} target="_blank" rel="noopener noreferrer" className="text-violet-300 hover:underline">
            reference walkthrough
          </a>{" "}
          open during Day 1–2. Bookmark chapters if you pre-scout the runtime for demos.
        </p>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold text-white">Logistics snapshot</h2>
        <ul className="mt-4 space-y-2 text-sm text-zinc-400">
          <li>
            <strong className="text-zinc-200">Audience:</strong> {PROGRAM_OVERVIEW.audience}
          </li>
          <li>
            <strong className="text-zinc-200">Size:</strong> {PROGRAM_OVERVIEW.groupSize}
          </li>
          <li>
            <strong className="text-zinc-200">Cadence:</strong> {PROGRAM_OVERVIEW.duration}
          </li>
          <li>
            <strong className="text-zinc-200">Format:</strong> {PROGRAM_OVERVIEW.format}
          </li>
        </ul>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold text-white">Sample in-person day (adjust)</h2>
        <ul className="mt-6 space-y-6">
          {sampleSchedule.map((s) => (
            <li key={s.block} className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5">
              <p className="text-sm font-semibold text-emerald-400">{s.block}</p>
              <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-zinc-400">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-zinc-900/40 p-6">
        <h2 className="text-lg font-semibold text-white">Facilitation patterns that work</h2>
        <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-400">
          <li>End every session with deliverables visible in Obsidian (folders, links, or screenshots).</li>
          <li>Pair stronger vault builders with newer teams for 20 minutes mid-workshop.</li>
          <li>Keep a public “sample vault” on USB or repo for demos when Wi‑Fi fails.</li>
          <li>Graph review: rotate who shares screen to avoid one team dominating airtime.</li>
        </ul>
      </div>

      <p className="mt-10 text-sm text-zinc-500">
        Templates live on the{" "}
        <Link href="/prompts" className="text-violet-400 hover:underline">
          Prompts
        </Link>{" "}
        page (CLAUDE.md + ingest/lint prompts).
      </p>
    </main>
  );
}
