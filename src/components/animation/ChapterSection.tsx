"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioChapterId } from "@/config/chapters";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { setActiveChapter } from "@/lib/scroll/scrollStore";

interface ChapterSectionProps {
  id: PortfolioChapterId;
  chapterIndex: number;
  ariaLabel: string;
  className?: string;
  enablePerspectiveScrub?: boolean;
  children: ReactNode;
}

export function ChapterSection({
  id,
  chapterIndex,
  ariaLabel,
  className = "",
  enablePerspectiveScrub = true,
  children,
}: ChapterSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 52%",
        end: "bottom 52%",
        invalidateOnRefresh: true,
        onEnter: () => setActiveChapter(id, chapterIndex),
        onEnterBack: () => setActiveChapter(id, chapterIndex),
      });

      if (!reducedMotion && enablePerspectiveScrub && frame) {
        const yOffset = isCompact ? 18 : 34;
        const scaleStart = isCompact ? 0.985 : 0.965;
        const tilt = isCompact ? 0 : 4;

        gsap.fromTo(
          frame,
          {
            opacity: 0.18,
            y: yOffset,
            scale: scaleStart,
            rotateX: tilt,
            transformPerspective: 1100,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              end: "top 34%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      } else if (frame) {
        gsap.set(frame, { clearProps: "transform,opacity" });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [id, chapterIndex, reducedMotion, isCompact, enablePerspectiveScrub]);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-chapter={id}
      aria-label={ariaLabel}
      className={className}
    >
      <div ref={frameRef} className="w-full will-change-[opacity,transform]">
        {children}
      </div>
    </section>
  );
}
