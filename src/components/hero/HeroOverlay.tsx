"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterSection } from "@/components/animation/ChapterSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HOME_PORTRAIT, PERSONAL_PROFILE } from "@/config/profile";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useResumeAvailability } from "@/hooks/useResumeAvailability";
import { scrollToChapter } from "@/lib/scroll/scrollStore";
import { HeroPortrait } from "./HeroPortrait";
import { ScrollIndicator } from "./ScrollIndicator";
import { SocialLinks } from "./SocialLinks";

export function HeroOverlay() {
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();
  const resumeAvailable = useResumeAvailability(PERSONAL_PROFILE.resume.href);

  const stageRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const copyWrapRef = useRef<HTMLDivElement>(null);

  const firstNameChars = useMemo(
    () => Array.from(PERSONAL_PROFILE.firstName),
    []
  );
  const lastNameChars = useMemo(
    () => Array.from(PERSONAL_PROFILE.lastName),
    []
  );

  useEffect(() => {
    const stage = stageRef.current;
    const titleWrap = titleWrapRef.current;
    const copyWrap = copyWrapRef.current;
    if (!stage) return;

    if (reducedMotion) {
      gsap.set([stage, titleWrap, copyWrap].filter(Boolean), {
        clearProps: "transform,opacity",
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const chapterTrigger = stage.closest("[data-chapter]") ?? stage;
      const makeTrigger = (): ScrollTrigger.Vars => ({
        trigger: chapterTrigger,
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      });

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
          opacity: 0.06,
          y: isCompact ? -20 : -42,
          scale: isCompact ? 0.985 : 0.966,
          rotateX: isCompact ? 0 : -2.5,
          ease: "none",
          scrollTrigger: makeTrigger(),
        }
      );

      if (titleWrap && !isCompact) {
        gsap.fromTo(
          titleWrap,
          { y: 0 },
          {
            y: -24,
            ease: "none",
            scrollTrigger: makeTrigger(),
          }
        );
      }

      if (copyWrap && !isCompact) {
        gsap.fromTo(
          copyWrap,
          { y: 0 },
          {
            y: -12,
            ease: "none",
            scrollTrigger: makeTrigger(),
          }
        );
      }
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
        {PERSONAL_PROFILE.availability.show && PERSONAL_PROFILE.availability.label && (
          <span data-intro-reveal data-intro-eyebrow className="inline-flex items-center gap-2 pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
            {PERSONAL_PROFILE.availability.label}
          </span>
        )}
        {/* Center editorial identity composition */}
        <div className="hero-composition">
          <div className="max-w-4xl">
            <div
              data-intro-reveal
              data-intro-eyebrow
              className="mb-4 flex items-center gap-3 sm:mb-5"
            >
              <span
                aria-hidden="true"
                className="h-px w-6 bg-hairline-strong"
              />
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-ink-secondary sm:text-[13px]">
                {PERSONAL_PROFILE.role}
              </p>
            </div>

            <div ref={titleWrapRef} className="will-change-transform">
              <h1
                aria-label={PERSONAL_PROFILE.name}
                className="font-display text-[clamp(2rem,6.4vw,5.35rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink"
              >
                <span aria-hidden="true" className="block overflow-hidden pb-1">
                  {firstNameChars.map((char, idx) => (
                    <span
                      key={`fn-${idx}-${char}`}
                      data-intro-reveal
                      data-hero-char
                      className="inline-block will-change-transform"
                    >
                      {char}
                    </span>
                  ))}
                </span>
                <span aria-hidden="true" className="block overflow-hidden pb-1">
                  {lastNameChars.map((char, idx) => (
                    <span
                      key={`ln-${idx}-${char}`}
                      data-intro-reveal
                      data-hero-char
                      className="inline-block will-change-transform"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              </h1>
            </div>

            <div ref={copyWrapRef} className="will-change-transform">
              {/* Interactive CTA actions */}
              <div
                data-intro-reveal
                data-hero-cta
                className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-3.5"
              >
                <MagneticButton
                  variant="primary"
                  onClick={() => scrollToChapter("projects", 0.6)}
                >
                  <span>Explore Projects</span>
                  <span aria-hidden="true">→</span>
                </MagneticButton>

                {resumeAvailable && PERSONAL_PROFILE.resume.href ? (
                  <MagneticButton
                    variant="secondary"
                    href={PERSONAL_PROFILE.resume.href}
                    download={PERSONAL_PROFILE.resume.filename}
                    ariaLabel={`${PERSONAL_PROFILE.resume.label} (PDF)`}
                  >
                    <span>{PERSONAL_PROFILE.resume.label}</span>
                    <span aria-hidden="true">↓</span>
                  </MagneticButton>
                ) : (
                  <MagneticButton
                    variant="secondary"
                    disabled
                    title="Resume PDF will be downloadable once uploaded"
                    ariaLabel={`${PERSONAL_PROFILE.resume.label} (PDF not yet available)`}
                  >
                    <span>{PERSONAL_PROFILE.resume.label}</span>
                    <span className="text-[9px] tracking-[0.12em] text-ink-muted">
                      (Unavailable)
                    </span>
                  </MagneticButton>
                )}

                <MagneticButton
                  variant="ghost"
                  onClick={() => scrollToChapter("achievements", 0.9)}
                  className="px-3.5"
                >
                  <span className="relative pb-0.5 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                    View achievements
                  </span>
                  <span aria-hidden="true">↘</span>
                </MagneticButton>
              </div>

              {/* Verified social links */}
              <div data-intro-reveal data-hero-social className="mt-7 sm:mt-8">
                <SocialLinks />
              </div>
            </div>
          </div>

          <HeroPortrait portrait={HOME_PORTRAIT} />
        </div>

        {/* Bottom scroll indicator & depth telemetry */}
        <ScrollIndicator />
      </div>
    </ChapterSection>
  );
}
