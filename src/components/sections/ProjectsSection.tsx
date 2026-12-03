"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterSection } from "@/components/animation/ChapterSection";
import { MaskedTextReveal } from "@/components/animation/MaskedTextReveal";
import { ScrollParallax } from "@/components/animation/ScrollParallax";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  PROJECT_CATALOG,
  SELECTED_WORK_SECTION_CONFIG,
  getFeaturedProject,
  type ProjectEntryConfig,
  type ProjectFilterOption,
} from "@/config/projects";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ProjectsSection() {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();
  const finePointerSupported = useFinePointer();

  const [activeFilter, setActiveFilter] = useState<ProjectFilterOption>("All");
  const [hoveredProject, setHoveredProject] =
    useState<ProjectEntryConfig | null>(null);
  const [expandedTouchSlug, setExpandedTouchSlug] = useState<string | null>(
    null
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const featuredVisualRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);

  const featuredProject = useMemo(() => getFeaturedProject(), []);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectFilterOption, number> = {
      All: PROJECT_CATALOG.length,
      "Web & 3D": 0,
      "AI & ML": 0,
      Systems: 0,
    };
    for (const item of PROJECT_CATALOG) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECT_CATALOG;
    return PROJECT_CATALOG.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  // Scroll-scrubbed Featured Project entrance + visual masking + section continuity exit
  useEffect(() => {
    const stage = stageRef.current;
    const featured = featuredRef.current;
    const visual = featuredVisualRef.current;
    if (!stage) return;

    if (reducedMotion) {
      gsap.set([stage, featured, visual].filter(Boolean), {
        clearProps: "transform,opacity,clipPath",
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (featured) {
        gsap.fromTo(
          featured,
          { y: isCompact ? 18 : 30, opacity: 0.1 },
          {
            y: 0,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: featured,
              start: "top 92%",
              end: "top 58%",
              scrub: isCompact ? 0.25 : 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (visual) {
        gsap.fromTo(
          visual,
          { clipPath: "inset(10% 0% 0% 0%)", scale: 1.04 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: visual,
              start: "top 90%",
              end: "top 52%",
              scrub: isCompact ? 0.25 : 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (!isCompact) {
        gsap.fromTo(
          stage,
          { opacity: 1, y: 0 },
          {
            opacity: 0.16,
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: "#projects",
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

  // Animate filtered rows cleanly on mount or filter change
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const rows = list.querySelectorAll<HTMLElement>("[data-project-row]");
    if (rows.length === 0) return;

    if (reducedMotion) {
      gsap.set(rows, { clearProps: "transform,opacity" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rows,
        { y: 14, opacity: 0.08 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.48,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, listRef);

    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
    };
  }, [activeFilter, reducedMotion]);

  // Desktop cursor-following preview controller
  useEffect(() => {
    const previewEl = previewCardRef.current;
    if (!previewEl || !finePointerSupported || isCompact || reducedMotion) {
      quickXRef.current = null;
      quickYRef.current = null;
      return;
    }

    gsap.set(previewEl, { xPercent: -50, yPercent: -50 });
    quickXRef.current = gsap.quickTo(previewEl, "x", {
      duration: 0.42,
      ease: "power3.out",
    });
    quickYRef.current = gsap.quickTo(previewEl, "y", {
      duration: 0.42,
      ease: "power3.out",
    });

    return () => {
      quickXRef.current = null;
      quickYRef.current = null;
    };
  }, [finePointerSupported, isCompact, reducedMotion]);

  const handleRowPointerEnter = (
    project: ProjectEntryConfig,
    event: React.PointerEvent<HTMLElement>
  ) => {
    if (!finePointerSupported || isCompact || reducedMotion) return;
    setHoveredProject(project);
    quickXRef.current?.(event.clientX + 24);
    quickYRef.current?.(event.clientY - 12);
  };

  const handleRowPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!finePointerSupported || isCompact || reducedMotion) return;
    quickXRef.current?.(event.clientX + 24);
    quickYRef.current?.(event.clientY - 12);
  };

  const handleRowPointerLeave = () => {
    setHoveredProject(null);
  };

  return (
    <ChapterSection
      id="projects"
      chapterIndex={3}
      ariaLabel="03 Selected Work"
      className="mx-auto flex min-h-dvh w-full max-w-[1440px] items-center px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div ref={stageRef} className="w-full will-change-[transform,opacity]">
        {/* 1. Numbered section label */}
        <div className="mb-4 flex items-center gap-3 sm:mb-6">
          <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
            {SELECTED_WORK_SECTION_CONFIG.eyebrow}
          </p>
        </div>

        {/* 2. Large editorial heading */}
        <div className="max-w-5xl">
          <MaskedTextReveal
            lines={SELECTED_WORK_SECTION_CONFIG.headingLines}
            as="h2"
            scrub={0.28}
            start="top 92%"
            end="top 62%"
            className="font-display text-[clamp(1.85rem,4.5vw,4rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-ink"
          />
        </div>

        {/* 3. Short professional introduction */}
        <p className="mt-4 max-w-2xl text-sm leading-[1.7] text-ink-secondary sm:mt-5 sm:text-base">
          {SELECTED_WORK_SECTION_CONFIG.introduction}
        </p>

        {/* 4. Featured Project Showcase (inspired by Tamal Sen featured presentation) */}
        <div
          ref={featuredRef}
          className="mt-10 grid grid-cols-1 border border-hairline-strong bg-canvas/45 backdrop-blur-[2px] will-change-[transform,opacity] sm:mt-12 lg:grid-cols-12"
        >
          {/* Left content pane */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-muted">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-signal"
                  />
                  Featured Project · {featuredProject.category}
                </span>
                <span className="border border-hairline px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                  Published Case Study
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl lg:text-[2.15rem]">
                {featuredProject.title}
              </h3>

              <p className="mt-4 text-sm leading-[1.72] text-ink-secondary sm:text-[15px]">
                {featuredProject.shortDescription}
              </p>

              {/* Verified stack summary */}
              <div className="mt-6 border-t border-hairline pt-4">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  Verified Core Stack
                </p>
                <p className="font-mono text-[11px] leading-[1.75] text-ink-secondary">
                  {featuredProject.technologies
                    .flatMap((group) => group.items)
                    .slice(0, 7)
                    .join("  /  ")}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton
                type="button"
                onClick={() => router.push(`/projects/${featuredProject.slug}`)}
                variant="primary"
                ariaLabel={`Read case study for ${featuredProject.title}`}
              >
                <span>View Case Study</span>
                <span aria-hidden="true">→</span>
              </MagneticButton>

              {featuredProject.githubUrl && (
                <MagneticButton
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  ariaLabel={`Inspect ${featuredProject.title} GitHub repository`}
                >
                  <span>GitHub Repository</span>
                  <span aria-hidden="true">↗</span>
                </MagneticButton>
              )}
            </div>
          </div>

          {/* Right visual/architectural stage */}
          <div className="relative min-h-[260px] overflow-hidden border-t border-hairline-strong sm:min-h-[320px] lg:col-span-6 lg:border-t-0 lg:border-l">
            <ScrollParallax speed={isCompact ? 0 : -16} className="h-full">
              <div
                ref={featuredVisualRef}
                className="relative flex h-full w-full flex-col justify-between bg-surface/50 p-6 will-change-transform sm:p-8 lg:p-10"
              >
                {featuredProject.screenshots[0] ? (
                  <Image
                    src={featuredProject.screenshots[0].src}
                    alt={featuredProject.screenshots[0].alt}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                ) : (
                  <>
                    {/* Verified architectural specimen frame when binary screenshot is omitted */}
                    <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        System Architecture Overview
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.16em] text-ink-secondary">
                        {featuredProject.number} / {featuredProject.timelineLabel}
                      </span>
                    </div>

                    <div className="my-6 space-y-3">
                      {featuredProject.architectureLayers.map((layer, idx) => (
                        <div
                          key={layer.layer}
                          className="grid grid-cols-12 items-baseline gap-2 border-l border-hairline-strong pl-4 py-1"
                        >
                          <span className="col-span-2 font-mono text-[10px] text-ink-muted sm:col-span-1">
                            0{idx + 1}
                          </span>
                          <div className="col-span-10 sm:col-span-11">
                            <p className="text-xs font-medium tracking-wide text-ink sm:text-sm">
                              {layer.layer}
                            </p>
                            <p className="mt-0.5 font-mono text-[10.5px] text-ink-muted">
                              {layer.module}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-hairline pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                      <span>Screenshot Asset · Not Supplied</span>
                      <Link
                        href={`/projects/${featuredProject.slug}`}
                        className="text-ink-secondary transition-colors hover:text-ink"
                      >
                        Inspect Full Spec →
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </ScrollParallax>
          </div>
        </div>

        {/* 5. Category Filter Navigation (inspired by Dennis Snellenberg /work pills) */}
        <div className="mt-12 flex flex-col justify-between gap-4 sm:mt-16 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {SELECTED_WORK_SECTION_CONFIG.filters.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex cursor-pointer items-baseline gap-1 rounded-full border px-5 py-2.5 text-xs font-medium tracking-[0.06em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:px-6 sm:py-3 ${
                    isSelected
                      ? "border-ink bg-ink text-canvas"
                      : "border-hairline-strong bg-transparent text-ink-secondary hover:border-ink/60 hover:text-ink"
                  }`}
                >
                  <span>{filter}</span>
                  <sup
                    className={`font-mono text-[9.5px] ${
                      isSelected ? "text-canvas/75" : "text-ink-muted"
                    }`}
                  >
                    {categoryCounts[filter]}
                  </sup>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
            Showing {filteredProjects.length} of {PROJECT_CATALOG.length} entries
          </p>
        </div>

        {/* 6. Minimal Editorial Project Listing (Dennis Snellenberg tabular row list) */}
        <div ref={listRef} className="mt-8 sm:mt-10">
          {/* Desktop column header strip */}
          <div className="hidden grid-cols-12 gap-4 border-b border-hairline-strong pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted md:grid">
            <span className="col-span-1">No.</span>
            <span className="col-span-5">Project</span>
            <span className="col-span-3">Category</span>
            <span className="col-span-3 text-right">Status / Access</span>
          </div>

          <ul
            aria-label="Project directory"
            className="divide-y divide-hairline border-b border-hairline-strong"
          >
            {filteredProjects.map((project) => {
              const isPublished = project.caseStudyPublished;
              const isTouchExpanded = expandedTouchSlug === project.slug;

              return (
                <li
                  key={project.slug}
                  data-project-row
                  onPointerEnter={(e) => handleRowPointerEnter(project, e)}
                  onPointerMove={handleRowPointerMove}
                  onPointerLeave={handleRowPointerLeave}
                  className="group relative transition-colors duration-300 hover:bg-surface/35"
                >
                  {isPublished ? (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="grid grid-cols-12 items-center gap-3 py-6 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-signal sm:gap-4 sm:py-8"
                    >
                      <span className="col-span-2 font-mono text-xs tabular-nums text-ink-muted md:col-span-1">
                        {project.number}
                      </span>

                      <span className="col-span-10 font-display text-xl font-medium tracking-[-0.02em] text-ink transition-transform duration-300 ease-out group-hover:translate-x-2 sm:text-2xl md:col-span-5 lg:text-[1.85rem]">
                        {project.title}
                      </span>

                      <span className="col-span-6 col-start-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary md:col-span-3 md:col-start-auto">
                        {project.category}
                      </span>

                      <span className="col-span-4 flex items-center justify-end gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink md:col-span-3">
                        <span className="hidden sm:inline">Case Study</span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline-strong transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-canvas"
                        >
                          ↗
                        </span>
                      </span>
                    </Link>
                  ) : (
                    <div>
                      <div className="grid grid-cols-12 items-center gap-3 py-6 sm:gap-4 sm:py-8">
                        <span className="col-span-2 font-mono text-xs tabular-nums text-ink-muted md:col-span-1">
                          {project.number}
                        </span>

                        <span className="col-span-10 font-display text-xl font-medium tracking-[-0.02em] text-ink-secondary transition-colors duration-300 group-hover:text-ink md:col-span-5 sm:text-2xl lg:text-[1.75rem]">
                          {project.title}
                        </span>

                        <span className="col-span-4 col-start-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted md:col-span-3 md:col-start-auto">
                          {project.category}
                        </span>

                        <span className="col-span-6 flex items-center justify-end gap-2 md:col-span-3">
                          <span className="whitespace-nowrap border border-hairline px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted sm:text-[10px]">
                            In Development
                          </span>
                          {/* Touch-friendly inline toggle on mobile/coarse pointer */}
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedTouchSlug((prev) =>
                                prev === project.slug ? null : project.slug
                              )
                            }
                            aria-expanded={isTouchExpanded}
                            aria-label={`Toggle details for ${project.title}`}
                            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline text-xs text-ink-muted transition-colors hover:border-hairline-strong hover:text-ink md:hidden"
                          >
                            {isTouchExpanded ? "−" : "+"}
                          </button>
                          <span
                            aria-hidden="true"
                            title="Case study unpublished in production"
                            className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full border border-hairline text-[11px] text-ink-muted/60 md:inline-flex"
                          >
                            ·
                          </span>
                        </span>
                      </div>

                      {/* Inline preview drawer for touch / mobile devices */}
                      {isTouchExpanded && (
                        <div className="mb-5 ml-0 border-l border-hairline-strong pl-4 md:hidden">
                          <p className="text-xs leading-[1.65] text-ink-secondary">
                            {project.shortDescription}
                          </p>
                          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                            Status: Case study unpublished until verified assets & repository links are provided.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Inline touch summary for published entries on compact/touch viewports */}
                  {isPublished && (
                    <div className="mb-5 ml-0 border-l border-hairline-strong pl-4 md:hidden">
                      <p className="text-xs leading-[1.65] text-ink-secondary">
                        {project.shortDescription}
                      </p>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink"
                      >
                        <span>Open Case Study</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Desktop cursor-following floating preview frame (disabled on touch/reduced motion) */}
      <div
        ref={previewCardRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-30 hidden w-80 overflow-hidden border border-hairline-strong bg-canvas/95 p-5 shadow-none backdrop-blur-xl transition-opacity duration-250 md:block ${
          hoveredProject && finePointerSupported && !reducedMotion
            ? "opacity-100"
            : "opacity-0"
        }`}
      >
        {hoveredProject && (
          <div>
            {hoveredProject.screenshots[0] ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline">
                <Image
                  src={hoveredProject.screenshots[0].src}
                  alt={hoveredProject.screenshots[0].alt}
                  fill
                  unoptimized
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="border border-hairline bg-surface/60 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  <span>{hoveredProject.number}</span>
                  <span>
                    {hoveredProject.caseStudyPublished
                      ? "Published"
                      : "In Development"}
                  </span>
                </div>
                <p className="mt-3 font-display text-base font-medium text-ink">
                  {hoveredProject.title}
                </p>
                <p className="mt-2 text-xs leading-[1.6] text-ink-secondary line-clamp-3">
                  {hoveredProject.shortDescription}
                </p>
              </div>
            )}

            <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              <span>{hoveredProject.category}</span>
              <span>
                {hoveredProject.caseStudyPublished
                  ? "View Case Study ↗"
                  : "Media Pending"}
              </span>
            </div>
          </div>
        )}
      </div>
    </ChapterSection>
  );
}
