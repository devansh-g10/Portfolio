export type RecognitionFilterCategory =
  | "All"
  | "AI / ML"
  | "Development"
  | "Internships"
  | "Hackathons";

export type CertificationCategory = Exclude<RecognitionFilterCategory, "All">;

export interface HackathonGalleryItem {
  id: string;
  eventName: string;
  organizer: string;
  date: string;
  projectName: string | null;
  role: string;
  statusLabel: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  featured: boolean;
  published: boolean;
  repoUrl: string | null;
  certificateImageSrc: string | null;
  certificateNote: string | null;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: CertificationCategory;
  thumbnailSrc: string;
  previewSrc: string;
  width: number;
  height: number;
  pdfSrc: string | null;
  verifyUrl: string | null;
  credentialNote: string | null;
  published: boolean;
}

export interface ViewerDocument {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  statusBadge: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  pdfSrc: string | null;
  verifyUrl: string | null;
}

export const RECOGNITION_SECTION_CONFIG = {
  eyebrow: "05 / RECOGNITION",
  headingLines: ["Beyond", "the code."] as const,
  supportingText: "Learning, building, competing and growing.",
  categories: [
    "All",
    "AI / ML",
    "Development",
    "Internships",
    "Hackathons",
  ] as readonly RecognitionFilterCategory[],
} as const;

export const HACKATHON_GALLERY_ITEMS: readonly HackathonGalleryItem[] = [
  {
    id: "hackindia-stage-2026",
    eventName: "13th Protocol: An AI Hackathon 2026",
    organizer: "HackIndia · KCCITM, Greater Noida",
    date: "November 28–29, 2026",
    projectName: null,
    role: "Team Member · GLAdiators Coders",
    statusLabel: "Official Participant · Certificate Presentation",
    imageSrc: "/assets/hackathons/hackindia-2026-stage-certificates.jpg",
    imageAlt:
      "Team GLAdiators Coders receiving participation certificates on stage at 13th Protocol AI Hackathon 2026",
    width: 1024,
    height: 682,
    featured: true,
    published: true,
    repoUrl: null,
    certificateImageSrc: "/assets/certificates/hackindia-2026-participation.png",
    certificateNote: "Certificate ID: HI-2026-E0054-U051544-1AT9",
  },
  {
    id: "hackindia-banner-2026",
    eventName: "13th Protocol: 24-Hour AI Hackathon",
    organizer: "HackIndia & KCC Institute of Technology and Management",
    date: "November 28–29, 2026",
    projectName: null,
    role: "Team Member · GLAdiators Coders",
    statusLabel: "24-Hour Hackathon Participant",
    imageSrc: "/assets/hackathons/hackindia-2026-13th-protocol-banner.jpg",
    imageAlt:
      "Team portrait in front of 13th Protocol An AI Hackathon 2026 welcome banner at KCCITM Greater Noida",
    width: 771,
    height: 1024,
    featured: false,
    published: true,
    repoUrl: null,
    certificateImageSrc: "/assets/certificates/hackindia-2026-participation.png",
    certificateNote: null,
  },
  {
    id: "transport-stack-pass-2026",
    eventName: "Transport Stack Hackathon (2026 Edition)",
    organizer: "Delhi Transport Stack",
    date: "2026",
    projectName: null,
    role: "Builder · GLADIATORS CODERS",
    statusLabel: "Builder Pass · Participant",
    imageSrc: "/assets/certificates/transport-stack-hackathon-2026-pass.jpg",
    imageAlt:
      "Transport Stack Hackathon 2026 Edition Builder Pass for Devansh Maheshwari and team GLADIATORS CODERS",
    width: 819,
    height: 1024,
    featured: false,
    published: true,
    repoUrl: null,
    certificateImageSrc: "/assets/certificates/transport-stack-hackathon-2026-pass.jpg",
    certificateNote: null,
  },
  {
    id: "hcltech-amplified-challenge-2026",
    eventName: "HCLTech AMPlified — The AI Challenge",
    organizer: "HCLTech",
    date: "2026",
    projectName: null,
    role: "Competitive Participant",
    statusLabel: "Rank #328 · 5 Matches · Challenger Tier (897 Season XP)",
    imageSrc: "/assets/certificates/hcltech-amplified-2026.jpg",
    imageAlt:
      "HCLTech AMPlified The AI Challenge Challenger badge showing Rank 328 and 897 Season XP",
    width: 1024,
    height: 1024,
    featured: false,
    published: true,
    repoUrl: null,
    certificateImageSrc: "/assets/certificates/hcltech-amplified-2026.jpg",
    certificateNote: null,
  },
  {
    id: "ibm-z-datathon-2026",
    eventName: "IBM Z Datathon 2026",
    organizer: "IBM Z · Shooting Stars Foundation",
    date: "2026",
    projectName: null,
    role: "Datathon Participant",
    statusLabel: "Official Participant · Most Active Participant",
    imageSrc: "/assets/certificates/ibm-z-datathon-2026-badge.jpg",
    imageAlt:
      "IBM Z Datathon 2026 Official Participant and Most Active Participant badge",
    width: 1024,
    height: 1024,
    featured: false,
    published: true,
    repoUrl: null,
    certificateImageSrc: "/assets/certificates/ibm-z-datathon-2026-badge.jpg",
    certificateNote: null,
  },
];

