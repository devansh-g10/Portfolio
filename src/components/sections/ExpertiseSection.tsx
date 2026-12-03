"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterSection } from "@/components/animation/ChapterSection";
import { MaskedTextReveal } from "@/components/animation/MaskedTextReveal";
import {
  TECHNICAL_EXPERTISE_CONFIG,
  type ExpertiseIconKind,
} from "@/config/expertise";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function ExpertiseIcon({ kind }: { kind: ExpertiseIconKind }) {
  const strokeProps = {
    stroke: "currentColor",
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (kind) {
    case "architecture":
      return (
        <svg viewBox="0 0 36 36" fill="none" className="h-8 w-8" aria-hidden="true">
          <rect x="5" y="6" width="11" height="10" rx="1.2" data-expertise-stroke {...strokeProps} />
          <rect x="20" y="6" width="11" height="10" rx="1.2" data-expertise-stroke {...strokeProps} />
          <rect x="12.5" y="21" width="11" height="9" rx="1.2" data-expertise-stroke {...strokeProps} />
          <path d="M10.5 16V18.5H25.5V16" data-expertise-stroke {...strokeProps} />
          <line x1="18" y1="18.5" x2="18" y2="21" data-expertise-stroke {...strokeProps} />
        </svg>
      );

    case "intelligence":
      return (
        <svg viewBox="0 0 36 36" fill="none" className="h-8 w-8" aria-hidden="true">
          <circle cx="8" cy="11" r="2.6" data-expertise-stroke {...strokeProps} />
          <circle cx="8" cy="25" r="2.6" data-expertise-stroke {...strokeProps} />
          <circle cx="18" cy="18" r="3" data-expertise-stroke {...strokeProps} />
          <circle cx="28" cy="11" r="2.6" data-expertise-stroke {...strokeProps} />
          <circle cx="28" cy="25" r="2.6" data-expertise-stroke {...strokeProps} />
          <line x1="10.4" y1="12.4" x2="15.5" y2="16.2" data-expertise-stroke {...strokeProps} />
          <line x1="10.4" y1="23.6" x2="15.5" y2="19.8" data-expertise-stroke {...strokeProps} />
          <line x1="20.5" y1="16.2" x2="25.6" y2="12.4" data-expertise-stroke {...strokeProps} />
          <line x1="20.5" y1="19.8" x2="25.6" y2="23.6" data-expertise-stroke {...strokeProps} />
        </svg>
      );

    case "fullstack":
      return (
        <svg viewBox="0 0 36 36" fill="none" className="h-8 w-8" aria-hidden="true">
          <rect x="4.5" y="6.5" width="27" height="19" rx="1.5" data-expertise-stroke {...strokeProps} />
          <line x1="4.5" y1="12" x2="31.5" y2="12" data-expertise-stroke {...strokeProps} />
          <path d="M13 29.5H23" data-expertise-stroke {...strokeProps} />
          <line x1="18" y1="25.5" x2="18" y2="29.5" data-expertise-stroke {...strokeProps} />
          <path d="M13.5 16L10.5 18.8L13.5 21.5" data-expertise-stroke {...strokeProps} />
          <path d="M22.5 16L25.5 18.8L22.5 21.5" data-expertise-stroke {...strokeProps} />
          <line x1="19.3" y1="15.5" x2="16.7" y2="22" data-expertise-stroke {...strokeProps} />
        </svg>
      );

    case "tooling":
      return (
        <svg viewBox="0 0 36 36" fill="none" className="h-8 w-8" aria-hidden="true">
          <rect x="5" y="7" width="26" height="22" rx="1.5" data-expertise-stroke {...strokeProps} />
          <path d="M10.5 14L15 18L10.5 22" data-expertise-stroke {...strokeProps} />
          <line x1="17.5" y1="22" x2="24.5" y2="22" data-expertise-stroke {...strokeProps} />
          <circle cx="9.5" cy="10.2" r="0.8" fill="currentColor" />
          <circle cx="12.5" cy="10.2" r="0.8" fill="currentColor" />
        </svg>
      );
  }
}

export function ExpertiseSection() {
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();

  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const { eyebrow, title, subtitle, categories } = TECHNICAL_EXPERTISE_CONFIG;

  useEffect(() => {
    const stage = stageRef.current;
    const grid = gridRef.current;
    if (!stage || !grid) return;

    const cells = grid.querySelectorAll<HTMLElement>("[data-expertise-cell]");
    const highlights = grid.querySelectorAll<HTMLElement>(
      "[data-expertise-highlight]"
    );
    const strokes = grid.querySelectorAll<SVGGeometryElement>(
      "[data-expertise-stroke]"
    );

    if (reducedMotion) {
      gsap.set([stage, grid, ...cells, ...highlights, ...strokes], {
        clearProps: "transform,opacity,strokeDasharray,strokeDashoffset",
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Grid frame and 2x2 cell staggered entrance, scrubbed smoothly so resize/jumps settle accurately.
      gsap.fromTo(
        cells,
        {
          y: isCompact ? 14 : 22,
          opacity: 0.08,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 92%",
            end: "top 58%",
            scrub: isCompact ? 0.25 : 0.35,
            invalidateOnRefresh: true,
          },
        }
      );

      // Tamal Sen style accent bar sweep across heading line 1.
      if (highlights.length > 0) {
        gsap.fromTo(
          highlights,
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.09,
            ease: "power2.out",
            scrollTrigger: {
              trigger: grid,
              start: "top 90%",
              end: "top 58%",
              scrub: isCompact ? 0.25 : 0.35,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // Vector stroke draw animation for category icons.
      strokes.forEach((shape) => {
        try {
          const length = shape.getTotalLength();
          if (!Number.isFinite(length) || length <= 0) return;
          gsap.fromTo(
            shape,
            { strokeDasharray: length, strokeDashoffset: length },
            {
              strokeDashoffset: 0,
              duration: 0.9,
              ease: "power2.out",
              scrollTrigger: {
                trigger: shape.closest("[data-expertise-cell]") ?? grid,
                start: "top 86%",
                toggleActions: "play none none reverse",
                invalidateOnRefresh: true,
              },
            }
          );
        } catch {
          // Non-renderable geometry elements do not require dash animation.
        }
      });

      // Desktop continuity exit when advancing from Expertise toward Projects.
      if (!isCompact) {
        gsap.fromTo(
          stage,
          { opacity: 1, y: 0 },
          {
            opacity: 0.16,
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: "#skills",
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
  }, [reducedMotion, isCompact]);

  return (
    <ChapterSection
      id="skills"
      chapterIndex={2}
      ariaLabel="03 Technical Expertise"
      className="mx-auto flex min-h-[84dvh] w-full max-w-[1440px] items-center px-5 pt-16 pb-20 sm:min-h-[88dvh] sm:px-8 sm:pt-18 sm:pb-22 lg:px-12 lg:pt-16 lg:pb-24"
    >
      <div ref={stageRef} className="w-full will-change-[transform,opacity]">
        {/* Section header inspired by Tamal Sen centered title hierarchy */}
        <div className="mb-6 flex flex-col items-start text-left sm:mb-7 md:items-center md:text-center">
          <div className="mb-2.5 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
              {eyebrow}
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px w-6 bg-hairline-strong md:inline-block"
            />
          </div>

          <MaskedTextReveal
            lines={[title]}
            as="h2"
            scrub={0.28}
            start="top 92%"
            end="top 66%"
            className="font-display text-[clamp(2rem,4.3vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
          />

          <p className="mt-2 max-w-xl text-sm leading-[1.6] text-ink-secondary sm:text-[15px]">
            {subtitle}
          </p>
        </div>

        {/* 2x2 crisp 1px bordered architectural matrix (single column on mobile) */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 border border-hairline-strong bg-canvas/40 backdrop-blur-[2px] md:grid-cols-2"
        >
          {categories.map((category, index) => {
            // Apply clean 1px interior dividers without doubling shared edges or conflicting breakpoints.
            const borderPositionClasses = [
              index < 2 ? "border-b border-hairline-strong" : "",
              index === 2 ? "max-md:border-b max-md:border-hairline-strong" : "",
              index % 2 === 0 ? "md:border-r md:border-hairline-strong" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <article
                key={category.id}
                data-expertise-cell
                className={`group relative flex flex-col justify-between p-5 transition-colors duration-500 hover:bg-surface/45 sm:p-6 ${borderPositionClasses}`}
              >
                {/* Hover top trace bar */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 left-0 h-px origin-left scale-x-0 bg-ink/55 transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                <div>
                  {/* Index header row */}
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted transition-colors duration-300 group-hover:text-ink-secondary">
                      {category.index}. Domain
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-hairline-strong transition-colors duration-300 group-hover:bg-signal"
                    />
                  </div>

                  {/* Icon + 2-line accented category title matching Tamal Sen composition */}
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="mt-0.5 shrink-0 text-ink-secondary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-ink">
                      <ExpertiseIcon kind={category.icon} />
                    </div>

                    <h3 className="font-display text-lg font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-xl lg:text-[21px]">
                      <span className="sr-only">
                        {category.index}. {category.fullTitle}
                      </span>
                      <span aria-hidden="true" className="relative inline-block">
                        <span className="relative z-10">
                          {category.titleLine1}
                        </span>
                        <span
                          data-expertise-highlight
                          className="absolute right-[-3px] bottom-[0.1em] left-[-3px] z-0 h-[0.36em] origin-left bg-signal/25 transition-colors duration-300 group-hover:bg-signal/40"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 block text-ink-secondary transition-colors duration-300 group-hover:text-ink"
                      >
                        {category.titleLine2}
                      </span>
                    </h3>
                  </div>

                  {/* Editorial code-tag framing with crisp vertical left rule */}
                  <div className="mt-3.5">
                    <span
                      aria-hidden="true"
                      className="block font-mono text-[11px] tracking-[0.04em] text-ink-muted/60 select-none"
                    >
                      {"<h3>"}
                    </span>
                    <div className="my-1 ml-2 border-l border-hairline-strong pl-4 transition-colors duration-300 group-hover:border-ink/40">
                      <p className="text-[13.5px] leading-[1.6] text-ink-secondary sm:text-sm">
                        {category.description}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="block font-mono text-[11px] tracking-[0.04em] text-ink-muted/60 select-none"
                    >
                      {"</h3>"}
                    </span>
                  </div>
                </div>

                {/* Curated inline technical focus list (text-only monospace, no percentages) */}
                <ul
                  aria-label={`${category.fullTitle} focus areas`}
                  className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-hairline pt-2.5 font-mono text-[10.5px] tracking-[0.05em] text-ink-muted"
                >
                  {category.focusTags.map((tag, tagIdx) => (
                    <li
                      key={tag}
                      className="inline-flex items-center gap-3 transition-colors duration-300 group-hover:text-ink-secondary"
                    >
                      <span>{tag}</span>
                      {tagIdx < category.focusTags.length - 1 && (
                        <span aria-hidden="true" className="text-ink-muted/45">
                          /
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </ChapterSection>
  );
}
