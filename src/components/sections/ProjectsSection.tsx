"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterSection } from "@/components/animation/ChapterSection";
import {
  PROJECT_CATALOG,
  SELECTED_WORK_SECTION_CONFIG,
  type ProjectEntryConfig,
} from "@/config/projects";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.51 2.86 8.33 6.84 9.68.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.85c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.22C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

function MonitorPlaceholderIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 text-signal/75"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <line x1="8" y1="20" x2="16" y2="20" />
      <line x1="12" y1="16" x2="12" y2="20" />
    </svg>
  );
}

function ProjectCard({
  project,
  enableTilt,
  reducedMotion,
}: {
  project: ProjectEntryConfig;
  enableTilt: boolean;
  reducedMotion: boolean;
}) {
  const [showDashboard, setShowDashboard] = useState(false);

  const primaryImg = project.landingImage ?? project.screenshots[0] ?? null;
  const secondaryImg = project.dashboardImage ?? project.screenshots[1] ?? null;
  const hasDualImages = Boolean(primaryImg && secondaryImg);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!enableTilt || reducedMotion || event.pointerType === "touch") return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty("--spot-x", `${x}px`);
    card.style.setProperty("--spot-y", `${y}px`);

    const rotateY = ((x / rect.width) - 0.5) * 4.5;
    const rotateX = ((y / rect.height) - 0.5) * -4.5;
    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`;
  };

  const handlePointerLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.transform = "";
  };

  return (
    <article
      data-project-card
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group/card relative flex flex-col overflow-hidden rounded-2xl border border-hairline-strong bg-surface/75 backdrop-blur-md transition-[transform,border-color,box-shadow,background-color] duration-300 ease-out hover:border-signal/60 hover:bg-surface/90 hover:shadow-[0_14px_34px_-14px_color-mix(in_srgb,var(--signal)_30%,transparent)]"
    >
      {/* Animated top border glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-5 left-5 z-20 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-signal/85 to-transparent transition-transform duration-500 ease-out group-hover/card:scale-x-100"
      />

      {/* Cursor-following spotlight */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
          style={{
            background:
              "radial-gradient(250px circle at var(--spot-x, 50%) var(--spot-y, 50%), color-mix(in srgb, var(--signal) 12%, transparent), transparent 72%)",
          }}
        />
      )}

      {/* 16:9 Screenshot preview stage (Landing default -> Dashboard on hover/tap) */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-hairline-strong bg-elevated/60">
        {primaryImg ? (
          <>
            <Image
              src={primaryImg.src}
              alt={primaryImg.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 340px"
              className={`object-cover transition-all duration-500 ease-out ${
                hasDualImages
                  ? showDashboard
                    ? "scale-[1.03] opacity-0"
                    : "scale-100 opacity-100 group-hover/card:scale-[1.03] group-hover/card:opacity-0"
                  : "group-hover/card:scale-[1.03]"
              }`}
            />

            {secondaryImg && (
              <Image
                src={secondaryImg.src}
                alt={secondaryImg.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 340px"
                className={`object-cover transition-all duration-500 ease-out ${
                  showDashboard
                    ? "scale-100 opacity-100"
                    : "scale-[1.03] opacity-0 group-hover/card:scale-100 group-hover/card:opacity-100"
                }`}
              />
            )}

            {/* Touch-friendly & keyboard switcher when both screenshots exist */}
            {hasDualImages && (
              <div className="absolute right-2.5 bottom-2 z-20 flex items-center gap-1.5 rounded-full border border-hairline-strong bg-canvas/85 px-2 py-1 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setShowDashboard(false)}
                  aria-label={`Show ${project.title} landing screenshot`}
                  aria-pressed={!showDashboard}
                  className={`h-2 cursor-pointer rounded-full transition-all ${
                    !showDashboard
                      ? "w-4 bg-ink"
                      : "w-2 bg-ink-muted/60 hover:bg-ink-secondary"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowDashboard(true)}
                  aria-label={`Show ${project.title} dashboard screenshot`}
                  aria-pressed={showDashboard}
                  className={`h-2 cursor-pointer rounded-full transition-all ${
                    showDashboard
                      ? "w-4 bg-signal"
                      : "w-2 bg-ink-muted/60 hover:bg-ink-secondary"
                  }`}
                />
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 text-center">
            <MonitorPlaceholderIcon />
            <span className="font-mono text-[11px] tracking-[0.06em] text-ink-secondary">
              Project Screenshot
            </span>
            <span
              aria-hidden="true"
              className="mt-0.5 flex items-center gap-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-ink-secondary/80" />
              <span className="h-1.5 w-1.5 rounded-full border border-ink-muted/70" />
            </span>
          </div>
        )}
      </div>

      {/* Compact card body: Title, one-line summary, compact stack, action links */}
      <div className="relative z-10 flex flex-1 flex-col justify-between px-3.5 pt-2.5 pb-2.5">
        <div>
          <h3 className="truncate font-display text-[15px] font-semibold leading-snug tracking-[-0.015em] text-ink">
            {project.title}
          </h3>

          <p className="mt-0.5 truncate text-[12px] leading-snug text-ink-secondary">
            {project.cardDescription}
          </p>

          <p className="mt-1 truncate font-mono text-[10.5px] font-medium tracking-[0.01em] text-signal">
            {project.cardTech.length > 0
              ? project.cardTech.join(" · ")
              : project.timelineLabel}
          </p>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2 border-t border-hairline pt-2">
          <div>
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center justify-center rounded-md p-1 text-ink-secondary transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <GithubIcon />
              </a>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                {project.category}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px]">
            {project.caseStudyPublished && (
              <Link
                href={`/projects/${project.slug}`}
                className="font-medium text-ink-secondary transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                View Details
              </Link>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink-secondary transition-colors duration-200 hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <span>Live Demo</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}

            {!project.caseStudyPublished && !project.liveUrl && (
              <span className="text-[10.5px] text-ink-muted">
                Links pending
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();
  const finePointer = useFinePointer();

  const stageRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const heading = headingRef.current;
    const grid = gridRef.current;
    if (!stage || !grid) return;

    const cards = grid.querySelectorAll<HTMLElement>("[data-project-card]");

    if (reducedMotion) {
      gsap.set([stage, heading, grid, ...cards].filter(Boolean), {
        clearProps: "transform,opacity",
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (heading) {
        gsap.fromTo(
          heading,
          { y: isCompact ? 12 : 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 95%",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          }
        );
      }

      gsap.fromTo(
        cards,
        {
          y: isCompact ? 14 : 18,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: grid,
            start: "top 95%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
          },
        }
      );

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
              start: "bottom 58%",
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
      id="projects"
      chapterIndex={3}
      ariaLabel="04 Featured Projects"
      className="mx-auto flex min-h-[76dvh] w-full max-w-[1060px] items-center px-5 pt-24 pb-20 sm:min-h-[82dvh] sm:px-8 sm:pt-24 sm:pb-24 lg:px-10 lg:pt-24 lg:pb-24"
    >
      <div ref={stageRef} className="w-full will-change-[transform,opacity]">
        {/* Simple compact heading matching editorial hierarchy */}
        <header className="mb-6 flex flex-col items-start text-left sm:mb-7 md:items-center md:text-center">
          <div className="mb-2 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
              {SELECTED_WORK_SECTION_CONFIG.eyebrow}
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px w-6 bg-hairline-strong md:inline-block"
            />
          </div>

          <h2
            ref={headingRef}
            className="font-display text-[clamp(1.9rem,3.8vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
          >
            {SELECTED_WORK_SECTION_CONFIG.heading}
          </h2>
        </header>

        {/* Responsive Bento grid: balanced centered 2-col when 2 projects, 3-col desktop / 2 tablet / 1 mobile otherwise */}
        <div
          ref={gridRef}
          className={
            PROJECT_CATALOG.length <= 2
              ? "mx-auto grid max-w-[650px] grid-cols-1 gap-5 md:grid-cols-2"
              : "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          }
        >
          {PROJECT_CATALOG.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              enableTilt={finePointer && !isCompact}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </ChapterSection>
  );
}
