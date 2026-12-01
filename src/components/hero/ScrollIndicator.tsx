"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { scrollToChapter, subscribeScroll } from "@/lib/scroll/scrollStore";

export function ScrollIndicator() {
  const reducedMotion = useReducedMotion();
  const progressFillRef = useRef<HTMLDivElement>(null);
  const depthReadoutRef = useRef<HTMLSpanElement>(null);
  const cueGroupRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    return subscribeScroll((snapshot) => {
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${snapshot.progress.toFixed(4)})`;
      }

      if (depthReadoutRef.current) {
        depthReadoutRef.current.textContent = snapshot.progress.toFixed(2);
      }

      if (cueGroupRef.current) {
        const fade = Math.max(0, 1 - snapshot.progress / 0.18);
        cueGroupRef.current.style.opacity = fade.toFixed(3);
        cueGroupRef.current.style.pointerEvents = fade > 0.15 ? "auto" : "none";
        cueGroupRef.current.style.visibility = fade > 0.05 ? "visible" : "hidden";
      }
    });
  }, []);

  return (
    <div
      data-intro-reveal
      data-intro-indicator
      className="pointer-events-none flex w-full items-end justify-between gap-4 sm:gap-6"
    >
      <button
        ref={cueGroupRef}
        type="button"
        onClick={() => scrollToChapter("about", 0.2)}
        aria-label="Scroll to explore portfolio chapters"
        className="pointer-events-auto group flex items-center gap-3 text-left transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal sm:gap-3.5"
      >
        <span
          aria-hidden="true"
          className="relative flex h-8 w-px shrink-0 overflow-hidden bg-[var(--track-rail)] sm:h-9"
        >
          <span
            className={`h-4 w-full bg-[var(--track-fill)] ${
              reducedMotion ? "" : "animate-scroll-pulse"
            }`}
          />
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary transition-colors group-hover:text-ink sm:tracking-[0.22em]">
            Scroll to explore
          </span>
          <span className="hidden font-sans text-[11px] text-ink-muted sm:block">
            Interactive spatial trajectory
          </span>
        </span>
      </button>

      {/* Minimal normalized camera depth rail */}
      <div
        aria-label="Normalized scroll trajectory depth"
        className="flex shrink-0 items-center gap-2.5 sm:gap-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted sm:tracking-[0.18em]">
          Depth
        </span>
        <div className="relative h-px w-12 overflow-hidden bg-[var(--track-rail)] sm:w-28">
          <div
            ref={progressFillRef}
            className="h-full w-full origin-left bg-[var(--track-fill)] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
        <span
          ref={depthReadoutRef}
          className="w-8 text-right font-mono text-[11px] tabular-nums text-ink-secondary"
        >
          0.00
        </span>
      </div>
    </div>
  );
}
