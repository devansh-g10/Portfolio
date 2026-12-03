export type PortfolioChapterId =
  | "zenith"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "achievements"
  | "coding";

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
    label: "Home",
    eyebrow: "Software Engineer & ML Developer",
    placeholderTitle: "Devansh Maheshwari",
    placeholderSummary:
      "I build intelligent software, machine learning solutions, and interactive digital experiences.",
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
    eyebrow: "02 / About Me",
    placeholderTitle: "Building software. Engineering intelligence.",
    placeholderSummary:
      "Personal engineering ethos, software foundations, and human-centered machine intelligence.",
    layoutAlign: "left",
    waypointProgress: 0.2,
    camera: {
      position: [1.45, 0.16, 8.2],
      target: [-0.25, 0.08, -3.2],
      fov: 45,
      roll: -0.025,
    },
    environment: {
      fogMultiplier: 0.92,
      keyLightMultiplier: 1.12,
      rimLightMultiplier: 1.2,
      glowOpacityMultiplier: 1.08,
      glowScale: 1.06,
      dustTiltY: 0.16,
    },
  },
  {
    id: "skills",
    index: "03",
    label: "Skills",
    eyebrow: "03 / Technical Expertise",
    placeholderTitle: "My Expertise",
    placeholderSummary:
      "Core capabilities spanning software engineering, AI/ML, full-stack development, and tooling.",
    layoutAlign: "center",
    waypointProgress: 0.4,
    camera: {
      position: [-1.55, 0.42, 6.1],
      target: [0.22, -0.04, -4.4],
      fov: 47,
      roll: 0.028,
    },
    environment: {
      fogMultiplier: 0.86,
      keyLightMultiplier: 1.22,
      rimLightMultiplier: 1.32,
      glowOpacityMultiplier: 1.15,
      glowScale: 1.15,
      dustTiltY: 0.34,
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
    eyebrow: "04 / My Journey",
    placeholderTitle: "Every step. A new milestone.",
    placeholderSummary:
      "Chronological software engineering trajectory and verified computer science education.",
    layoutAlign: "left",
    waypointProgress: 0.8,
    camera: {
      position: [-0.95, 0.24, 2.35],
      target: [-0.12, 0.02, -6.9],
      fov: 46,
      roll: 0.022,
    },
    environment: {
      fogMultiplier: 0.88,
      keyLightMultiplier: 1.14,
      rimLightMultiplier: 1.24,
      glowOpacityMultiplier: 1.1,
      glowScale: 1.12,
      dustTiltY: 0.78,
    },
  },
  {
    id: "achievements",
    index: "06",
    label: "Achievements",
    eyebrow: "05 / Recognition",
    placeholderTitle: "Beyond the code.",
    placeholderSummary:
      "Learning, building, competing and growing.",
    layoutAlign: "center",
    waypointProgress: 0.9,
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
  {
    id: "coding",
    index: "07",
    label: "Coding",
    eyebrow: "06 / CODING JOURNEY",
    placeholderTitle: "Consistency builds mastery.",
    placeholderSummary: "Public contributions and problem solving.",
    layoutAlign: "left",
    waypointProgress: 1,
    camera: { position: [0, 0.1, 0.6], target: [0, 0.04, -8.8], fov: 48, roll: 0 },
    environment: {
      fogMultiplier: 0.98, keyLightMultiplier: 1.02, rimLightMultiplier: 1.12,
      glowOpacityMultiplier: 1, glowScale: 1.04, dustTiltY: 1.1,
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
