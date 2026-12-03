export type ExpertiseIconKind =
  | "architecture"
  | "intelligence"
  | "fullstack"
  | "tooling";

export interface ExpertiseCategoryConfig {
  id: string;
  index: string;
  fullTitle: string;
  titleLine1: string;
  titleLine2: string;
  icon: ExpertiseIconKind;
  description: string;
  focusTags: readonly string[];
}

export interface TechnicalExpertiseSectionConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  categories: readonly ExpertiseCategoryConfig[];
}

export const TECHNICAL_EXPERTISE_CONFIG: TechnicalExpertiseSectionConfig = {
  eyebrow: "03 / Technical Expertise",
  title: "My Expertise",
  subtitle:
    "Foundational engineering discipline combined with applied machine learning and interactive web execution.",
  categories: [
    {
      id: "software-engineering",
      index: "01",
      fullTitle: "Software Engineering",
      titleLine1: "Software",
      titleLine2: "Engineering",
      icon: "architecture",
      description:
        "Designing clean, modular architectures grounded in algorithms, strong typing, predictable state flow, and maintainable code structure.",
      focusTags: [
        "Algorithms & Data Structures",
        "TypeScript",
        "Clean Architecture",
        "Performance Optimization",
      ],
    },
    {
      id: "ai-ml",
      index: "02",
      fullTitle: "Artificial Intelligence & Machine Learning",
      titleLine1: "Artificial Intelligence",
      titleLine2: "& Machine Learning",
      icon: "intelligence",
      description:
        "Engineering machine learning solutions, structured data pipelines, and intelligent software systems built for practical evaluation and integration.",
      focusTags: [
        "Machine Learning",
        "Applied AI",
        "Data Processing",
        "Model Workflows",
      ],
    },
    {
      id: "full-stack",
      index: "03",
      fullTitle: "Full-Stack Development",
      titleLine1: "Full-Stack",
      titleLine2: "Development",
      icon: "fullstack",
      description:
        "Crafting end-to-end web applications uniting App Router architecture, responsive UI systems, GSAP choreography, and real-time Three.js WebGL.",
      focusTags: [
        "Next.js",
        "React",
        "Three.js / R3F",
        "Tailwind CSS & GSAP",
      ],
    },
    {
      id: "developer-tools",
      index: "04",
      fullTitle: "Developer Tools",
      titleLine1: "Developer",
      titleLine2: "Tools",
      icon: "tooling",
      description:
        "Maintaining disciplined engineering workflows across version control, static type checking, linting, browser diagnostics, and reproducible builds.",
      focusTags: [
        "Git & GitHub",
        "Node.js",
        "ESLint & TypeScript",
        "Lenis & Build Tooling",
      ],
    },
  ],
};
