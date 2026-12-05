import { useEffect, useState } from 'react';
import { Github, GitCommit, GitBranch, GitPullRequest, Star, ExternalLink, RefreshCw, BookOpen, type LucideIcon } from 'lucide-react';
import { SectionBody, SectionHeader, Reveal, cardClass } from './ui';

// ─── Types ──────────────────────────────────────────────────────────────────────

interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string; url: string };
  created_at: string;
  payload: {
    // GitHub has trimmed these payloads over time (e.g. PRs no longer carry a
    // title and pushes no longer list commits), so every field is optional.
    commits?: { message?: string; sha?: string }[];
    ref?: string;
    ref_type?: string;
    head?: string;
    number?: number;
    pull_request?: { title?: string; merged?: boolean; html_url?: string; number?: number };
    action?: string;
  };
}

interface GitHubRepo {
  name: string;
  html_url: string;
  language: string | null;
  pushed_at: string;
  stargazers_count: number;
  description: string | null;
}


interface FeedItem {
  id: string;
  icon: LucideIcon;
  label: string;
  repo: string;
  repoUrl: string;
  time: string;
  link?: string;
}

// ─── Constants ──────────────────────────────────────────────────────────────────

interface LangStat { lang: string; pct: number; color: string }

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Go: '#00ADD8',
  Rust: '#dea584',
};

// ─── Helpers ────────────────────────────────────────────────────────────────────

function computeLangStats(repos: GitHubRepo[]): LangStat[] {
  const counts: Record<string, number> = {};
  for (const r of repos) if (r.language) counts[r.language] = (counts[r.language] ?? 0) + 1;
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  if (!total) return [];
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([lang, n]) => ({ lang, pct: Math.round((n / total) * 100), color: LANG_COLORS[lang] ?? '#8b949e' }));
}

function timeAgo(dateStr: string): string {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d ago`;
  return `${Math.floor(diff / 2592000)}mo ago`;
}

function parseEvents(events: GitHubEvent[]): FeedItem[] {
  const items: FeedItem[] = [];

  for (const ev of events) {
    if (items.length >= 5) break;
    const repoName = ev.repo.name.replace('h10khxn/', '');
    const repoUrl = `https://github.com/${ev.repo.name}`;

    if (ev.type === 'PushEvent') {
      const branch = (ev.payload.ref ?? '').replace('refs/heads/', '') || 'main';
      const sha = ev.payload.head?.slice(0, 7);
      const firstLine = ev.payload.commits?.[0]?.message?.split('\n')[0];
      const msg = firstLine ? firstLine.slice(0, 72) : `Pushed to ${branch}`;
      items.push({
        id: ev.id,
        icon: GitCommit,
        label: msg,
        repo: repoName,
        repoUrl,
        time: timeAgo(ev.created_at),
        link: sha ? `https://github.com/${ev.repo.name}/commit/${ev.payload.head}` : repoUrl,
      });
    } else if (ev.type === 'CreateEvent' && ev.payload.ref_type === 'branch') {
      items.push({
        id: ev.id,
        icon: GitBranch,
        label: `Created branch "${ev.payload.ref}"`,
        repo: repoName,
        repoUrl,
        time: timeAgo(ev.created_at),
        link: repoUrl,
      });
    } else if (ev.type === 'CreateEvent' && ev.payload.ref_type === 'repository') {
      items.push({
        id: ev.id,
        icon: BookOpen,
        label: `Created repository`,
        repo: repoName,
        repoUrl,
        time: timeAgo(ev.created_at),
        link: repoUrl,
      });
    } else if (ev.type === 'PullRequestEvent' && ev.payload.pull_request) {
      const pr = ev.payload.pull_request;
      const number = pr.number ?? ev.payload.number;
      const verb = ev.payload.action === 'closed' ? (pr.merged ? 'Merged' : 'Closed') : 'Opened';
      items.push({
        id: ev.id,
        icon: GitPullRequest,
        label: pr.title ? pr.title.slice(0, 72) : `${verb} pull request${number ? ` #${number}` : ''}`,
        repo: repoName,
        repoUrl,
        time: timeAgo(ev.created_at),
        link: pr.html_url ?? (number ? `${repoUrl}/pull/${number}` : repoUrl),
      });
    } else if (ev.type === 'WatchEvent') {
      items.push({
        id: ev.id,
        icon: Star,
        label: `Starred repository`,
        repo: repoName,
        repoUrl,
        time: timeAgo(ev.created_at),
        link: repoUrl,
      });
    }
  }

  return items;
}

