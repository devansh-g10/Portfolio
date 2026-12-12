export type ProjectCategory = "Web & 3D" | "AI & ML" | "Systems";

export type ProjectStatus = "published" | "in-development";

export type ProjectFilterOption = "All" | ProjectCategory;

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectMLDetails {
  models: readonly string[];
  datasets: readonly string[];
  notes: string;
}

export interface ProjectArchitectureLayer {
  layer: string;
  module: string;
  responsibility: string;
}

export interface ProjectTechGroup {
  group: string;
  items: readonly string[];
}

export interface ProjectEntryConfig {
  number: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Only published case studies are exposed as navigable routes on the production site. */
  caseStudyPublished: boolean;
  featured: boolean;
  timelineLabel: string;
  /** Concise one-line card summary (detailed narrative remains in Case Study). */
  cardDescription: string;
  /** Compact stack tokens shown on cards without version numbers. */
  cardTech: readonly string[];
  /** Default landing screenshot shown on cards (16:9 recommended). */
  landingImage: ProjectScreenshot | null;
  /** Secondary dashboard/app view revealed smoothly on hover or mobile tap. */
  dashboardImage: ProjectScreenshot | null;
  shortDescription: string;
  problemStatement: string;
  proposedSolution: string;
  contributions: readonly string[];
  technologies: readonly ProjectTechGroup[];
  architectureLayers: readonly ProjectArchitectureLayer[];
  implementationDetails: readonly string[];
  mlDetails: ProjectMLDetails | null;
  verifiedResults: readonly string[];
  limitations: readonly string[];
  screenshots: readonly ProjectScreenshot[];
  demoVideoUrl: string | null;
  githubUrl: string | null;
  liveUrl: string | null;
}

export const SELECTED_WORK_SECTION_CONFIG = {
  eyebrow: "04 / PROJECTS",
  heading: "Featured Projects",
} as const;