export const CERTIFICATION_ITEMS: readonly CertificationEntry[] = [
  {
    id: "coursera-ml-specialization",
    title: "Machine Learning Specialization (3 Courses)",
    issuer: "DeepLearning.AI & Stanford Online (Coursera)",
    issueDate: "April 14, 2026",
    category: "AI / ML",
    thumbnailSrc:
      "/assets/certificates/thumbs/coursera-machine-learning-specialization.png",
    previewSrc:
      "/assets/certificates/thumbs/coursera-machine-learning-specialization.png",
    width: 1743,
    height: 1347,
    pdfSrc: "/assets/certificates/coursera-machine-learning-specialization.pdf",
    verifyUrl: "https://coursera.org/verify/specialization/4V8F3DM9WCFJ",
    credentialNote: "3-Course Specialization Certificate",
    published: true,
  },
  {
    id: "microsoft-sql-ai-developer",
    title: "Microsoft Certified: SQL AI Developer Associate",
    issuer: "Microsoft",
    issueDate: "September 15, 2026",
    category: "AI / ML",
    thumbnailSrc:
      "/assets/certificates/microsoft-sql-ai-developer-associate.jpg",
    previewSrc:
      "/assets/certificates/microsoft-sql-ai-developer-associate.jpg",
    width: 1024,
    height: 512,
    pdfSrc: null,
    verifyUrl: null,
    credentialNote: "Credential ID: ED21945E7DF19F83 · Valid through Sep 16, 2027",
    published: true,
  },
  {
    id: "coursera-supervised-ml",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Stanford Online (Coursera)",
    issueDate: "December 29, 2025",
    category: "AI / ML",
    thumbnailSrc:
      "/assets/certificates/thumbs/coursera-supervised-ml-regression-classification.png",
    previewSrc:
      "/assets/certificates/thumbs/coursera-supervised-ml-regression-classification.png",
    width: 1743,
    height: 1347,
    pdfSrc:
      "/assets/certificates/coursera-supervised-ml-regression-classification.pdf",
    verifyUrl: "https://coursera.org/verify/8S8A8CIQUB0F",
    credentialNote: "Verified Course Certificate",
    published: true,
  },
  {
    id: "coursera-advanced-learning-algorithms",
    title: "Advanced Learning Algorithms",
    issuer: "DeepLearning.AI & Stanford Online (Coursera)",
    issueDate: "January 19, 2026",
    category: "AI / ML",
    thumbnailSrc:
      "/assets/certificates/thumbs/coursera-advanced-learning-algorithms.png",
    previewSrc:
      "/assets/certificates/thumbs/coursera-advanced-learning-algorithms.png",
    width: 1743,
    height: 1347,
    pdfSrc: "/assets/certificates/coursera-advanced-learning-algorithms.pdf",
    verifyUrl: "https://coursera.org/verify/80JY2ITMZAJ0",
    credentialNote: "Verified Course Certificate",
    published: true,
  },
  {
    id: "coursera-unsupervised-rl",
    title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
    issuer: "DeepLearning.AI & Stanford Online (Coursera)",
    issueDate: "April 14, 2026",
    category: "AI / ML",
    thumbnailSrc:
      "/assets/certificates/thumbs/coursera-unsupervised-learning-recommenders-rl.png",
    previewSrc:
      "/assets/certificates/thumbs/coursera-unsupervised-learning-recommenders-rl.png",
    width: 1743,
    height: 1347,
    pdfSrc:
      "/assets/certificates/coursera-unsupervised-learning-recommenders-rl.pdf",
    verifyUrl: "https://coursera.org/verify/EEORCG7I3EO3",
    credentialNote: "Verified Course Certificate",
    published: true,
  },
  {
    id: "gssoc-2026-point-scorer",
    title: "GSSoC 2026 — Point Scorer",
    issuer: "GS Labs · GirlScript Foundation",
    issueDate: "2026",
    category: "Development",
    thumbnailSrc: "/assets/certificates/gssoc-2026-point-scorer.png",
    previewSrc: "/assets/certificates/gssoc-2026-point-scorer.png",
    width: 1024,
    height: 1024,
    pdfSrc: null,
    verifyUrl: null,
    credentialNote: "Open Source Contributor Milestone Badge",
    published: true,
  },
  {
    id: "gssoc-2026-week1-streak",
    title: "GSSoC 2026 — Week 1 Streak",
    issuer: "GS Labs · GirlScript Foundation",
    issueDate: "2026",
    category: "Development",
    thumbnailSrc: "/assets/certificates/gssoc-2026-week1-streak.png",
    previewSrc: "/assets/certificates/gssoc-2026-week1-streak.png",
    width: 1024,
    height: 1024,
    pdfSrc: null,
    verifyUrl: null,
    credentialNote: "Open Source Contributor Streak Badge",
    published: true,
  },
  {
    id: "hackindia-participation-cert",
    title: "13th Protocol: An AI Hackathon 2026 — Certificate of Participation",
    issuer: "HackIndia · KCCITM, Greater Noida",
    issueDate: "November 28, 2026",
    category: "Hackathons",
    thumbnailSrc: "/assets/certificates/hackindia-2026-participation.png",
    previewSrc: "/assets/certificates/hackindia-2026-participation.png",
    width: 1024,
    height: 581,
    pdfSrc: null,
    verifyUrl: null,
    credentialNote: "Certificate ID: HI-2026-E0054-U051544-1AT9 · Team GLAdiators Coders",
    published: true,
  },
  {
    id: "hcltech-amplified-cert",
    title: "HCLTech AMPlified — The AI Challenge (Rank #328)",
    issuer: "HCLTech",
    issueDate: "2026",
    category: "Hackathons",
    thumbnailSrc: "/assets/certificates/hcltech-amplified-2026.jpg",
    previewSrc: "/assets/certificates/hcltech-amplified-2026.jpg",
    width: 1024,
    height: 1024,
    pdfSrc: null,
    verifyUrl: null,
    credentialNote: "5 Matches · Challenger Tier · 897 Season XP",
    published: true,
  },
  {
    id: "ibm-z-datathon-cert",
    title: "IBM Z Datathon 2026 — Most Active Participant",
    issuer: "IBM Z · Shooting Stars Foundation",
    issueDate: "2026",
    category: "Hackathons",
    thumbnailSrc: "/assets/certificates/ibm-z-datathon-2026-badge.jpg",
    previewSrc: "/assets/certificates/ibm-z-datathon-2026-badge.jpg",
    width: 1024,
    height: 1024,
    pdfSrc: null,
    verifyUrl: null,
    credentialNote: "Official Participant Recognition Badge",
    published: true,
  },
  {
    id: "transport-stack-builder-pass",
    title: "Transport Stack Hackathon 2026 — Builder Pass",
    issuer: "Delhi Transport Stack",
    issueDate: "2026",
    category: "Hackathons",
    thumbnailSrc: "/assets/certificates/transport-stack-hackathon-2026-pass.jpg",
    previewSrc: "/assets/certificates/transport-stack-hackathon-2026-pass.jpg",
    width: 819,
    height: 1024,
    pdfSrc: null,
    verifyUrl: null,
    credentialNote: "Team GLADIATORS CODERS · 2026 Edition",
    published: true,
  },
];

export function getPublishedHackathons(): readonly HackathonGalleryItem[] {
  const isProd = process.env.NODE_ENV === "production";
  return isProd
    ? HACKATHON_GALLERY_ITEMS.filter((item) => item.published)
    : HACKATHON_GALLERY_ITEMS;
}

export function getPublishedCertifications(): readonly CertificationEntry[] {
  const isProd = process.env.NODE_ENV === "production";
  return isProd
    ? CERTIFICATION_ITEMS.filter((item) => item.published)
    : CERTIFICATION_ITEMS;
}

export function getAvailableCertificationCategories(): readonly RecognitionFilterCategory[] {
  const items = getPublishedCertifications();
  return RECOGNITION_SECTION_CONFIG.categories.filter((category) => {
    if (category === "All") return items.length > 0;
    return items.some((entry) => entry.category === category);
  });
}
