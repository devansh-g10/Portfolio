export const leetcode = {
  updated: "2026-12-04",
  solved: [
    { difficulty: "Easy", count: 247, color: "#1cbaba" },
    { difficulty: "Medium", count: 264, color: "#ffb700" },
    { difficulty: "Hard", count: 51, color: "#f63737" },
  ],
  rating: 1953.5480231958993,
  contests: 9,
  badges: ["Knight", "365 Days Badge", "Annual Badge 2026", "200 Days Badge 2026",
    "100 Days Badge 2026", "50 Days Badge 2026", "50 Days Badge 2025",
    "Jul LeetCoding Challenge", "Jun LeetCoding Challenge", "May LeetCoding Challenge"],
};

export interface ContributionDay {
  date: string;
  contributionCount: number;
  weekday: number;
  contributionLevel: string;
}
export interface Calendar {
  totalContributions: number;
  weeks: { contributionDays: ContributionDay[] }[];
}
export interface PublicRepository {
  name: string;
  description: string | null;
  license: string;
  fork: boolean;
}
export interface Repositories {
  count: number;
  stars: number;
  selected: PublicRepository[];
}
export interface Dated<T> {
  value: T;
  updated: string;
  stale: boolean;
}
export interface GithubActivity {
  repositories: Dated<Repositories> | null;
  calendar: Dated<Calendar> | null;
}
