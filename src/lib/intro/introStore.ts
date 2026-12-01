import { INTRO_CAMERA_START, INTRO_SESSION_STORAGE_KEY } from "@/config/intro";
import { CAMERA_CHOREOGRAPHY } from "@/config/scene";

export type IntroPhase =
  | "loading"
  | "forming"
  | "hyperspace"
  | "revealing"
  | "complete";

export interface IntroUIState {
  phase: IntroPhase;
  /** Real weighted asset-loading progress in [0, 1]. */
  loadProgress: number;
  /** Current initialization status message. */
  stageLabel: string;
  /** True once WebGL context + initial scene compilation has completed (or fallback active). */
  sceneReady: boolean;
}

export interface IntroMotionState {
  /** Monogram GPU particle convergence in [0, 1]. */
  formation: number;
  /** Monogram GPU particle hyperspace dispersal in [0, 1]. */
  dispersal: number;
  /** Hyperspace starfield streak intensity in [0, 1]. */
  warpIntensity: number;
  /** Accumulated Z-travel distance during hyperspace surge. */
  warpTravel: number;
  /** Camera entry interpolation [0 = intro start, 1 = Phase 1 zenith]. */
  cameraMix: number;
  /** Active camera FOV smoothly tweened from intro FOV -> Phase 1 FOV. */
  cameraFov: number;
  /** Monogram ring & particle opacity multiplier [0, 1]. */
  monogramOpacity: number;
}

type UIListener = (state: Readonly<IntroUIState>) => void;
type SkipListener = () => void;

const uiListeners = new Set<UIListener>();
const skipListeners = new Set<SkipListener>();

function getInitialPhase(): IntroPhase {
  if (typeof document !== "undefined") {
    if (document.documentElement.dataset.intro === "done") {
      return "complete";
    }
  }
  return "loading";
}

const initialPhase = getInitialPhase();
const isInitiallyComplete = initialPhase === "complete";

/** Immutable snapshot object replaced on updates so `useSyncExternalStore` detects changes. */
let currentUISnapshot: IntroUIState = {
  phase: initialPhase,
  loadProgress: isInitiallyComplete ? 1 : 0,
  stageLabel: "INITIALIZING SPATIAL RUNTIME",
  sceneReady: isInitiallyComplete,
};

/**
 * Mutable frame-accurate motion values read inside R3F `useFrame` with zero allocations.
 */
export const introMotionState: IntroMotionState = {
  formation: isInitiallyComplete ? 1 : 0,
  dispersal: isInitiallyComplete ? 1 : 0,
  warpIntensity: 0,
  warpTravel: 0,
  cameraMix: isInitiallyComplete ? 1 : 0,
  cameraFov: isInitiallyComplete
    ? CAMERA_CHOREOGRAPHY.fov
    : INTRO_CAMERA_START.fov,
  monogramOpacity: isInitiallyComplete ? 0 : 1,
};

function notifyUI(): void {
  uiListeners.forEach((listener) => listener(currentUISnapshot));
}

export function subscribeIntroUI(listener: UIListener): () => void {
  uiListeners.add(listener);
  return () => {
    uiListeners.delete(listener);
  };
}

export function getIntroUISnapshot(): Readonly<IntroUIState> {
  return currentUISnapshot;
}

export function getIntroPhaseSnapshot(): IntroPhase {
  return currentUISnapshot.phase;
}

export function setIntroPhase(phase: IntroPhase): void {
  if (currentUISnapshot.phase === phase) return;
  currentUISnapshot = {
    ...currentUISnapshot,
    phase,
  };

  if (typeof document !== "undefined") {
    document.documentElement.dataset.intro =
      phase === "complete" ? "done" : "pending";
  }

  notifyUI();
}

export function setLoadProgress(progress: number, stageLabel?: string): void {
  const clamped = Math.min(1, Math.max(0, progress));
  const nextProgress = Math.max(currentUISnapshot.loadProgress, clamped);
  const nextLabel = stageLabel ?? currentUISnapshot.stageLabel;

  const labelChanged = nextLabel !== currentUISnapshot.stageLabel;
  const progressChanged =
    Math.abs(nextProgress - currentUISnapshot.loadProgress) > 0.002 ||
    (nextProgress === 1 && currentUISnapshot.loadProgress !== 1);

  if (!labelChanged && !progressChanged) return;

  currentUISnapshot = {
    ...currentUISnapshot,
    loadProgress: nextProgress,
    stageLabel: nextLabel,
  };
  notifyUI();
}

export function markSceneReady(): void {
  if (currentUISnapshot.sceneReady) return;
  currentUISnapshot = {
    ...currentUISnapshot,
    sceneReady: true,
  };
  notifyUI();
}

export function resetIntroMotionToComplete(): void {
  introMotionState.formation = 1;
  introMotionState.dispersal = 1;
  introMotionState.warpIntensity = 0;
  introMotionState.cameraMix = 1;
  introMotionState.cameraFov = CAMERA_CHOREOGRAPHY.fov;
  introMotionState.monogramOpacity = 0;
}

export function markIntroSessionSeen(): void {
  try {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(INTRO_SESSION_STORAGE_KEY, "1");
    }
  } catch {
    // Ignore storage access errors in private browsing contexts.
  }
}

export function hasSeenIntroInSession(): boolean {
  try {
    if (typeof window !== "undefined") {
      return window.sessionStorage.getItem(INTRO_SESSION_STORAGE_KEY) === "1";
    }
  } catch {
    // Ignore storage access errors.
  }
  return false;
}

export function subscribeSkipIntro(listener: SkipListener): () => void {
  skipListeners.add(listener);
  return () => {
    skipListeners.delete(listener);
  };
}

export function requestSkipIntro(): void {
  skipListeners.forEach((listener) => listener());
}