// Unexpected API data should empty the list, not crash the page.
function safeParse(events: GitHubEvent[]): FeedItem[] {
  try {
    return parseEvents(events);
  } catch {
    return [];
  }
}

// ─── Cache ──────────────────────────────────────────────────────────────────────
// GitHub allows 60 unauthenticated requests per hour per visitor and each load
// uses 2, so results are cached in the browser for 30 minutes. If GitHub refuses
// a request, older cached data is shown; with no cache, a link card is shown.

const USER = 'h10khxn';
const CACHE_KEY = 'gh-feed-v2';
const CACHE_TTL_MS = 30 * 60 * 1000;

interface FeedCache {
  at: number;
  events: GitHubEvent[];
  repos: GitHubRepo[];
}

function readCache(): FeedCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as FeedCache) : null;
  } catch {
    return null;
  }
}

const isFresh = (c: FeedCache | null) => !!c && Date.now() - c.at < CACHE_TTL_MS;

// Keep only the fields the UI uses so the cache stays small.
function trimEvents(events: GitHubEvent[]): GitHubEvent[] {
  return events.map(({ id, type, repo, created_at, payload }) => ({
    id,
    type,
    repo: { name: repo.name, url: repo.url },
    created_at,
    payload: {
      commits: payload.commits?.slice(0, 1).map(({ message, sha }) => ({ message, sha })),
      ref: payload.ref,
      ref_type: payload.ref_type,
      head: payload.head,
      number: payload.number,
      pull_request: payload.pull_request && {
        title: payload.pull_request.title,
        merged: payload.pull_request.merged,
        html_url: payload.pull_request.html_url,
        number: payload.pull_request.number,
      },
      action: payload.action,
    },
  }));
}

function trimRepos(repos: GitHubRepo[]): GitHubRepo[] {
  return repos.map(({ name, html_url, language, pushed_at, stargazers_count, description }) => ({
    name, html_url, language, pushed_at, stargazers_count, description,
  }));
}

// ─── Pieces ─────────────────────────────────────────────────────────────────────

function Skeleton({ rows }: { rows: number }) {
  return (
    <div className="space-y-3 p-5">
      {[...Array(rows)].map((_, i) => (
        <div key={i} className="space-y-2">
          <div className="h-3 w-3/4 animate-pulse rounded bg-white/5" />
          <div className="h-2.5 w-1/3 animate-pulse rounded bg-white/5" />
        </div>
      ))}
    </div>
  );
}

function ProfileLink({ className = '' }: { className?: string }) {
  return (
    <a
      href={`https://github.com/${USER}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-teal-400 focus:outline-none focus-visible:underline ${className}`}
    >
      View profile on GitHub <ExternalLink className="h-3.5 w-3.5" />
    </a>
  );
}

// ─── Component ──────────────────────────────────────────────────────────────────

