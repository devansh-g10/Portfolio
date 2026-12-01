import { PORTFOLIO_CHAPTERS } from "./chapters";

export type ThemeMode = "dark" | "light";

export interface SceneThemePalette {
  background: string;
  fogColor: string;
  fogDensity: number;
  starPrimary: string;
  starSecondary: string;
  starWarm: string;
  starAlpha: number;
  dustColor: string;
  dustEmissive: string;
  glowCore: string;
  glowEdge: string;
  glowRim: string;
  glowOpacity: number;
  ambientIntensity: number;
  keyLightColor: string;
  keyLightIntensity: number;
  rimLightColor: string;
  rimLightIntensity: number;
}

export const SCENE_THEMES: Record<ThemeMode, SceneThemePalette> = {
  dark: {
    background: "#08080a",
    fogColor: "#0a0b0f",
    fogDensity: 0.031,
    starPrimary: "#f2efe9",
    starSecondary: "#94add4",
    starWarm: "#d6c8b6",
    starAlpha: 0.92,
    dustColor: "#98a1b0",
    dustEmissive: "#1b2434",
    glowCore: "#1c263a",
    glowEdge: "#090a0d",
    glowRim: "#6c87ad",
    glowOpacity: 0.72,
    ambientIntensity: 0.35,
    keyLightColor: "#e2ebff",
    keyLightIntensity: 1.45,
    rimLightColor: "#6d8cb8",
    rimLightIntensity: 0.85,
  },
  light: {
    background: "#eceae3",
    fogColor: "#e6e3db",
    fogDensity: 0.026,
    starPrimary: "#242830",
    starSecondary: "#576273",
    starWarm: "#6c6154",
    starAlpha: 0.62,
    dustColor: "#484f5c",
    dustEmissive: "#262c36",
    glowCore: "#d5dae3",
    glowEdge: "#eceae3",
    glowRim: "#7d8ba1",
    glowOpacity: 0.54,
    ambientIntensity: 0.9,
    keyLightColor: "#fffaf2",
    keyLightIntensity: 1.2,
    rimLightColor: "#8b98ae",
    rimLightIntensity: 0.65,
  },
};

export interface CameraKeyframeConfig {
  positions: readonly (readonly [number, number, number])[];
  targets: readonly (readonly [number, number, number])[];
  fov: number;
  parallaxStrength: {
    x: number;
    y: number;
    roll: number;
  };
  idleDrift: {
    amplitudeX: number;
    amplitudeY: number;
    frequency: number;
  };
}

export const CAMERA_CHOREOGRAPHY: CameraKeyframeConfig = {
  // Derived from PORTFOLIO_CHAPTERS so camera waypoints stay synchronized with section chapters.
  positions: PORTFOLIO_CHAPTERS.map((chapter) => chapter.camera.position),
  targets: PORTFOLIO_CHAPTERS.map((chapter) => chapter.camera.target),
  fov: PORTFOLIO_CHAPTERS[0].camera.fov,
  parallaxStrength: {
    x: 0.55,
    y: 0.32,
    roll: 0.022,
  },
  idleDrift: {
    amplitudeX: 0.14,
    amplitudeY: 0.09,
    frequency: 0.22,
  },
};

export type QualityTier = "high" | "balanced" | "reduced";

export interface QualityProfile {
  tier: QualityTier;
  starCount: number;
  dustCount: number;
  dprRange: [number, number];
}

export const QUALITY_PROFILES: Record<QualityTier, QualityProfile> = {
  high: {
    tier: "high",
    starCount: 3400,
    dustCount: 300,
    dprRange: [1, 1.85],
  },
  balanced: {
    tier: "balanced",
    starCount: 2100,
    dustCount: 180,
    dprRange: [1, 1.5],
  },
  reduced: {
    tier: "reduced",
    starCount: 950,
    dustCount: 90,
    dprRange: [1, 1.15],
  },
};