export const PROJECT_CATALOG: readonly ProjectEntryConfig[] = [
  {
    number: "01",
    slug: "path-ai",
    title: "PathAI",
    category: "AI & ML",
    status: "published",
    caseStudyPublished: true,
    featured: true,
    timelineLabel: "Live Deployment",
    cardDescription: "AI personalized learning path recommender",
    cardTech: ["React", "TypeScript", "Mistral AI", "Redis"],
    landingImage: {
      src: "/assets/projects/pathai-landing.jpg",
      alt: "PathAI landing page displaying Stop guessing what to learn next and roadmap actions",
      caption: "Landing Page — Adaptive Learning Path & Live AI Mentor",
    },
    dashboardImage: null,
    shortDescription:
      "AI-powered personalized learning path recommender and real-time tutoring system built with React, Node.js, Mistral AI, LangChain, Redis, BullMQ, and PostgreSQL.",
    problemStatement:
      "Learners often face fragmented resources and static roadmaps that fail to adapt to their current proficiency, pace, or interactive follow-up questions in real time.",
    proposedSolution:
      "Built an adaptive full-stack learning platform pairing Mistral AI and LangChain orchestration with SSE streaming, Redis caching, and asynchronous BullMQ persistence workers backed by PostgreSQL (Prisma).",
    contributions: [
      "Engineered a real-time AI tutoring system with Server-Sent Events (SSE) streaming and Redis caching, serving 15+ personalized roadmaps with sub-200ms response times.",
      "Implemented an asynchronous persistence layer using BullMQ background workers, reducing main-thread database writes by 70% while supporting 50+ concurrent user sessions without latency spikes.",
      "Designed a clean roadmap, course, study plan, and AI mentor interface built with React 19, TypeScript, Vite, and Tailwind CSS.",
    ],
    technologies: [
      {
        group: "Frontend",
        items: ["React 19", "TypeScript", "Vite", "Tailwind CSS"],
      },
      {
        group: "Backend & Queueing",
        items: ["Node.js", "Express.js", "SSE Streaming", "BullMQ", "Redis", "PostgreSQL (Prisma)"],
      },
      {
        group: "Generative AI",
        items: ["Mistral AI", "LangChain"],
      },
    ],
    architectureLayers: [
      {
        layer: "Client Application",
        module: "React 19 + TypeScript + Vite + Tailwind CSS",
        responsibility: "Delivers interactive roadmaps, study plans, and real-time SSE streaming mentor UI.",
      },
      {
        layer: "API & Streaming Layer",
        module: "Node.js + Express.js + LangChain + Mistral AI",
        responsibility: "Orchestrates personalized roadmap generation and streams live tutoring responses.",
      },
      {
        layer: "Cache & Async Persistence",
        module: "Redis + BullMQ + PostgreSQL (Prisma)",
        responsibility: "Accelerates roadmap retrieval under 200ms and offloads database writes to background workers.",
      },
    ],
    implementationDetails: [
      "Streamed AI mentor responses over Server-Sent Events (SSE) to minimize perceived latency.",
      "Cached generated roadmap structures in Redis for low-latency repeated access.",
      "Offloaded persistence jobs to BullMQ queues to keep request threads responsive under concurrent load.",
    ],
    mlDetails: null,
    verifiedResults: [
      "Served 15+ personalized learning roadmaps with sub-200ms response times via Redis caching and SSE streaming.",
      "Reduced main-thread database writes by 70% via asynchronous BullMQ workers.",
      "Supported 50+ concurrent user sessions without latency spikes.",
    ],
    limitations: [
      "Dashboard preview screenshot pending upload alongside additional module walkthroughs.",
    ],
    screenshots: [
      {
        src: "/assets/projects/pathai-landing.jpg",
        alt: "PathAI landing page displaying custom roadmap builder and live AI learning mentor",
        caption: "PathAI Landing Page",
      },
    ],
    demoVideoUrl: null,
    githubUrl:
      "https://github.com/devansh-g10/AI-Powered-Personalized-Learning-Path-Recommender",
    liveUrl: "https://ai-powered-personalized-learning-pa-lilac.vercel.app/",
  },
  {
    number: "02",
    slug: "seva-setu",
    title: "Seva Setu",
    category: "Systems",
    status: "published",
    caseStudyPublished: false,
    featured: true,
    timelineLabel: "Live Deployment",
    cardDescription: "Local home services & pro booking platform",
    cardTech: [],
    landingImage: {
      src: "/assets/projects/sevasetu-landing.jpg",
      alt: "SevaSetu landing page showing trusted local home services search and service categories",
      caption: "SevaSetu Landing Page",
    },
    dashboardImage: null,
    shortDescription:
      "Service discovery platform connecting users with skilled local professionals for home repairs, maintenance, cleaning, and everyday services.",
    problemStatement:
      "Finding verified, nearby professionals across multiple household service categories often requires fragmented referrals and lacks unified location-based discovery.",
    proposedSolution:
      "Built a unified location-aware service marketplace enabling residents to search everyday household services, browse categories such as electrical, plumbing, appliance repair, and cleaning, and connect with professionals.",
    contributions: [
      "Designed and deployed the SevaSetu web experience with instant service search, geolocation prompt, and category browsing.",
    ],
    technologies: [
      {
        group: "Verification Status",
        items: ["Live deployment verified; detailed stack writeup pending"],
      },
    ],
    architectureLayers: [],
    implementationDetails: [
      "Detailed technical case study will unlock once full stack documentation is added.",
    ],
    mlDetails: null,
    verifiedResults: [],
    limitations: [
      "Dashboard screenshot and detailed stack breakdown pending.",
    ],
    screenshots: [
      {
        src: "/assets/projects/sevasetu-landing.jpg",
        alt: "SevaSetu landing page",
        caption: "SevaSetu Landing Page",
      },
    ],
    demoVideoUrl: null,
    githubUrl: "https://github.com/devansh-g10/SevaSetu",
    liveUrl: "https://seva-setu-kisn5rj1s-prateek-tiwari1.vercel.app/",
  },
];

export function getPublishedProjects(): readonly ProjectEntryConfig[] {
  return PROJECT_CATALOG.filter((project) => project.caseStudyPublished);
}

export function getFeaturedProject(): ProjectEntryConfig {
  return (
    PROJECT_CATALOG.find(
      (project) => project.featured && project.caseStudyPublished
    ) ??
    PROJECT_CATALOG.find((project) => project.caseStudyPublished) ??
    PROJECT_CATALOG[0]
  );
}

export function getProjectBySlug(slug: string): ProjectEntryConfig | undefined {
  return PROJECT_CATALOG.find((project) => project.slug === slug);
}

export function isCaseStudyAccessible(
  project: ProjectEntryConfig | undefined
): project is ProjectEntryConfig {
  if (!project) return false;
  if (project.caseStudyPublished) return true;
  return process.env.NODE_ENV !== "production";
}

export function getAdjacentPublishedProjects(slug: string): {
  previous: ProjectEntryConfig | null;
  next: ProjectEntryConfig | null;
} {
  const published = getPublishedProjects();
  const idx = published.findIndex((p) => p.slug === slug);
  if (idx === -1 || published.length <= 1) {
    return { previous: null, next: null };
  }
  return {
    previous: idx > 0 ? published[idx - 1] : null,
    next: idx < published.length - 1 ? published[idx + 1] : null,
  };
}
