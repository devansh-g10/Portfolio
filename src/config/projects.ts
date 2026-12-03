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
  eyebrow: "03 / SELECTED WORK",
  headingLines: ["Turning ideas", "into reality."] as const,
  introduction:
    "Engineering systems across interactive 3D web architecture, software platforms, and applied machine intelligence. Verified work is published with full technical notes; active initiatives remain marked in development until documentation and benchmarks are finalized.",
  filters: ["All", "Web & 3D", "AI & ML", "Systems"] as readonly ProjectFilterOption[],
} as const;

export const PROJECT_CATALOG: readonly ProjectEntryConfig[] = [
  {
    number: "01",
    slug: "the-ai-odyssey",
    title: "The AI Odyssey",
    category: "Web & 3D",
    status: "published",
    caseStudyPublished: true,
    featured: true,
    timelineLabel: "Active Multi-Phase Build",
    shortDescription:
      "Persistent React Three Fiber WebGL portfolio architecture pairing single-draw-call spatial shaders, GPU monogram formation, and scrubbed GSAP + Lenis scroll choreography.",
    problemStatement:
      "Conventional creative portfolios frequently isolate animations inside disconnected components, trigger expensive WebGL context re-creations across navigation, or simulate depth with heavy DOM elements and synthetic loading timers.",
    proposedSolution:
      "Architected a root-mounted persistent 3D canvas paired with a unified Lenis smooth scroll engine, GSAP ScrollTrigger choreography, and external mutable animation stores that update Three.js uniforms and spline cameras without triggering React re-renders.",
    contributions: [
      "Engineered the root-mounted WebGL pipeline combining custom GLSL starfields, instanced metallic dust fields, and 4-octave FBM volumetric glow.",
      "Built the deterministic initialization pipeline tracking real DOM, font loading, asset manager, and shader compilation telemetry driving a GPU particle monogram and hyperspace dive.",
      "Designed a single authoritative CatmullRomCurve3 camera rig modulated by 6 configured chapter waypoints alongside dark and light theme scene palettes.",
      "Implemented reusable scrubbed typography, editorial section modules, accessibility fallbacks for reduced motion and missing WebGL contexts, and clean case study routing.",
    ],
    technologies: [
      {
        group: "Application & UI",
        items: ["Next.js 16.4.6", "React 19.3.0", "TypeScript 5", "Tailwind CSS 4.3.3", "next-themes 0.4.6"],
      },
      {
        group: "3D Graphics & Motion",
        items: ["Three.js r187", "React Three Fiber 9.8.2", "@react-three/drei 10.7.9", "GSAP 3.15.1", "Lenis 1.3.30"],
      },
      {
        group: "Shaders & Tooling",
        items: ["Custom GLSL Vertex/Fragment Shaders", "ESLint 9", "TypeScript CLI"],
      },
    ],
    architectureLayers: [
      {
        layer: "Persistent WebGL Host",
        module: "src/components/webgl/PersistentCanvas.tsx",
        responsibility: "Maintains a single full-viewport R3F Canvas across routes with DPR bounds, error boundary, and SVG fallback.",
      },
      {
        layer: "Scene & Camera Rig",
        module: "src/components/webgl/SpaceScene.tsx & CameraRig.tsx",
        responsibility: "Synchronizes chapter waypoints, exponential fog, key/rim light intensities, and cursor parallax.",
      },
      {
        layer: "Entry Orchestration",
        module: "src/components/intro/IntroOrchestrator.tsx & assetLoader.ts",
        responsibility: "Streams genuine asset-readiness metrics to a centralized GSAP timeline with Skip Intro and session guards.",
      },
      {
        layer: "Scroll State Synchronization",
        module: "src/providers/SmoothScrollProvider.tsx & scrollStore.ts",
        responsibility: "Coordinates one Lenis + ScrollTrigger ticker loop and zero-allocation interpolated environment sampling.",
      },
    ],
    implementationDetails: [
      "ProceduralStars, InstancedDustField, MonogramParticles, and HyperspaceStreaks each render within a single draw call and dispose transient GPU buffers on intro completion.",
      "Under prefers-reduced-motion: reduce, the canvas transitions to on-demand frameloop invalidation while intro locks and parallax offsets clear automatically.",
      "Light and dark theme transitions smoothly interpolate background, fog, star blending modes, and ambient/directional intensities.",
    ],
    mlDetails: null,
    verifiedResults: [
      "Clean ESLint (eslint), strict TypeScript (tsc --noEmit), and Turbopack production compilation (next build) verified across Phases 1–6.",
      "Confirmed zero horizontal overflow across 1440×900 desktop and 375×812 mobile viewports plus zero runtime console exceptions in headless Chrome CDP audits.",
      "Verified bidirectional ScrollTrigger reversibility, light/dark palette switching, keyboard drawer dismissal, and reduced-motion settlement.",
    ],
    limitations: [
      "No automated unit or end-to-end test framework (Vitest or Playwright) is installed in package.json.",
      "Personal portrait image and downloadable resume PDF remain unconfigured until final assets are supplied.",
      "Automated browser checks ran on software SwiftShader WebGL; physical mobile GPU thermal behavior remains pending device testing.",
    ],
    screenshots: [],
    demoVideoUrl: null,
    githubUrl: "https://github.com/devansh-g10/Portfolio",
    liveUrl: null,
  },
  {
    number: "02",
    slug: "crowdsense",
    title: "CrowdSense",
    category: "AI & ML",
    status: "in-development",
    caseStudyPublished: false,
    featured: false,
    timelineLabel: "In Development",
    shortDescription:
      "Provisional project entry tracked for applied intelligence workflows. Verified technical scope, benchmarks, and repository references are pending publication.",
    problemStatement:
      "Provisional candidate entry — verified problem framing will be published alongside completed technical documentation.",
    proposedSolution:
      "Architecture notes and implementation details are currently withheld until repository verification is complete.",
    contributions: [
      "Listed as an active provisional candidate inside the portfolio work index; technical writeup pending verification.",
    ],
    technologies: [
      {
        group: "Verification Status",
        items: ["Pending verified stack audit"],
      },
    ],
    architectureLayers: [],
    implementationDetails: [
      "Full system architecture and implementation writeup are intentionally excluded until backed by verified source artifacts.",
    ],
    mlDetails: null,
    verifiedResults: [],
    limitations: [
      "Repository URL, screenshots, dataset references, and quantitative results are not yet supplied.",
    ],
    screenshots: [],
    demoVideoUrl: null,
    githubUrl: null,
    liveUrl: null,
  },
  {
    number: "03",
    slug: "border-ai",
    title: "Border-AI",
    category: "AI & ML",
    status: "in-development",
    caseStudyPublished: false,
    featured: false,
    timelineLabel: "In Development",
    shortDescription:
      "Provisional AI system candidate currently in development. Source repository, model evaluations, and visual media remain unpublished.",
    problemStatement:
      "Provisional candidate entry — verified problem statement pending author documentation.",
    proposedSolution:
      "Withheld until verified code, evaluation artifacts, and deployment notes are connected.",
    contributions: [
      "Indexed as an in-development candidate; zero unverified claims or synthetic accuracy figures disclosed.",
    ],
    technologies: [
      {
        group: "Verification Status",
        items: ["Pending verified stack audit"],
      },
    ],
    architectureLayers: [],
    implementationDetails: [
      "Case study page hidden from production routing until verifiable engineering evidence is available.",
    ],
    mlDetails: null,
    verifiedResults: [],
    limitations: [
      "Model details, repository URL, screenshots, and verified metrics have not been supplied yet.",
    ],
    screenshots: [],
    demoVideoUrl: null,
    githubUrl: null,
    liveUrl: null,
  },
  {
    number: "04",
    slug: "seva-setu",
    title: "Seva Setu",
    category: "Systems",
    status: "in-development",
    caseStudyPublished: false,
    featured: false,
    timelineLabel: "In Development",
    shortDescription:
      "Provisional platform initiative tracked in active development. Case study route and repository metadata will unlock upon verification.",
    problemStatement:
      "Provisional candidate entry — problem statement and system requirements pending verification.",
    proposedSolution:
      "Unpublished pending verified system architecture and deployment artifacts.",
    contributions: [
      "Tracked cleanly as an in-development catalog entry awaiting final code and documentation publication.",
    ],
    technologies: [
      {
        group: "Verification Status",
        items: ["Pending verified stack audit"],
      },
    ],
    architectureLayers: [],
    implementationDetails: [
      "Technical documentation excluded from public case studies until source verification completes.",
    ],
    mlDetails: null,
    verifiedResults: [],
    limitations: [
      "No verified repository URL, live deployment link, or media screenshots are attached yet.",
    ],
    screenshots: [],
    demoVideoUrl: null,
    githubUrl: null,
    liveUrl: null,
  },
  {
    number: "05",
    slug: "smart-attendance-system",
    title: "Smart Attendance System",
    category: "AI & ML",
    status: "in-development",
    caseStudyPublished: false,
    featured: false,
    timelineLabel: "In Development",
    shortDescription:
      "Provisional computer-vision & automation initiative currently in development. Case study and metrics remain unpublished pending verification.",
    problemStatement:
      "Provisional candidate entry — verified specification pending author confirmation.",
    proposedSolution:
      "Withheld until verified pipeline code, datasets, and empirical benchmarks are provided.",
    contributions: [
      "Cataloged cleanly in development without speculative accuracy percentages or fabricated diagrams.",
    ],
    technologies: [
      {
        group: "Verification Status",
        items: ["Pending verified stack audit"],
      },
    ],
    architectureLayers: [],
    implementationDetails: [
      "Excluded from production case study routes while documentation and assets remain pending.",
    ],
    mlDetails: null,
    verifiedResults: [],
    limitations: [
      "Models, datasets, source repository, and verified outputs have not yet been supplied.",
    ],
    screenshots: [],
    demoVideoUrl: null,
    githubUrl: null,
    liveUrl: null,
  },
  {
    number: "06",
    slug: "lunch-pulse",
    title: "Lunch Pulse",
    category: "Systems",
    status: "in-development",
    caseStudyPublished: false,
    featured: false,
    timelineLabel: "In Development",
    shortDescription:
      "Provisional software application tracked in active development. Architecture writeup and live links remain unpublished pending completion.",
    problemStatement:
      "Provisional candidate entry — verified system overview pending completion.",
    proposedSolution:
      "Pending publication of verified application code and walkthrough media.",
    contributions: [
      "Represented honestly as an in-development initiative until source artifacts are finalized.",
    ],
    technologies: [
      {
        group: "Verification Status",
        items: ["Pending verified stack audit"],
      },
    ],
    architectureLayers: [],
    implementationDetails: [
      "Hidden from production case study routes while verified repository links remain pending.",
    ],
    mlDetails: null,
    verifiedResults: [],
    limitations: [
      "Repository link, screenshots, and deployment status are currently unavailable.",
    ],
    screenshots: [],
    demoVideoUrl: null,
    githubUrl: null,
    liveUrl: null,
  },
  {
    number: "07",
    slug: "jarvis-ai-assistant",
    title: "Jarvis AI Assistant",
    category: "AI & ML",
    status: "in-development",
    caseStudyPublished: false,
    featured: false,
    timelineLabel: "In Development",
    shortDescription:
      "Provisional conversational AI assistant initiative currently in development. Architecture notes, repository link, and verified evaluations are pending.",
    problemStatement:
      "Provisional candidate entry — verified assistant workflow scope pending documentation.",
    proposedSolution:
      "Pending author-supplied code artifacts and empirical capability verification.",
    contributions: [
      "Tracked cleanly as an in-development entry without invented runtime claims or unverified APIs.",
    ],
    technologies: [
      {
        group: "Verification Status",
        items: ["Pending verified stack audit"],
      },
    ],
    architectureLayers: [],
    implementationDetails: [
      "Case study page disabled in production until verified documentation and assets are supplied.",
    ],
    mlDetails: null,
    verifiedResults: [],
    limitations: [
      "Assistant models, datasets, GitHub repository, and demo media have not been supplied yet.",
    ],
    screenshots: [],
    demoVideoUrl: null,
    githubUrl: null,
    liveUrl: null,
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
