/** Source video: Karpathy-style Markdown “second brain” / LLM wiki workflow (Obsidian + Claude). */
export const SOURCE_VIDEO_URL =
  "https://www.youtube.com/watch?v=nldkPgp3aIA" as const;

export const SITE_NAME = "Seattle Second Brain Week" as const;

/** Set `NEXT_PUBLIC_GITHUB_REPO_URL` in `.env.local` (e.g. `https://github.com/you/seattle-second-brain-curriculum`). */
export function getGithubRepoUrl(): string {
  const u = process.env.NEXT_PUBLIC_GITHUB_REPO_URL;
  if (typeof u === "string" && u.length > 0) return u;
  return "https://github.com";
}

/** Link to a file on the default branch (`main`) in the configured repo; `null` if env not set. */
export function getGithubBlobUrl(repoRelativePath: string): string | null {
  const base = process.env.NEXT_PUBLIC_GITHUB_REPO_URL;
  if (typeof base !== "string" || base.length === 0) return null;
  const clean = base.replace(/\/$/, "");
  const path = repoRelativePath.replace(/^\/+/, "");
  return `${clean}/blob/main/${path}`;
}

export const LANDING_NAV: readonly { id: string; label: string }[] = [
  { id: "hero", label: "Intro" },
  { id: "why", label: "Why" },
  { id: "program", label: "Program" },
  { id: "cohort", label: "Cohort" },
  { id: "flow", label: "Workflow" },
  { id: "features", label: "Features" },
  { id: "days", label: "7 days" },
  { id: "prompts", label: "Prompts" },
  { id: "facilitate", label: "Facilitate" },
  { id: "success", label: "Success" },
  { id: "docs", label: "Docs" },
  { id: "cta", label: "Start" },
] as const;
