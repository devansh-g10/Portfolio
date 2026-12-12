"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterSection } from "@/components/animation/ChapterSection";
import { MaskedTextReveal } from "@/components/animation/MaskedTextReveal";
import { ScrollParallax } from "@/components/animation/ScrollParallax";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import {
  getDisplayEducationEntries,
  type EducationEntryConfig,
} from "@/config/education";
import {
  JOURNEY_SECTION_CONFIG,
  getDisplayExperienceEntries,
  type ExperienceEntryConfig,
} from "@/config/experience";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function CompanyLogo({ logo }: { logo: ExperienceEntryConfig["logo"] }) {
  const [failed, setFailed] = useState(false);

  if (!logo || failed) return null;

  return (
    <div
      data-company-logo
      className="relative mt-2 h-8 w-8 overflow-hidden border border-hairline-strong bg-surface/80 p-1 will-change-transform"
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        fill
        unoptimized
        sizes="32px"
        onError={() => setFailed(true)}
        className="object-contain"
      />
    </div>
  );
}

function ExperienceMilestoneRow({ entry }: { entry: ExperienceEntryConfig }) {
  return (
    <article
      data-milestone-item
      className="group relative pl-12 sm:pl-16 will-change-transform"
    >
      {/* Sequential node anchored to vertical spine at left-5 (20px) */}
      <span
        aria-hidden="true"
        data-timeline-node
        className="absolute top-2 left-[15px] z-10 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-hairline-strong bg-canvas transition-colors duration-300"
      >
        <span className="h-1 w-1 rounded-full bg-ink-muted transition-colors duration-300 group-hover:bg-signal" />
      </span>

      <div className="grid grid-cols-1 gap-3 border-b border-hairline pb-6 transition-colors duration-300 group-hover:border-hairline-strong md:grid-cols-12 md:gap-6">
        {/* Left metadata column (Brittany Chiang date rail + optional logo) */}
        <div className="md:col-span-3">
          {entry.employmentDates && (
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              {entry.employmentDates}
            </p>
          )}
          {!entry.verified && (
            <span className="mt-1 inline-block border border-hairline px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-muted">
              Provisional
            </span>
          )}
          <CompanyLogo logo={entry.logo} />
        </div>

        {/* Right content column */}
        <div className="md:col-span-9">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-lg font-medium tracking-[-0.02em] text-ink sm:text-xl">
              {entry.designation}
              {entry.company && (
                <span className="text-ink-secondary">
                  {" · "}
                  {entry.companyUrl ? (
                    <a
                      href={entry.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                    >
                      <span>{entry.company}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    entry.company
                  )}
                </span>
              )}
            </h4>

            {entry.certificateUrl && (
              <a
                href={entry.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-secondary underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-ink"
              >
                <span>{entry.certificateLabel ?? "Credential"}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>

          {entry.responsibilities.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-sm leading-[1.68] text-ink-secondary">
              {entry.responsibilities.map((item, idx) => (
                <li key={`resp-${entry.id}-${idx}`} className="flex gap-2.5">
                  <span aria-hidden="true" className="font-mono text-xs text-ink-muted">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {entry.contributions.length > 0 && (
            <div className="mt-3 border-l border-hairline-strong pl-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Technical Contributions
              </p>
              <ul className="mt-1.5 space-y-1 text-sm leading-[1.65] text-ink-secondary">
                {entry.contributions.map((contrib, idx) => (
                  <li key={`contrib-${entry.id}-${idx}`}>{contrib}</li>
                ))}
              </ul>
            </div>
          )}

          {entry.achievements.length > 0 && (
            <ul className="mt-3 space-y-1 text-xs leading-[1.6] text-ink">
              {entry.achievements.map((achievement, idx) => (
                <li key={`ach-${entry.id}-${idx}`} className="flex gap-2">
                  <span aria-hidden="true" className="text-signal">
                    ✓
                  </span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          )}

          {entry.technologies.length > 0 && (
            <ul
              aria-label="Technologies used"
              className="mt-4 flex flex-wrap gap-2"
            >
              {entry.technologies.map((tech) => (
                <li
                  key={`${entry.id}-${tech}`}
                  className="rounded-full border border-hairline bg-surface/60 px-3 py-1 font-mono text-[10.5px] tracking-[0.06em] text-ink-secondary"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

function EducationMilestoneRow({ entry }: { entry: EducationEntryConfig }) {
  return (
    <article
      data-milestone-item
      className="group relative pl-12 sm:pl-16 will-change-transform"
    >
      {/* vCard-inspired timeline node aligned on left-5 (20px) */}
      <span
        aria-hidden="true"
        data-timeline-node
        className="absolute top-2 left-[15px] z-10 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-hairline-strong bg-canvas transition-colors duration-300"
      >
        <span className="h-1 w-1 rounded-full bg-signal transition-transform duration-300 group-hover:scale-125" />
      </span>

      <div className="border-b border-hairline pb-6 transition-colors duration-300 group-hover:border-hairline-strong">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-display text-lg font-medium tracking-[-0.02em] text-ink sm:text-xl">
            {entry.university}
          </h4>

          {entry.duration && (
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary">
              {entry.duration}
            </span>
          )}
        </div>

        <p className="mt-1.5 text-sm font-medium text-ink-secondary sm:text-base">
          {entry.degree}
        </p>

        {entry.cgpa && (
          <p className="mt-2 font-mono text-xs tracking-[0.12em] text-ink-muted">
            CGPA · {entry.cgpa}
          </p>
        )}

        {entry.achievements.length > 0 && (
          <ul className="mt-3 space-y-1.5 text-sm leading-[1.68] text-ink-secondary">
            {entry.achievements.map((item, idx) => (
              <li key={`edu-ach-${entry.id}-${idx}`} className="flex gap-2.5">
                <span aria-hidden="true" className="font-mono text-xs text-ink-muted">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function JourneySection() {
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();

  const stageRef = useRef<HTMLDivElement>(null);

  const experienceEntries = getDisplayExperienceEntries();
  const educationEntries = getDisplayEducationEntries();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const spineFills = stage.querySelectorAll<HTMLElement>(
      "[data-timeline-spine-fill]"
    );
    const items = stage.querySelectorAll<HTMLElement>("[data-milestone-item]");
    const nodes = stage.querySelectorAll<HTMLElement>("[data-timeline-node]");
    const logos = stage.querySelectorAll<HTMLElement>("[data-company-logo]");

    if (reducedMotion) {
      gsap.set([stage, ...spineFills, ...items, ...nodes, ...logos], {
        clearProps: "transform,opacity,scale,borderColor,boxShadow",
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Scroll-drawn vertical timeline strokes (forward and backward reversible).
      spineFills.forEach((fill) => {
        const container = fill.closest("[data-timeline-group]") ?? fill;
        gsap.fromTo(
          fill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top 86%",
              end: "bottom 58%",
              scrub: isCompact ? 0.2 : 0.35,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // 2. Staggered milestone reveals + sequential node dot activation.
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: isCompact ? 14 : 22, opacity: 0.08 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 96%",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          }
        );

        const node = item.querySelector<HTMLElement>("[data-timeline-node]");
        if (node) {
          gsap.fromTo(
            node,
            { scale: 0.85, borderColor: "var(--border-hairline-strong)" },
            {
              scale: 1.18,
              borderColor: "var(--accent-signal)",
              duration: 0.45,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 92%",
                toggleActions: "play none none reverse",
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });

      // 3. Company logo reveal (when verified logo exists).
      logos.forEach((logo) => {
        gsap.fromTo(
          logo,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: logo,
              start: "top 88%",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // 4. Desktop continuity exit into Chapter 06 (#achievements).
      if (!isCompact) {
        const chapterTrigger = stage.closest("[data-chapter]") ?? stage;
        gsap.fromTo(
          stage,
          { opacity: 1, y: 0 },
          {
            opacity: 0.16,
            y: -22,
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
  }, [reducedMotion, isCompact, experienceEntries.length, educationEntries.length]);

  return (
    <ChapterSection
      id="experience"
      chapterIndex={4}
      ariaLabel="04 My Journey"
      className="mx-auto flex min-h-dvh w-full max-w-[1440px] items-center px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div ref={stageRef} className="w-full will-change-[transform,opacity]">
        {/* 1. Numbered Section Label */}
        <div className="mb-4 flex items-center gap-3 sm:mb-6">
          <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
            {JOURNEY_SECTION_CONFIG.eyebrow}
          </p>
        </div>

        {/* 2. Editorial Heading */}
        <div className="max-w-5xl">
          <MaskedTextReveal
            lines={JOURNEY_SECTION_CONFIG.headingLines}
            as="h2"
            scrub={0.28}
            start="top 92%"
            end="top 62%"
            className="font-display text-[clamp(1.85rem,4.5vw,4rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-ink"
          />
        </div>

        {/* 3. Short Professional Introduction */}
        <ScrollReveal variant="fade-up" start="top 92%">
          <p className="mt-4 max-w-2xl text-sm leading-[1.7] text-ink-secondary sm:mt-5 sm:text-base">
            {JOURNEY_SECTION_CONFIG.introduction}
          </p>
        </ScrollReveal>

        {/* Dual vertical timelines (Professional Experience -> Education) */}
        <div className="mt-10 space-y-10 sm:mt-11 sm:space-y-12">
          {/* 4. Professional Experience Timeline */}
          <section
            id="experience-timeline"
            data-timeline-group
            aria-label="Professional Experience Timeline"
            className="relative"
          >
            {/* Timeline Spine Header */}
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline-strong bg-surface/75 text-ink">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="h-4.5 w-4.5"
                >
                  <rect x="3" y="7" width="18" height="13" rx="1.5" />
                  <path d="M8 7V5a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 5v2" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                  Professional Experience
                </h3>
              </div>
            </div>

            {/* Vertical connecting spine + milestones */}
            <ScrollParallax speed={isCompact ? 0 : -10}>
              <div className="relative mt-8 space-y-8">
                {/* Base hairline track aligned cleanly at left-5 (20px center of 40px emblem) */}
                <span
                  aria-hidden="true"
                  className="absolute -top-8 bottom-0 left-[19.5px] w-px bg-hairline"
                />
                <span
                  aria-hidden="true"
                  data-timeline-spine-fill
                  className="absolute -top-8 bottom-0 left-[19.5px] w-px origin-top bg-ink/70 will-change-transform"
                />

                {experienceEntries.length > 0 ? (
                  experienceEntries.map((entry) => (
                    <ExperienceMilestoneRow key={entry.id} entry={entry} />
                  ))
                ) : (
                  <article
                    data-milestone-item
                    className="group relative pl-12 sm:pl-16 will-change-transform"
                  >
                    <span
                      aria-hidden="true"
                      data-timeline-node
                      className="absolute top-2 left-[15px] z-10 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-hairline-strong bg-canvas"
                    >
                      <span className="h-1 w-1 rounded-full bg-ink-muted" />
                    </span>

                    <div className="grid grid-cols-1 gap-2 border-b border-hairline pb-6 md:grid-cols-12 md:gap-6">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted md:col-span-3">
                        Verification Pending
                      </p>
                      <div className="md:col-span-9">
                        <h4 className="font-display text-base font-medium text-ink sm:text-lg">
                          Provisional Records Withheld From Production
                        </h4>
                        <p className="mt-2 max-w-2xl text-sm leading-[1.7] text-ink-secondary">
                          Internship credentials are configured in the codebase as provisional records and are hidden from production display until verified employment dates, responsibilities, and supporting documents are supplied.
                        </p>
                      </div>
                    </div>
                  </article>
                )}
              </div>
            </ScrollParallax>
          </section>

          {/* 5. Education Timeline */}
          <section
            id="education-timeline"
            data-timeline-group
            aria-label="Education Timeline"
            className="relative"
          >
            {/* vCard-aligned Spine Header */}
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline-strong bg-surface/75 text-ink">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="h-4.5 w-4.5"
                >
                  <path d="M2 10l10-5 10 5-10 5-10-5z" />
                  <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                  Education
                </h3>
              </div>
            </div>

            <ScrollParallax speed={isCompact ? 0 : -10}>
              <div className="relative mt-8 space-y-8">
                <span
                  aria-hidden="true"
                  className="absolute -top-8 bottom-0 left-[19.5px] w-px bg-hairline"
                />
                <span
                  aria-hidden="true"
                  data-timeline-spine-fill
                  className="absolute -top-8 bottom-0 left-[19.5px] w-px origin-top bg-ink/70 will-change-transform"
                />

                {educationEntries.map((entry) => (
                  <EducationMilestoneRow key={entry.id} entry={entry} />
                ))}
              </div>
            </ScrollParallax>
          </section>
        </div>
      </div>
    </ChapterSection>
  );
}
