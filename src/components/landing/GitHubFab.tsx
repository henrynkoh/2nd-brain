import { getGithubRepoUrl } from "@/lib/site";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.492.5.092.682-.212.682-.412 0-.204-.008-.832-.012-1.504-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.089 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.094.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .201.18.436.688.36A10.015 10.015 0 0022 12c0-5.523-4.477-10-10-10z"
      />
    </svg>
  );
}

export function GitHubFab() {
  const href = getGithubRepoUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-2xl border border-white/15 bg-zinc-900/90 px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_-8px_rgba(139,92,246,0.45)] backdrop-blur-md transition hover:border-violet-400/50 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/80"
      aria-label="View source on GitHub"
    >
      <GitHubIcon className="h-5 w-5 text-violet-300" />
      <span className="hidden sm:inline">GitHub</span>
    </a>
  );
}
