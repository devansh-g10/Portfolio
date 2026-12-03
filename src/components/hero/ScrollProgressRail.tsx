"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { PORTFOLIO_CHAPTERS } from "@/config/chapters";
import { useHasMounted } from "@/hooks/useHasMounted";
import {
  getIntroPhaseSnapshot,
  subscribeIntroUI,
} from "@/lib/intro/introStore";
import { subscribeScroll } from "@/lib/scroll/scrollStore";

export function ScrollProgressRail() {
  const pathname = usePathname();
  const mounted = useHasMounted();
  const introPhase = useSyncExternalStore(
    subscribeIntroUI,
    getIntroPhaseSnapshot,
    () => "complete" as const
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const depthRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return subscribeScroll((snapshot) => {
      const root = rootRef.current;
      if (root) {
        const visible = introPhase === "complete" && snapshot.progress > 0.08;
        root.style.opacity = visible ? "1" : "0";
        root.style.transform = visible
          ? "translate3d(0, 0, 0)"
          : "translate3d(0, 8px, 0)";
      }

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${snapshot.progress.toFixed(4)})`;
      }

      if (labelRef.current) {
        const chapter =
          PORTFOLIO_CHAPTERS[snapshot.activeChapterIndex] ??
          PORTFOLIO_CHAPTERS[0];
        labelRef.current.textContent = `${chapter.index}/${String(
          PORTFOLIO_CHAPTERS.length
        ).padStart(2, "0")} · ${chapter.label.toUpperCase()}`;
      }

      if (depthRef.current) {
        depthRef.current.textContent = snapshot.progress.toFixed(2);
      }
    });
  }, [introPhase]);

  if (!mounted || introPhase !== "complete" || pathname !== "/") {
    return null;
  }

  return (
    <aside
      ref={rootRef}
      aria-label="Scroll trajectory progress"
      style={{ opacity: 0, transform: "translate3d(0, 8px, 0)" }}
      className="pointer-events-none fixed right-5 bottom-5 z-20 flex items-center gap-3 rounded-full border border-hairline bg-surface/80 px-3.5 py-2 backdrop-blur-md transition-[opacity,transform] duration-300 sm:right-8 sm:bottom-7 lg:right-12"
    >
      <span
        ref={labelRef}
        className="font-mono text-[10px] tracking-[0.18em] text-ink-secondary"
      >
        01/{String(PORTFOLIO_CHAPTERS.length).padStart(2, "0")} · HOME
      </span>
      <span className="h-2.5 w-px bg-hairline" aria-hidden="true" />
      <div className="relative h-px w-12 overflow-hidden bg-[var(--track-rail)] sm:w-20">
        <div
          ref={fillRef}
          className="h-full w-full origin-left bg-[var(--track-fill)] will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      <span
        ref={depthRef}
        className="w-7 text-right font-mono text-[10px] tabular-nums text-ink-muted"
      >
        0.00
      </span>
    </aside>
  );
}
