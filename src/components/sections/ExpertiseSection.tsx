"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterSection } from "@/components/animation/ChapterSection";
import { MaskedTextReveal } from "@/components/animation/MaskedTextReveal";
import {
  CategoryOutlineIcon,
  SkillLogo,
} from "@/components/sections/SkillLogos";
import { TECHNICAL_EXPERTISE_CONFIG } from "@/config/expertise";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ExpertiseSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();

  const { eyebrow, title, subtitle, categories } = TECHNICAL_EXPERTISE_CONFIG;

  useEffect(() => {
    const stage = stageRef.current;
    const grid = gridRef.current;
    if (!stage || !grid) return;

    const cards = grid.querySelectorAll<HTMLElement>("[data-skill-card]");

    if (reducedMotion) {
      gsap.set([stage, grid, ...cards], {
        clearProps: "transform,opacity",
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Staggered Bento grid entrance: triggers cleanly across all cards so the full 2x4 matrix settles visible at once.
      gsap.fromTo(
        cards,
        {
          y: isCompact ? 16 : 22,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.055,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 92%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
          },
        }
      );

      // Desktop continuity exit when scrolling from Skills toward Projects.
      if (!isCompact) {
        const chapterTrigger = stage.closest("[data-chapter]") ?? stage;
        gsap.fromTo(
          stage,
          { opacity: 1, y: 0 },
          {
            opacity: 0.16,
            y: -24,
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
  }, [reducedMotion, isCompact]);

  const handleCardPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType === "touch") return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <ChapterSection
      id="skills"
      chapterIndex={2}
      ariaLabel="03 Technical Skills"
      className="mx-auto flex w-full max-w-[1440px] items-center px-5 pt-24 pb-20 sm:px-8 sm:pt-26 sm:pb-24 lg:px-12 lg:pt-24 lg:pb-24"
    >
      <div ref={stageRef} className="w-full will-change-[transform,opacity]">
        {/* Recruiter-first centered header */}
        <header className="mb-6 flex flex-col items-start text-left sm:mb-7 md:items-center md:text-center">
          <div className="mb-2 flex items-center gap-3">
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
            scrub={0.25}
            start="top 92%"
            end="top 66%"
            className="font-display text-[clamp(1.95rem,4vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
          />

          <p className="mt-2 max-w-xl text-sm leading-[1.55] text-ink-secondary sm:text-[15px]">
            {subtitle}
          </p>
        </header>

        {/* 2-column Bento grid on tablet/desktop, 1-column stack on mobile */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2"
        >
          {categories.map((category) => (
            <article
              key={category.id}
              data-skill-card
              onPointerMove={handleCardPointerMove}
              className={`group relative overflow-hidden rounded-2xl border p-4 backdrop-blur-md transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 sm:p-5 ${
                category.priority
                  ? "border-signal/40 bg-surface/75 hover:border-signal/70 hover:bg-surface/90"
                  : "border-hairline-strong bg-surface/70 hover:border-signal/50 hover:bg-surface/88"
              }`}
            >
              {/* Animated top border highlight sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-6 left-6 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-signal/80 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />

              {/* Subtle pointer radial spotlight */}
              {!reducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), color-mix(in srgb, var(--signal) 11%, transparent), transparent 72%)",
                  }}
                />
              )}

              <div className="relative z-10">
                {/* Category header: crisp outline icon + bold title */}
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-hairline-strong bg-elevated/90 text-signal transition-colors duration-300 group-hover:border-signal/50 group-hover:bg-signal/10">
                    <CategoryOutlineIcon kind={category.icon} className="h-4 w-4" />
                  </span>

                  <h3 className="font-display text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-[18px]">
                    {category.title}
                  </h3>
                </div>

                {/* Scannable verified technology pills with official logos */}
                <ul
                  aria-label={`${category.title} skills`}
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {category.skills.map((skill) => (
                    <li
                      key={skill.id}
                      data-skill-pill
                      className={`inline-flex items-center gap-2 rounded-lg border bg-elevated/90 px-2.5 py-1.5 text-[12.5px] font-medium leading-none tracking-[-0.005em] text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-elevated ${
                        skill.featured
                          ? "border-signal/45 hover:border-signal/80"
                          : "border-hairline-strong hover:border-signal/55"
                      }`}
                    >
                      <SkillLogo logo={skill.logo} />
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </ChapterSection>
  );
}
