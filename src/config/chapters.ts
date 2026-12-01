export type PortfolioChapterId =
  | "zenith"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "achievements";

export interface ChapterCameraWaypoint {
  position: readonly [number, number, number];
  target: readonly [number, number, number];
  fov: number;
  roll: number;
}

export interface ChapterEnvironmentProfile {
  fogMultiplier: number;
  keyLightMultiplier: number;
  rimLightMultiplier: number;
  glowOpacityMultiplier: number;
  glowScale: number;
  dustTiltY: number;
}

export interface PortfolioChapterConfig {
  id: PortfolioChapterId;
  index: string;
  label: string;
  eyebrow: string;
  placeholderTitle: string;
  placeholderSummary: string;
  layoutAlign: "left" | "right" | "center";
  /** Approximate normalized anchor used for camera waypoint spacing. */
  waypointProgress: number;
  camera: ChapterCameraWaypoint;
  environment: ChapterEnvironmentProfile;
}

export interface SampledEnvironmentState {
  fogMultiplier: number;
  keyLightMultiplier: number;
  rimLightMultiplier: number;
  glowOpacityMultiplier: number;
  glowScale: number;
  dustTiltY: number;
  fov: number;
  roll: number;
}

export const PORTFOLIO_CHAPTERS: readonly PortfolioChapterConfig[] = [
  {
    id: "zenith",
    index: "01",
    label: "Zenith",
    eyebrow: "Software Engineer & ML Developer",
    placeholderTitle: "Devansh Maheshwari",
    placeholderSummary:
      "Building resilient distributed software, applied machine learning systems, and real-time interactive web architectures.",
    layoutAlign: "left",
    waypointProgress: 0,
    camera: {
      position: [0, 0.28, 10.6],
      target: [0, 0.04, -2.2],
      fov: 46,
      roll: 0,
    },
    environment: {
      fogMultiplier: 1.0,
      keyLightMultiplier: 1.0,
      rimLightMultiplier: 1.0,
      glowOpacityMultiplier: 1.0,
      glowScale: 1.0,
      dustTiltY: 0,
    },
  },
  {
    id: "about",
    index: "02",
    label: "About",
    eyebrow: "Chapter 02 · Architecture & Philosophy",
    placeholderTitle: "Engineering at the intersection of systems and cognition.",
    placeholderSummary:
      "Reserved scroll stage for personal narrative, core engineering principles, and future 3D focal framing.",
    layoutAlign: "left",
    waypointProgress: 0.2,
    camera: {
      position: [1.45, 0.16, 8.2],
      target: [-0.25, 0.08, -3.2],
      fov: 45,
      roll: -0.025,
    },
    environment: {
      fogMultiplier: 0.94,
      keyLightMultiplier: 1.08,
      rimLightMultiplier: 1.15,
      glowOpacityMultiplier: 1.06,
      glowScale: 1.05,
      dustTiltY: 0.14,
    },
  },
  {
    id: "skills",
    index: "03",
    label: "Skills",
    eyebrow: "Chapter 03 · Technical Stack",
    placeholderTitle: "Systems, machine intelligence, and real-time graphics.",
    placeholderSummary:
      "Reserved scroll stage for layered technical capabilities and interactive domain instrumentation.",
    layoutAlign: "right",
    waypointProgress: 0.4,
    camera: {
      position: [-1.55, 0.42, 6.1],
      target: [0.22, -0.04, -4.4],
      fov: 47,
      roll: 0.028,
    },
    environment: {
      fogMultiplier: 0.88,
      keyLightMultiplier: 1.16,
      rimLightMultiplier: 1.25,
      glowOpacityMultiplier: 1.12,
      glowScale: 1.12,
      dustTiltY: 0.32,
    },
  },
  {
    id: "projects",
    index: "04",
    label: "Projects",
    eyebrow: "Chapter 04 · Selected Systems",
    placeholderTitle: "Production platforms, ML pipelines, and spatial interfaces.",
    placeholderSummary:
      "Reserved scroll stage for deep-dive project showcases, architectural case studies, and interactive previews.",
    layoutAlign: "left",
    waypointProgress: 0.6,
    camera: {
      position: [0.85, -0.18, 4.1],
      target: [0.05, 0.06, -5.6],
      fov: 44,
      roll: -0.018,
    },
    environment: {
      fogMultiplier: 0.84,
      keyLightMultiplier: 1.22,
      rimLightMultiplier: 1.32,
      glowOpacityMultiplier: 1.18,
      glowScale: 1.18,
      dustTiltY: 0.54,
    },
  },
  {
    id: "experience",
    index: "05",
    label: "Experience",
    eyebrow: "Chapter 05 · Engineering Trajectory",
    placeholderTitle: "Applied research, production delivery, and technical ownership.",
    placeholderSummary:
      "Reserved scroll stage for chronological roles, engineering impact, and system scale milestones.",
    layoutAlign: "right",
    waypointProgress: 0.8,
    camera: {
      position: [-0.95, 0.24, 2.35],
      target: [-0.12, 0.02, -6.9],
      fov: 46,
      roll: 0.022,
    },
    environment: {
      fogMultiplier: 0.9,
      keyLightMultiplier: 1.1,
      rimLightMultiplier: 1.2,
      glowOpacityMultiplier: 1.08,
      glowScale: 1.1,
      dustTiltY: 0.78,
    },
  },
  {
    id: "achievements",
    index: "06",
    label: "Achievements",
    eyebrow: "Chapter 06 · Recognition & Horizon",
    placeholderTitle: "Certifications, research milestones, and next horizons.",
    placeholderSummary:
      "Reserved scroll stage for verified honors, credentials, and direct collaboration channels.",
    layoutAlign: "center",
    waypointProgress: 1.0,
    camera: {
      position: [0.12, 0.12, 0.95],
      target: [0, 0.04, -8.5],
      fov: 48,
      roll: 0,
    },
    environment: {
      fogMultiplier: 0.98,
      keyLightMultiplier: 1.02,
      rimLightMultiplier: 1.12,
      glowOpacityMultiplier: 1.0,
      glowScale: 1.04,
      dustTiltY: 1.05,
    },
  },
] as const;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep01(t: number): number {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

/**
 * Evaluates smooth environmental & lens parameters at normalized progress [0, 1]
 * without allocating any objects per frame.
 */
export function sampleChapterStateInto(
  progress: number,
  out: SampledEnvironmentState
): void {
  const clamped = Math.min(1, Math.max(0, progress));
  const count = PORTFOLIO_CHAPTERS.length;

  let prev = PORTFOLIO_CHAPTERS[0];
  let next = PORTFOLIO_CHAPTERS[count - 1];

  for (let i = 0; i < count - 1; i += 1) {
    const a = PORTFOLIO_CHAPTERS[i];
    const b = PORTFOLIO_CHAPTERS[i + 1];
    if (clamped >= a.waypointProgress && clamped <= b.waypointProgress) {
      prev = a;
      next = b;
      break;
    }
  }

  const span = Math.max(0.0001, next.waypointProgress - prev.waypointProgress);
  const localT = prev === next ? 0 : smoothstep01((clamped - prev.waypointProgress) / span);

  out.fogMultiplier = lerp(
    prev.environment.fogMultiplier,
    next.environment.fogMultiplier,
    localT
  );
  out.keyLightMultiplier = lerp(
    prev.environment.keyLightMultiplier,
    next.environment.keyLightMultiplier,
    localT
  );
  out.rimLightMultiplier = lerp(
    prev.environment.rimLightMultiplier,
    next.environment.rimLightMultiplier,
    localT
  );
  out.glowOpacityMultiplier = lerp(
    prev.environment.glowOpacityMultiplier,
    next.environment.glowOpacityMultiplier,
    localT
  );
  out.glowScale = lerp(prev.environment.glowScale, next.environment.glowScale, localT);
  out.dustTiltY = lerp(prev.environment.dustTiltY, next.environment.dustTiltY, localT);
  out.fov = lerp(prev.camera.fov, next.camera.fov, localT);
  out.roll = lerp(prev.camera.roll, next.camera.roll, localT);
}
