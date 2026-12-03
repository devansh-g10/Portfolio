export interface EducationEntryConfig {
  id: string;
  university: string;
  degree: string;
  duration: string | null;
  /** Numeric timestamp (YYYYMM) used to enforce reverse chronological ordering when supplied. */
  sortOrder: number | null;
  cgpa: string | null;
  achievements: readonly string[];
  verified: boolean;
}

/**
 * Verified academic credentials. Optional subfields (`duration`, `cgpa`, `achievements`) remain
 * omitted cleanly in the UI unless supplied with verified documentation.
 */
export const EDUCATION_ENTRIES: readonly EducationEntryConfig[] = [
  {
    id: "gla-university-btech-cse",
    university: "GLA University, Mathura",
    degree: "B.Tech in Computer Science & Engineering",
    duration: null,
    sortOrder: null,
    cgpa: null,
    achievements: [],
    verified: true,
  },
];

export function getDisplayEducationEntries(): readonly EducationEntryConfig[] {
  const isProd = process.env.NODE_ENV === "production";
  const visible = isProd
    ? EDUCATION_ENTRIES.filter((entry) => entry.verified)
    : EDUCATION_ENTRIES;

  return [...visible].sort((a, b) => (b.sortOrder ?? 0) - (a.sortOrder ?? 0));
}
