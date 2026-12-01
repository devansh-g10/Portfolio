"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterSection } from "@/components/animation/ChapterSection";
import { SITE_IDENTITY } from "@/config/site";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ScrollIndicator } from "./ScrollIndicator";

export function HeroOverlay() {
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (reducedMotion) {
      gsap.set(stage, { clearProps: "transform,opacity" });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          transformPerspective: 1100,
        },
        {
          opacity: 0.08,
          y: isCompact ? -22 : -44,
          scale: isCompact ? 0.985 : 0.965,
          rotateX: isCompact ? 0 : -3,
          ease: "none",
          scrollTrigger: {
            trigger: "#zenith",
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, stageRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, isCompact]);

  return (
    <ChapterSection
      id="zenith"
      chapterIndex={0}
      ariaLabel="Hero introduction"
      enablePerspectiveScrub={false}
      className="relative mx-auto flex min-h-dvh w-full max-w-[1440px] items-stretch px-5 pt-24 pb-7 sm:px-8 sm:pt-28 sm:pb-9 lg:px-12"
    >
      <div
        ref={stageRef}
        className="flex min-h-[calc(100dvh-7.75rem)] w-full flex-col justify-between will-change-[opacity,transform] sm:min-h-[calc(100dvh-9.25rem)]"
      >
        {/* Top architectural spacer aligned with navbar */}
        <div
          data-intro-reveal
          data-intro-eyebrow
          className="flex items-center justify-between pt-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            {SITE_IDENTITY.phaseTag}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted sm:inline-block">
            {SITE_IDENTITY.domainLabel}
          </span>
        </div>

        {/* Center-left editorial identity composition */}
        <div className="relative my-auto py-8">
          <div className="max-w-4xl">
            <p
              data-intro-reveal
              data-intro-eyebrow
              className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-ink-secondary sm:mb-5 sm:text-[13px]"
            >
              {SITE_IDENTITY.role}
            </p>

            <h1 className="font-display text-[clamp(2rem,6.5vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
              <span data-intro-reveal data-intro-line className="block">
                Devansh
              </span>
              <span data-intro-reveal data-intro-line className="block">
                Maheshwari
              </span>
            </h1>

            <div
              data-intro-reveal
              data-intro-statement
              className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-start sm:gap-7"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 hidden h-px w-12 shrink-0 bg-hairline-strong sm:inline-block"
              />
              <p className="max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-base">
                {SITE_IDENTITY.statement}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom scroll indicator & depth telemetry */}
        <ScrollIndicator />
      </div>
    </ChapterSection>
  );
}
