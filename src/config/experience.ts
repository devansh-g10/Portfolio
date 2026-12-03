export interface ExperienceLogoConfig {
  src: string;
  alt: string;
}

export interface ExperienceEntryConfig {
  id: string;
  designation: string;
  company: string | null;
  companyUrl: string | null;
  logo: ExperienceLogoConfig | null;
  employmentDates: string | null;
  /** Numeric timestamp (YYYYMM) used to enforce reverse chronological ordering when supplied. */
  sortOrder: number | null;
  verified: boolean;
  responsibilities: readonly string[];
  contributions: readonly string[];
  technologies: readonly string[];
  achievements: readonly string[];
  certificateUrl: string | null;
  certificateLabel: string | null;
}

export const JOURNEY_SECTION_CONFIG = {
  eyebrow: "04 / MY JOURNEY",
  headingLines: ["Every step.", "A new milestone."] as const,
  introduction:
    "Chronological record of formal computer science education and verified engineering milestones. Provisional records remain concealed in production until supporting documentation and dates are verified.",
} as const;

/**
 * Provisional internship records awaiting document verification (dates, company confirmations,
 * deliverables, and completion certificates). Hidden from production rendering until `verified: true`.
 */
export const EXPERIENCE_ENTRIES: readonly ExperienceEntryConfig[] = [
  {
    id: "shadowfox-data-science-intern",
    designation: "Data Science Intern",
    company: "ShadowFox",
    companyUrl: null,
    logo: null,
    employmentDates: null,
    sortOrder: null,
    verified: false,
    responsibilities: [],
    contributions: [],
    technologies: [],
    achievements: [],
    certificateUrl: null,
    certificateLabel: null,
  },
  {
    id: "python-development-intern",
    designation: "Python Development Intern",
    company: null,
    companyUrl: null,
    logo: null,
    employmentDates: null,
    sortOrder: null,
    verified: false,
    responsibilities: [],
    contributions: [],
    technologies: [],
    achievements: [],
    certificateUrl: null,
    certificateLabel: null,
  },
];

export function getDisplayExperienceEntries(): readonly ExperienceEntryConfig[] {
  const isProd = process.env.NODE_ENV === "production";
  const visible = isProd
    ? EXPERIENCE_ENTRIES.filter((entry) => entry.verified)
    : EXPERIENCE_ENTRIES;

  return [...visible].sort((a, b) => (b.sortOrder ?? 0) - (a.sortOrder ?? 0));
}
