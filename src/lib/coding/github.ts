import type { Calendar, Dated, GithubActivity, PublicRepository, Repositories } from "../../config/coding";

const account = "devansh-g10";
const hour = 3_600_000;
const selectedNames = ["AI-Powered-Personalized-Learning-Path-Recommender", "StudyMatePlus", "vibe"];

class UpstreamError extends Error {
  retryAt: number;
  constructor(headers: Headers) {
    super("GitHub request unavailable");
    const retryAfter = headers.get("retry-after");
    const delay = Number(retryAfter);
    const retryTime = retryAfter && !Number.isFinite(delay)
      ? Date.parse(retryAfter) : Date.now() + delay * 1000;
    const reset = headers.get("x-ratelimit-remaining") === "0"
      ? Number(headers.get("x-ratelimit-reset")) * 1000 : 0;
    this.retryAt = Math.max(Date.now() + 60_000, retryTime || 0, reset || 0);
  }
}

// Separate caches keep a calendar outage independent of anonymous REST results.
function cached<T>(load: (signal: AbortSignal) => Promise<T>) {
  let saved: Dated<T> | null = null;
  let nextAttempt = 0;
  let pending: Promise<void> | undefined;
  return async () => {
    if (Date.now() >= nextAttempt) {
      pending ??= load(AbortSignal.timeout(7000)).then(value => {
        saved = { value, updated: new Date().toISOString(), stale: false };
        nextAttempt = Date.now() + hour;
      }).catch((error: unknown) => {
        nextAttempt = error instanceof UpstreamError ? error.retryAt : Date.now() + 60_000;
        if (saved) saved.stale = true;
      }).finally(() => { pending = undefined; });
      await pending;
    }
    return saved && Date.now() - Date.parse(saved.updated) < 24 * hour ? saved : null;
  };
}

function natural(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

const repositories = cached<Repositories>(async signal => {
  const seen = new Set<number>();
  const selected: PublicRepository[] = [];
  let stars = 0;
  for (let page = 1; ; page++) {
    const response = await fetch(`https://api.github.com/users/${account}/repos?type=owner&sort=full_name&per_page=100&page=${page}`, {
      signal, cache: "no-store", redirect: "error", headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) throw new UpstreamError(response.headers);
    const items = await response.json();
    if (!Array.isArray(items)) throw new Error("Invalid repository list");
    for (const repo of items) {
      if (repo.private !== false || repo.owner?.login?.toLowerCase() !== account) continue;
      if (!natural(repo.id) || !natural(repo.stargazers_count)) throw new Error("Incomplete repository");
      if (seen.has(repo.id)) continue;
      seen.add(repo.id);
      stars += repo.stargazers_count;
      if (selectedNames.includes(repo.name) && repo.license?.spdx_id === "MIT") {
        selected.push({ name: repo.name, description: repo.description, license: "MIT", fork: repo.fork });
      }
    }
    if (!response.headers.get("link")?.includes('rel="next"')) break;
  }
  selected.sort((a, b) => selectedNames.indexOf(a.name) - selectedNames.indexOf(b.name));
  return { count: seen.size, stars, selected };
});

const calendar = cached<Calendar>(async signal => {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST", signal, cache: "no-store", redirect: "error",
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: `{ user(login: "${account}") { contributionsCollection {
      contributionCalendar { totalContributions weeks { contributionDays {
        date weekday contributionCount contributionLevel
      } } }
    } } }` }),
  });
  if (!response.ok) throw new UpstreamError(response.headers);
  const payload = await response.json();
  if (payload.errors?.length) throw new UpstreamError(response.headers);
  const value: Calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;
  if (!natural(value?.totalContributions) || !Array.isArray(value.weeks) || !value.weeks.length)
    throw new Error("Incomplete contribution calendar");
  let sum = 0;
  for (const week of value.weeks) {
    if (!week.contributionDays?.length) throw new Error("Missing contribution days");
    for (const day of week.contributionDays) {
      if (!natural(day.contributionCount) || !natural(day.weekday) || day.weekday > 6 ||
        !/^\d{4}-\d{2}-\d{2}$/.test(day.date) ||
        !["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"].includes(day.contributionLevel))
        throw new Error("Invalid contribution day");
      sum += day.contributionCount;
    }
  }
  if (sum !== value.totalContributions) throw new Error("Incomplete contribution total");
  return value;
});

export async function getGithubActivity(): Promise<GithubActivity> {
  const [repos, contributions] = await Promise.all([repositories(), process.env.GITHUB_TOKEN ? calendar() : null]);
  return { repositories: repos, calendar: contributions };
}
