"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterSection } from "@/components/animation/ChapterSection";
import { ScrollParallax } from "@/components/animation/ScrollParallax";
import { PERSONAL_PROFILE } from "@/config/profile";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { scrollToChapter } from "@/lib/scroll/scrollStore";

export function AboutSection() {
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();
  const [portraitError, setPortraitError] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const orbitalRef = useRef<HTMLButtonElement>(null);
  const portraitClipRef = useRef<HTMLDivElement>(null);
  const bodyColumnRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);

  const { about, portrait } = PERSONAL_PROFILE;
  const hasVerifiedPortrait = Boolean(portrait.src) && !portraitError;

  const tokenizedLines = useMemo(
    () => about.headlineLines.map((line) => line.split(" ")),
    [about.headlineLines]
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const words = stage.querySelectorAll<HTMLElement>("[data-about-word]");
    const dividerLine = dividerRef.current;
    const orbital = orbitalRef.current;
    const portraitClip = portraitClipRef.current;
    const bodyColumn = bodyColumnRef.current;
    const rightColumn = rightColumnRef.current;

    if (reducedMotion) {
      gsap.set(
        [
          stage,
          dividerLine,
          orbital,
          portraitClip,
          bodyColumn,
          rightColumn,
          ...words,
        ].filter(Boolean),
        {
          clearProps: "transform,opacity,clipPath",
        }
      );
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Word-and-line masked editorial headline reveal (scrubbed when motion allowed, reversible).
      if (words.length > 0 && headlineRef.current) {
        gsap.fromTo(
          words,
          {
            yPercent: 112,
            opacity: 0.04,
            rotateZ: isCompact ? 0 : 1.5,
          },
          {
            yPercent: 0,
            opacity: 1,
            rotateZ: 0,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headlineRef.current,
              start: "top 92%",
              end: "top 62%",
              scrub: isCompact ? 0.25 : 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 2. Hairline divider expansion and subtle scrubbed orbital meridian rotation.
      if (dividerLine) {
        gsap.fromTo(
          dividerLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: dividerLine,
              start: "top 92%",
              end: "top 62%",
              scrub: isCompact ? 0.2 : 0.35,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (orbital) {
        gsap.fromTo(
          orbital,
          { rotate: isCompact ? -12 : -32, scale: 0.94 },
          {
            rotate: isCompact ? 18 : 42,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top 85%",
              end: "bottom 20%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 3. Left column and right column reversible entrances.
      if (bodyColumn) {
        gsap.fromTo(
          bodyColumn,
          { y: isCompact ? 16 : 26, opacity: 0.08 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bodyColumn,
              start: "top 86%",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (rightColumn) {
        gsap.fromTo(
          rightColumn,
          { y: isCompact ? 18 : 30, opacity: 0.08 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rightColumn,
              start: "top 86%",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 4. Cinematic portrait mask wipe when a verified photograph is rendered.
      if (portraitClip) {
        gsap.fromTo(
          portraitClip,
          { clipPath: "inset(14% 0% 0% 0%)", scale: 1.05 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            ease: "power2.out",
            duration: 0.95,
            scrollTrigger: {
              trigger: portraitClip,
              start: "top 84%",
              end: "top 34%",
              scrub: isCompact ? false : 0.5,
              toggleActions: isCompact ? "play none none reverse" : undefined,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 5. Desktop depth exit transition toward Technical Skills.
      if (!isCompact) {
        const chapterTrigger = stage.closest("[data-chapter]") ?? stage;
        gsap.fromTo(
          stage,
          { opacity: 1, y: 0 },
          {
            opacity: 0.14,
            y: -26,
            ease: "none",
            scrollTrigger: {
              trigger: chapterTrigger,
              start: "bottom 56%",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, stageRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, isCompact, hasVerifiedPortrait]);

  return (
    <ChapterSection
      id="about"
      chapterIndex={1}
      ariaLabel="02 About Me"
      className="mx-auto flex min-h-[86dvh] w-full max-w-[1440px] items-center px-5 py-20 sm:min-h-[92dvh] sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div ref={stageRef} className="w-full will-change-[transform,opacity]">
        {/* Section index & label */}
        <div className="mb-4 flex items-center gap-3 sm:mb-6">
          <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
            {about.eyebrow}
          </p>
        </div>

        {/* Editorial headline aligned with Dennis Snellenberg 2-line proportions */}
        <div ref={headlineRef} className="max-w-6xl">
          <h2
            aria-label={about.headlineLines.join(" ")}
            className="font-display text-[clamp(1.68rem,4.3vw,3.95rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-ink"
          >
            {tokenizedLines.map((words, lineIndex) => (
              <span
                key={`about-line-${lineIndex}`}
                className="block overflow-hidden pb-1.5"
              >
                <span aria-hidden="true" className="flex flex-wrap gap-x-[0.26em]">
                  {words.map((word, wordIndex) => (
                    <span
                      key={`about-w-${lineIndex}-${wordIndex}-${word}`}
                      data-about-word
                      className="inline-block will-change-transform"
                    >
                      {word}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </h2>
        </div>

        {/* Full-width hairline divider intersected by orbital meridian control */}
        <div className="relative my-9 sm:my-12 lg:my-14">
          <div
            ref={dividerRef}
            aria-hidden="true"
            className="h-px w-full origin-left bg-hairline-strong will-change-transform"
          />

          <button
            ref={orbitalRef}
            type="button"
            onClick={() => scrollToChapter("skills", 0.4)}
            aria-label="Jump to Technical Expertise"
            className="group absolute top-1/2 right-4 flex h-22 w-22 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-canvas/90 text-ink-secondary backdrop-blur-md transition-colors duration-300 hover:border-ink/45 hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink/50 sm:right-10 sm:h-26 sm:w-26 lg:right-[13%] lg:h-32 lg:w-32"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              fill="none"
              className="h-12 w-12 transition-transform duration-500 group-hover:scale-105 sm:h-14 sm:w-14 lg:h-16 lg:w-16"
            >
              <circle
                cx="40"
                cy="40"
                r="26"
                stroke="currentColor"
                strokeWidth="1.15"
              />
              <ellipse
                cx="40"
                cy="40"
                rx="13"
                ry="26"
                stroke="currentColor"
                strokeWidth="1.1"
              />
              <line
                x1="14"
                y1="40"
                x2="66"
                y2="40"
                stroke="currentColor"
                strokeWidth="1.1"
              />
              <path
                d="M18 28.5C24.5 31.2 32 32.5 40 32.5C48 32.5 55.5 31.2 62 28.5"
                stroke="currentColor"
                strokeWidth="1"
              />
              <path
                d="M18 51.5C24.5 48.8 32 47.5 40 47.5C48 47.5 55.5 48.8 62 51.5"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
            <span className="sr-only">Advance to Technical Expertise</span>
          </button>
        </div>

        {/* Asymmetric two-column composition on desktop, single column on mobile */}
        <div className="grid grid-cols-1 items-start gap-12 pt-4 lg:grid-cols-12 lg:gap-12 lg:pt-6">
          {/* Left column: Directional marker, introduction, muted studio note, optional education */}
          <div ref={bodyColumnRef} className="lg:col-span-5 will-change-transform">
            <div className="flex items-start gap-5 sm:gap-7">
              <span
                aria-hidden="true"
                className="mt-1.5 inline-block font-mono text-sm text-ink-muted transition-transform duration-300"
              >
                →
              </span>

              <div className="space-y-5">
                {about.paragraphs.map((paragraph, index) => (
                  <p
                    key={`about-p-${index}`}
                    className={
                      index === 0
                        ? "text-base leading-[1.7] text-ink sm:text-lg"
                        : "text-sm leading-[1.75] text-ink-secondary sm:text-base"
                    }
                  >
                    {paragraph}
                  </p>
                ))}

                <p className="pt-2 font-mono text-[11px] leading-[1.7] tracking-[0.06em] text-ink-muted">
                  {about.caption}
                </p>

                {about.education.entries.length > 0 && (
                  <div className="mt-7 border-t border-hairline pt-6">
                    <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                      {about.education.heading}
                    </h3>
                    <ul className="space-y-4">
                      {about.education.entries.map((entry, idx) => (
                        <li
                          key={`edu-${idx}-${entry.institution}`}
                          className="border-l border-hairline-strong pl-4"
                        >
                          <p className="text-sm font-medium text-ink">
                            {entry.degree}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-secondary">
                            {entry.institution}
                            {entry.period ? ` · ${entry.period}` : ""}
                          </p>
                          {entry.focus && (
                            <p className="mt-1 font-mono text-[11px] text-ink-muted">
                              {entry.focus}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right column: Verified vertical portrait when supplied, or clean hairline focal spec */}
          <div
            ref={rightColumnRef}
            className="lg:col-span-6 lg:col-start-7 will-change-transform"
          >
            {hasVerifiedPortrait && portrait.src ? (
              <ScrollParallax speed={isCompact ? 0 : -22}>
                <figure className="ml-auto max-w-xl">
                  <div
                    ref={portraitClipRef}
                    className="relative aspect-[4/5] w-full overflow-hidden border border-hairline-strong bg-surface will-change-transform"
                  >
                    <Image
                      src={portrait.src}
                      alt={portrait.alt}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      onError={() => setPortraitError(true)}
                      className="object-cover grayscale contrast-[1.03] transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/35 via-transparent to-transparent"
                    />
                  </div>
                  {portrait.caption && (
                    <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                      {portrait.caption}
                    </figcaption>
                  )}
                </figure>
              </ScrollParallax>
            ) : (
              <ScrollParallax speed={isCompact ? 0 : -14}>
                <div className="border-t border-hairline-strong">
                  <dl className="divide-y divide-hairline border-b border-hairline-strong">
                    {about.focusAreas.map((item) => (
                      <div
                        key={item.label}
                        className="group grid grid-cols-1 gap-1.5 py-5 transition-colors duration-300 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                      >
                        <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted transition-colors duration-300 group-hover:text-ink-secondary sm:col-span-4">
                          {item.label}
                        </dt>
                        <dd className="text-sm font-medium text-ink sm:col-span-8 sm:text-base">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      Next · Technical Skills
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToChapter("skills", 0.4)}
                      className="group inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary transition-colors duration-300 hover:text-ink"
                    >
                      <span>View Technical Skills</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </ScrollParallax>
            )}
          </div>
        </div>
      </div>
    </ChapterSection>
  );
}
