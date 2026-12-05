export type SocialPlatformId = "github" | "linkedin" | "leetcode";

export interface SocialLinkConfig {
  id: SocialPlatformId;
  label: string;
  href: string;
  ariaLabel: string;
}

export interface ProfilePortraitConfig {
  /** Set to a verified public path (e.g. "/images/portrait.webp") when a real photo is added. */
  src: string | null;
  alt: string;
  caption: string | null;
}

export const HOME_PORTRAIT: ProfilePortraitConfig = {
  src: "/assets/profile/devansh-home-enhanced.png",
  alt: "Devansh Maheshwari smiling in a white shirt",
  caption: null,
};

export interface ProfileResumeConfig {
  /** Set to a verified public PDF path (e.g. "/resume.pdf") when an actual resume PDF exists. */
  href: string | null;
  filename: string;
  label: string;
  unavailableLabel: string;
}

export interface ProfileAvailabilityConfig {
  /** Only display availability when intentionally configured by the owner. */
  show: boolean;
  label: string | null;
}

export interface ProfileEducationEntry {
  institution: string;
  degree: string;
  period?: string;
  focus?: string;
}

export interface ProfileEducationConfig {
  heading: string;
  entries: readonly ProfileEducationEntry[];
}

export interface ProfileAboutConfig {
  eyebrow: string;
  headlineLines: readonly [string, string];
  paragraphs: readonly string[];
  caption: string;
  focusAreas: readonly { label: string; value: string }[];
  education: ProfileEducationConfig;
}

export interface PersonalProfileConfig {
  email: string;
  name: string;
  firstName: string;
  lastName: string;
  monogram: string;
  role: string;
  brandTitle: string;
  introduction: string;
  availability: ProfileAvailabilityConfig;
  portrait: ProfilePortraitConfig;
  about: ProfileAboutConfig;
  resume: ProfileResumeConfig;
  socials: readonly SocialLinkConfig[];
}

export const PERSONAL_PROFILE: PersonalProfileConfig = {
  email: "devanshmaheshwari3011@gmail.com",
  name: "Devansh Maheshwari",
  firstName: "Devansh",
  lastName: "Maheshwari",
  monogram: "DM",
  role: "Software Engineer & ML Developer",
  brandTitle: "The AI Odyssey",
  introduction:
    "I build intelligent software, machine learning solutions, and interactive digital experiences.",
  availability: {
    show: false,
    label: null,
  },
  portrait: {
    src: null,
    alt: "Portrait of Devansh Maheshwari",
    caption: null,
  },
  about: {
    eyebrow: "02 / About Me",
    headlineLines: ["Building software.", "Engineering intelligence."],
    paragraphs: [
      "I am Devansh Maheshwari, a Software Engineer and ML Developer focused on bridging structured systems engineering with applied machine intelligence.",
      "Across full-stack web architectures, algorithmic problem solving, and real-time 3D interfaces, I focus on clarity, deterministic performance, and thoughtful human-computer interaction.",
    ],
    caption:
      "Software architecture, applied machine learning, and WebGL-driven digital craft.",
    focusAreas: [
      { label: "Role", value: "Software Engineer & ML Developer" },
      { label: "Primary Focus", value: "Intelligent Software & ML Systems" },
      { label: "Interface Craft", value: "Interactive Web, Three.js & Motion" },
    ],
    education: {
      heading: "Academic Background",
      // Populate verified institution, degree, and period entries when provided.
      entries: [],
    },
  },
  resume: {
    href: "/assets/resume/Devansh_Maheshwari_Resume.pdf",
    filename: "Devansh_Maheshwari_Resume.pdf",
    label: "Download Resume",
    unavailableLabel: "Resume Pending",
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/devansh-g10",
      ariaLabel: "Devansh Maheshwari on GitHub",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/devansh-maheshwari-59b46a219/",
      ariaLabel: "Devansh Maheshwari on LinkedIn",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      href: "https://leetcode.com/u/Devansh_Maheshwari13/",
      ariaLabel: "Devansh Maheshwari on LeetCode",
    },
  ],
};
