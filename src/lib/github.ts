type GithubRepo = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
  private: boolean;
  topics: string[];
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  created_at: string;
};

const GITHUB_USER = 'samurun';
/** Only repos tagged with this GitHub topic will be shown. */
const FEATURED_TOPIC = 'portfolio';

export type GithubProject = {
  /** ISO timestamp of the last push. */
  date: string;
  slug: string;
  name: string;
  description: string;
  url: string;
  /** Live demo URL from the repo's "Website" field, if set. */
  homepage: string | null;
  /** Repo topics minus FEATURED_TOPIC, or the main language as a fallback. */
  tags: string[];
};

/**
 * All of the user's repos, cached for an hour. Both helpers below call this
 * with the same URL and options, so Next.js dedupes it into one request.
 */
async function fetchRepos(): Promise<GithubRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(process.env.GITHUB_TOKEN && {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        }),
      },
      next: { revalidate: 3600 },
    },
  );

  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
  return res.json();
}

/** Public repos tagged with FEATURED_TOPIC, most recently pushed first. */
export async function getGithubProjects(): Promise<GithubProject[]> {
  try {
    const repos = await fetchRepos();

    return repos
      .filter(
        (r) =>
          !r.fork &&
          !r.archived &&
          !r.private &&
          r.description &&
          r.topics?.includes(FEATURED_TOPIC),
      )
      .map((r) => ({
        date: r.pushed_at,
        slug: r.name,
        name: r.name,
        description: r.description ?? '',
        // FEATURED_TOPIC only selects the repo; it isn't part of its stack.
        tags: (() => {
          const topics = (r.topics ?? []).filter((t) => t !== FEATURED_TOPIC);
          if (topics.length) return topics.slice(0, 5);
          return r.language ? [r.language.toLowerCase()] : [];
        })(),
        url: r.html_url,
        homepage: r.homepage?.trim() || null,
      }))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch {
    return [];
  }
}

export type LatestPush = {
  repo: string;
  url: string;
  /** ISO timestamp of the push. */
  pushedAt: string;
};

/** The most recently pushed public, non-fork repo (any topic), or null. */
export async function getLatestPush(): Promise<LatestPush | null> {
  try {
    const repos = await fetchRepos();
    const latest = repos
      .filter((r) => !r.fork && !r.private)
      .sort(
        (a, b) =>
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime(),
      )[0];

    return latest
      ? { repo: latest.name, url: latest.html_url, pushedAt: latest.pushed_at }
      : null;
  } catch {
    return null;
  }
}