export default function GitHubFeed() {
  const [feed, setFeed] = useState<FeedCache | null>(readCache);
  const [loading, setLoading] = useState(() => !isFresh(readCache()));
  const [failed, setFailed] = useState(false);

  // State is only set inside promise callbacks, so this is safe to start from
  // the mount effect.
  const loadFeed = () =>
    Promise.all([
      fetch(`https://api.github.com/users/${USER}/events/public?per_page=30`),
      fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=20`),
    ])
      .then(([evRes, repoRes]) => {
        if (!evRes.ok || !repoRes.ok) throw new Error(`GitHub ${evRes.status}/${repoRes.status}`);
        return Promise.all([
          evRes.json() as Promise<GitHubEvent[]>,
          repoRes.json() as Promise<GitHubRepo[]>,
        ]);
      })
      .then(([events, repos]) => {
        const next: FeedCache = { at: Date.now(), events: trimEvents(events), repos: trimRepos(repos) };
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(next)); } catch { /* storage full or blocked */ }
        setFeed(next);
        setFailed(false);
      })
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));

  const refresh = () => {
    setLoading(true);
    loadFeed();
  };

  useEffect(() => {
    if (!isFresh(readCache())) loadFeed();
  }, []);

  const items = feed ? safeParse(feed.events) : [];
  const repos = feed ? feed.repos.slice(0, 3) : [];
  const langStats = feed ? computeLangStats(feed.repos) : [];

  return (
    <SectionBody>
      <SectionHeader
        eyebrow="Activity"
        title="On GitHub"
        description={<>Recent public activity from <a href={`https://github.com/${USER}`} target="_blank" rel="noopener noreferrer" className="text-zinc-200 underline decoration-white/20 underline-offset-4 hover:text-teal-400">@{USER}</a>.</>}
      />

      {!feed && !loading ? (
        // GitHub refused and nothing is cached: link out instead of hiding the section.
        <Reveal className={`${cardClass} flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between`}>
          <div className="flex items-center gap-3">
            <Github className="h-6 w-6 text-zinc-400" />
            <p className="text-sm text-zinc-400">Live activity couldn't be loaded right now.</p>
          </div>
          <ProfileLink />
        </Reveal>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Recent events */}
          <Reveal className={`${cardClass} overflow-hidden`}>
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span className="text-xs text-zinc-500">
                {feed ? `Updated ${timeAgo(new Date(feed.at).toISOString())}` : 'Loading…'}
                {failed && feed && ' · couldn’t refresh, showing saved data'}
              </span>
              <button
                onClick={refresh}
                disabled={loading}
                className="inline-flex items-center gap-1.5 text-xs text-zinc-500 transition-colors hover:text-zinc-200 disabled:opacity-40 focus:outline-none focus-visible:underline"
              >
                <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
                Refresh
              </button>
            </div>
            {loading && !feed ? (
              <Skeleton rows={5} />
            ) : items.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-zinc-500">No recent public activity.</p>
            ) : (
              <ul className="divide-y divide-white/[0.06]">
                {items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.link ?? item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 px-5 py-3 transition-colors hover:bg-white/[0.03] focus:outline-none focus-visible:bg-white/[0.05]"
                      >
                        <Icon size={15} className="mt-0.5 flex-shrink-0 text-zinc-500" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm text-zinc-300">{item.label}</span>
                          <span className="block text-xs text-zinc-500">{item.repo}</span>
                        </span>
                        <span className="flex-shrink-0 text-xs text-zinc-500">{item.time}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </Reveal>

          {/* Languages + recently active repos */}
          <div className="space-y-6">
            {langStats.length > 0 && (
              <Reveal className={`${cardClass} p-5`}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">Languages</p>
                <div className="mb-3 flex h-2 gap-px overflow-hidden rounded-full">
                  {langStats.map(({ lang, pct, color }) => (
                    <div key={lang} style={{ width: `${pct}%`, background: color }} title={`${lang} ${pct}%`} className="h-full" />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {langStats.map(({ lang, pct, color }) => (
                    <span key={lang} className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                      {lang} <span className="text-zinc-600">{pct}%</span>
                    </span>
                  ))}
                </div>
              </Reveal>
            )}

            <Reveal className={`${cardClass} overflow-hidden`}>
              <p className="border-b border-white/10 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Recently active
              </p>
              {loading && !feed ? (
                <Skeleton rows={3} />
              ) : (
                <ul className="divide-y divide-white/[0.06]">
                  {repos.map((repo) => (
                    <li key={repo.name}>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-5 py-3 transition-colors hover:bg-white/[0.03] focus:outline-none focus-visible:bg-white/[0.05]"
                      >
                        <span className="flex items-center justify-between gap-3">
                          <span className="truncate text-sm font-medium text-zinc-200">{repo.name}</span>
                          <span className="flex-shrink-0 text-xs text-zinc-500">{timeAgo(repo.pushed_at)}</span>
                        </span>
                        {repo.description && (
                          <span className="mt-1 block line-clamp-1 text-xs text-zinc-500">{repo.description}</span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>

            <ProfileLink />
          </div>
        </div>
      )}
    </SectionBody>
  );
}
