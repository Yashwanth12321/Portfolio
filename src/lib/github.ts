import { isRecent, type LatelyItem } from "@/lib/lately";

type Repo = {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  private: boolean;
  fork: boolean;
  pushed_at: string | null;
  owner: { login: string };
};

type Commit = {
  commit: { message: string; author: { date: string } | null };
  parents: unknown[];
};

type Options = {
  user: string;
  /** Read-only token. Without it, only public repos can be seen. */
  token?: string;
  notes?: Record<string, { name?: string; about?: string }>;
  hidden?: string[];
  count?: number;
  fetcher?: typeof fetch;
  now?: number;
};

const API = "https://api.github.com";
const MIN_MESSAGE_LENGTH = 12;
/** What GitHub's web editor writes by itself, such as "Update README.md". */
const AUTOMATIC = /^(create|update|delete|rename) \S+$/i;

/** The first line of a commit message, unless it would mean nothing to a visitor. */
function readable(message: string): string | undefined {
  const line = message.split("\n")[0].trim();
  if (line.length < MIN_MESSAGE_LENGTH || !line.includes(" ") || AUTOMATIC.test(line)) {
    return undefined;
  }
  return line[0].toUpperCase() + line.slice(1);
}

/** The projects this user worked on in the last 30 days, newest first. Often fewer than `count`. */
export async function fetchLately({
  user,
  token,
  notes = {},
  hidden = [],
  count = 3,
  fetcher = fetch,
  now = Date.now(),
}: Options): Promise<LatelyItem[]> {
  const get = async <T>(path: string): Promise<T> => {
    const response = await fetcher(`${API}${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    return response.json() as Promise<T>;
  };

  const repos = await get<Repo[]>(
    token
      ? "/user/repos?affiliation=owner&sort=pushed&per_page=20"
      : `/users/${user}/repos?type=owner&sort=pushed&per_page=20`,
  );

  // Only repos this user owns: a company's repos never reach the page, whatever the token can see.
  const recent = repos
    .filter(
      (repo) =>
        repo.pushed_at &&
        isRecent(repo.pushed_at, now) &&
        repo.owner.login.toLowerCase() === user.toLowerCase() &&
        !hidden.includes(repo.name),
    )
    .slice(0, count);

  const items = await Promise.all(
    recent.map(async (repo): Promise<LatelyItem> => {
      const name = notes[repo.name]?.name ?? repo.name;
      const when = repo.pushed_at!;
      if (repo.private) return { name, when };

      // An empty repo answers with an error; its description is enough then.
      const commits = await get<Commit[]>(
        `/repos/${repo.full_name}/commits?author=${user}&per_page=5`,
      ).catch(() => []);
      const last = commits.find(({ parents }) => parents.length < 2);
      const about =
        // The commits of a fork's main branch are mostly other people's work.
        (!repo.fork && last && readable(last.commit.message)) ||
        notes[repo.name]?.about ||
        repo.description ||
        undefined;
      return { name, when, url: repo.html_url, about };
    }),
  );

  return items;
}
