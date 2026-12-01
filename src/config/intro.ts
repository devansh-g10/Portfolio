export const INTRO_SESSION_STORAGE_KEY = "dm_portfolio_intro_seen";

export const INTRO_CAMERA_START = {
  position: [0, 0.52, 23.5] as const,
  target: [0, 0, -2.2] as const,
  fov: 58,
} as const;

export const INTRO_STAGE_LABELS = {
  init: "INITIALIZING SPATIAL RUNTIME",
  fonts: "LOADING TYPOGRAPHY & SHADERS",
  webgl: "COMPILING WEBGL PIPELINE",
  ready: "CALIBRATING CAMERA TRAJECTORY",
  forming: "ASSEMBLING IDENTITY MONOGRAM",
  hyperspace: "ENGAGING HYPERSPACE TRANSITION",
} as const;
