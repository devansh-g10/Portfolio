"use client";

import { useSyncExternalStore } from "react";
import { SITE_IDENTITY } from "@/config/site";
import { useHasMounted } from "@/hooks/useHasMounted";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import {
  getIntroUISnapshot,
  requestSkipIntro,
  subscribeIntroUI,
} from "@/lib/intro/introStore";

const SERVER_SNAPSHOT = {
  phase: "complete" as const,
  loadProgress: 1,
  stageLabel: "",
  sceneReady: true,
};

function subscribeUI(cb: () => void): () => void {
  return subscribeIntroUI(cb);
}

export function PreloaderOverlay() {
  const mounted = useHasMounted();
  const reducedMotion = useReducedMotion();
  const webglSupport = useWebGLSupport();
  const ui = useSyncExternalStore(
    subscribeUI,
    getIntroUISnapshot,
    () => SERVER_SNAPSHOT
  );

  if (!mounted || reducedMotion || ui.phase === "complete") {
    return null;
  }

  const pct = Math.min(100, Math.max(0, Math.round(ui.loadProgress * 100)));
  const paddedPct = String(pct).padStart(3, "0");
  const ringCircumference = 2 * Math.PI * 108;
  const ringOffset = ringCircumference * (1 - ui.loadProgress);
  const showSvgMonogram = webglSupport === "unsupported";

  return (
    <div
      data-preloader-root
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio: ${pct}%`}
      className="pointer-events-none fixed inset-0 z-40 flex flex-col justify-between px-5 py-5 sm:px-8 sm:py-7 lg:px-12"
    >
      {/* Top initialization header */}
      <div
        data-preloader-chrome
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline font-display text-[11px] font-semibold tracking-wider text-ink">
            {SITE_IDENTITY.monogram}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted sm:inline-block">
            {SITE_IDENTITY.name}
          </span>
        </div>

        <button
          type="button"
          onClick={requestSkipIntro}
          className="pointer-events-auto inline-flex min-h-9 items-center gap-2 rounded-full border border-hairline bg-surface px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink backdrop-blur-md transition-colors duration-200 hover:border-hairline-strong hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
        >
          <span>Skip Intro</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* Center architectural meridian ring framing the 3D WebGL particle DM monogram */}
      <div className="pointer-events-none relative mx-auto flex items-center justify-center">
        <svg
          data-preloader-ring
          viewBox="0 0 240 240"
          aria-hidden="true"
          className="h-52 w-52 text-ink sm:h-64 sm:w-64 md:h-72 md:w-72"
        >
          {/* Subtle static meridian guide */}
          <circle
            cx="120"
            cy="120"
            r="108"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            className="opacity-[0.12]"
          />
          {/* Real progress arc */}
          <circle
            cx="120"
            cy="120"
            r="108"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringOffset}
            strokeLinecap="round"
            transform="rotate(-90 120 120)"
            className="opacity-45 transition-[stroke-dashoffset] duration-150 ease-out"
          />
          {/* Minimal cardinal calibration ticks */}
          <line x1="120" y1="6" x2="120" y2="14" stroke="currentColor" strokeWidth="0.7" className="opacity-30" />
          <line x1="120" y1="226" x2="120" y2="234" stroke="currentColor" strokeWidth="0.7" className="opacity-30" />
          <line x1="6" y1="120" x2="14" y2="120" stroke="currentColor" strokeWidth="0.7" className="opacity-30" />
          <line x1="226" y1="120" x2="234" y2="120" stroke="currentColor" strokeWidth="0.7" className="opacity-30" />

          {/* Architectural DM monogram fallback when WebGL is unavailable */}
          {showSvgMonogram && (
            <g
              data-webgl-monogram-fallback
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="opacity-90"
            >
              <path
                d="M72 92 V148 H91 C106 148 114 137 114 120 C114 103 106 92 91 92 Z"
                strokeDasharray="190"
                strokeDashoffset={190 * (1 - ui.loadProgress)}
              />
              <path
                d="M126 148 V92 L147 124 L168 92 V148"
                strokeDasharray="210"
                strokeDashoffset={210 * (1 - ui.loadProgress)}
              />
            </g>
          )}
        </svg>
      </div>

      {/* Bottom initialization telemetry & linear hairline progress */}
      <div
        data-preloader-chrome
        className="mx-auto flex w-full max-w-[1440px] flex-col gap-3"
      >
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-secondary">
              {ui.stageLabel}
            </span>
            <span className="font-sans text-[11px] text-ink-muted">
              {SITE_IDENTITY.role}
            </span>
          </div>

          <span
            data-intro-percent
            className="font-mono text-lg font-medium tabular-nums tracking-[0.08em] text-ink sm:text-xl"
          >
            {paddedPct}%
          </span>
        </div>

        <div className="relative h-px w-full overflow-hidden bg-[var(--track-rail)]">
          <div
            className="h-full w-full origin-left bg-[var(--track-fill)] transition-transform duration-150 ease-out will-change-transform"
            style={{ transform: `scaleX(${ui.loadProgress.toFixed(4)})` }}
          />
        </div>
      </div>
    </div>
  );
}
