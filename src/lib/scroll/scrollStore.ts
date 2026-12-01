import {
  PORTFOLIO_CHAPTERS,
  type PortfolioChapterId,
  type SampledEnvironmentState,
} from "@/config/chapters";

export interface ScrollSnapshot {
  /** Normalized document scroll progress in [0, 1]. */
  progress: number;
  /** Instantaneous normalized scroll velocity. */
  velocity: number;
  /** Normalized horizontal pointer coordinate in [-1, 1]. */
  pointerX: number;
  /** Normalized vertical pointer coordinate in [-1, 1]. */
  pointerY: number;
  /** True while user scroll momentum is active. */
  isScrolling: boolean;
  /** Currently active portfolio chapter id. */
  activeChapterId: PortfolioChapterId;
  /** Zero-based index of currently active chapter. */
  activeChapterIndex: number;
}

type ProgressListener = (snapshot: Readonly<ScrollSnapshot>) => void;
type ScrollToHandler = (normalizedProgress: number) => void;
type ScrollToTargetHandler = (
  targetId: PortfolioChapterId,
  fallbackProgress: number
) => void;

const listeners = new Set<ProgressListener>();
let scrollToHandler: ScrollToHandler | null = null;
let scrollToTargetHandler: ScrollToTargetHandler | null = null;

/**
 * Mutable frame-accurate store read inside Three.js `useFrame` without causing React re-renders.
 */
export const scrollState: ScrollSnapshot = {
  progress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
  isScrolling: false,
  activeChapterId: PORTFOLIO_CHAPTERS[0].id,
  activeChapterIndex: 0,
};

/**
 * Shared mutable WebGL environment state interpolated smoothly in `useFrame`
 * so lights, fog, glow, and dust share one zero-allocation sample per frame.
 */
export const scrollEnvironmentState: SampledEnvironmentState = {
  fogMultiplier: PORTFOLIO_CHAPTERS[0].environment.fogMultiplier,
  keyLightMultiplier: PORTFOLIO_CHAPTERS[0].environment.keyLightMultiplier,
  rimLightMultiplier: PORTFOLIO_CHAPTERS[0].environment.rimLightMultiplier,
  glowOpacityMultiplier: PORTFOLIO_CHAPTERS[0].environment.glowOpacityMultiplier,
  glowScale: PORTFOLIO_CHAPTERS[0].environment.glowScale,
  dustTiltY: PORTFOLIO_CHAPTERS[0].environment.dustTiltY,
  fov: PORTFOLIO_CHAPTERS[0].camera.fov,
  roll: PORTFOLIO_CHAPTERS[0].camera.roll,
};

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

function notifyListeners(): void {
  listeners.forEach((listener) => listener(scrollState));
}

export function setScrollProgress(progress: number, velocity = 0): void {
  const clamped = clamp01(progress);
  const changed =
    Math.abs(clamped - scrollState.progress) > 0.0002 ||
    Math.abs(velocity - scrollState.velocity) > 0.01;

  scrollState.progress = clamped;
  scrollState.velocity = velocity;
  scrollState.isScrolling = Math.abs(velocity) > 0.02;

  if (changed) {
    notifyListeners();
  }
}

export function setActiveChapter(
  id: PortfolioChapterId,
  index: number
): void {
  if (
    scrollState.activeChapterId === id &&
    scrollState.activeChapterIndex === index
  ) {
    return;
  }
  scrollState.activeChapterId = id;
  scrollState.activeChapterIndex = index;
  notifyListeners();
}

export function setPointerNormalized(x: number, y: number): void {
  scrollState.pointerX = Math.min(1, Math.max(-1, x));
  scrollState.pointerY = Math.min(1, Math.max(-1, y));
}

export function subscribeScroll(listener: ProgressListener): () => void {
  listeners.add(listener);
  listener(scrollState);
  return () => {
    listeners.delete(listener);
  };
}

export function registerScrollToHandler(handler: ScrollToHandler | null): void {
  scrollToHandler = handler;
}

export function registerScrollToTargetHandler(
  handler: ScrollToTargetHandler | null
): void {
  scrollToTargetHandler = handler;
}

export function scrollToNormalized(progress: number): void {
  const target = clamp01(progress);
  if (scrollToHandler) {
    scrollToHandler(target);
    return;
  }

  if (typeof window !== "undefined") {
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    window.scrollTo({
      top: maxScroll * target,
      behavior: "smooth",
    });
  }
}

export function scrollToChapter(
  targetId: PortfolioChapterId,
  fallbackProgress = 0
): void {
  if (scrollToTargetHandler) {
    scrollToTargetHandler(targetId, clamp01(fallbackProgress));
    return;
  }

  if (typeof document !== "undefined") {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
  }
  scrollToNormalized(fallbackProgress);
}
