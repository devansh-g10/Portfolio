"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MaskedTextReveal } from "@/components/animation/MaskedTextReveal";
import { ScrollParallax } from "@/components/animation/ScrollParallax";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { ProjectEntryConfig } from "@/config/projects";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ProjectCaseStudyProps {
  project: ProjectEntryConfig;
  previousProject: ProjectEntryConfig | null;
  nextProject: ProjectEntryConfig | null;
}

export function ProjectCaseStudy({
  project,
  previousProject,
  nextProject,
}: ProjectCaseStudyProps) {
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();

  const rootRef = useRef<HTMLElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const media = heroMediaRef.current;
    if (!root) return;

    if (reducedMotion) {
      gsap.set([root, media].filter(Boolean), {
        clearProps: "transform,opacity,clipPath",
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root,
        { opacity: 0.08, y: isCompact ? 12 : 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (media) {
        gsap.fromTo(
          media,
          { clipPath: "inset(8% 0% 0% 0%)", scale: 1.03 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 0.85,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, isCompact]);

  const isPublished = project.caseStudyPublished;

  return (
    <main
      ref={rootRef}
      className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-28 pb-24 sm:px-8 sm:pt-32 lg:px-12 lg:pb-32"
    >
      {/* Breadcrumb & back navigation */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-ink-secondary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
        >
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-x-1"
          >
            ←
          </span>
          <span>Back to Selected Work</span>
        </Link>

        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          <span>Project {project.number}</span>
          <span aria-hidden="true">/</span>
          <span>{project.category}</span>
        </div>
      </div>

      {/* Development warning banner when previewing unpublished entry in dev */}
      {!isPublished && (
        <div className="mb-8 border border-hairline-strong bg-surface/60 px-5 py-4 font-mono text-xs text-ink-secondary">
          IN DEVELOPMENT PREVIEW — This case study is hidden from production routing until verified repository links, documentation, and benchmark evidence are supplied.
        </div>
      )}

      {/* Large Project Title */}
      <header className="max-w-5xl">
        <div className="mb-4 flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
            {project.category} · {isPublished ? "Published Case Study" : "In Development"}
          </span>
        </div>

        <MaskedTextReveal
          lines={[project.title]}
          as="h1"
          scrub={false}
          start="top 98%"
          className="font-display text-[clamp(2.25rem,5.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink"
        />

        <p className="mt-6 max-w-3xl text-base leading-[1.72] text-ink-secondary sm:text-lg">
          {project.shortDescription}
        </p>
      </header>

      {/* Metadata strip */}
      <dl className="mt-10 grid grid-cols-1 divide-y divide-hairline border-y border-hairline-strong sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
        <div className="py-4 sm:border-b sm:border-r sm:border-hairline sm:pr-6 lg:border-b-0">
          <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
            Category
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-ink">
            {project.category}
          </dd>
        </div>
        <div className="py-4 sm:border-b sm:border-hairline sm:px-6 lg:border-b-0 lg:border-r">
          <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
            Development Status
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-ink">
            {isPublished ? "Published" : "In Development"} ({project.timelineLabel})
          </dd>
        </div>
        <div className="py-4 sm:border-r sm:border-hairline sm:pr-6 lg:px-6">
          <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
            Source Repository
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-ink">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-hairline-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                <span>GitHub Repository</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="text-ink-muted">Not Supplied</span>
            )}
          </dd>
        </div>
        <div className="py-4 sm:pl-6">
          <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
            Live Deployment
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-ink">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-hairline-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                <span>Open Live Demo</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="text-ink-muted">Local Preview Only / Pending</span>
            )}
          </dd>
        </div>
      </dl>

      {/* Hero Screenshot or Video (or honest Architectural Specimen when none exists) */}
      <div className="mt-12 sm:mt-16">
        <ScrollParallax speed={isCompact ? 0 : -14}>
          <div
            ref={heroMediaRef}
            className="relative overflow-hidden border border-hairline-strong bg-surface/55 backdrop-blur-sm will-change-transform"
          >
            {project.demoVideoUrl ? (
              <video
                src={project.demoVideoUrl}
                controls
                playsInline
                preload="metadata"
                className="aspect-[16/9] w-full object-cover"
              />
            ) : project.screenshots[0] ? (
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={project.screenshots[0].src}
                  alt={project.screenshots[0].alt}
                  fill
                  unoptimized
                  priority
                  sizes="(max-width: 1440px) 100vw, 1344px"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="p-6 sm:p-10 lg:p-14">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-muted">
                    Verified Architectural Specification · No Binary Screenshot Asset Configured
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-secondary">
                    {project.slug}
                  </span>
                </div>

                {project.architectureLayers.length > 0 ? (
                  <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {project.architectureLayers.map((layer, index) => (
                      <div
                        key={layer.layer}
                        className="border-l border-hairline-strong pl-5 py-1"
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                          0{index + 1} · Layer
                        </span>
                        <h2 className="mt-1 font-display text-lg font-medium text-ink">
                          {layer.layer}
                        </h2>
                        <p className="mt-1 font-mono text-[11px] text-ink-muted">
                          {layer.module}
                        </p>
                        <p className="mt-2.5 text-sm leading-[1.68] text-ink-secondary">
                          {layer.responsibility}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-8 text-sm text-ink-muted">
                    Media screenshots and interactive demo recordings are not yet attached to this candidate entry.
                  </p>
                )}
              </div>
            )}
          </div>
        </ScrollParallax>
      </div>

      {/* Problem Statement & Proposed Solution */}
      <ScrollReveal variant="fade-up" className="mt-16 grid grid-cols-1 gap-10 border-t border-hairline pt-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            01 / Problem Statement
          </h2>
          <p className="mt-4 text-base leading-[1.75] text-ink">
            {project.problemStatement}
          </p>
        </div>

        <div className="lg:col-span-6">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            02 / Proposed Solution
          </h2>
          <p className="mt-4 text-base leading-[1.75] text-ink-secondary">
            {project.proposedSolution}
          </p>
        </div>
      </ScrollReveal>

      {/* My Technical Contributions & Technology Stack */}
      <ScrollReveal variant="fade-up" className="mt-16 grid grid-cols-1 gap-12 border-t border-hairline pt-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            03 / My Technical Contributions
          </h2>
          <ul className="mt-5 divide-y divide-hairline border-t border-hairline">
            {project.contributions.map((contribution, index) => (
              <li
                key={`contrib-${index}`}
                className="flex items-start gap-4 py-4"
              >
                <span className="mt-0.5 font-mono text-xs text-ink-muted">
                  0{index + 1}
                </span>
                <p className="text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                  {contribution}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            04 / Technology Stack
          </h2>
          <div className="mt-5 space-y-5 border-t border-hairline pt-5">
            {project.technologies.map((techGroup) => (
              <div key={techGroup.group}>
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                  {techGroup.group}
                </h3>
                <p className="mt-2 font-sans text-sm leading-[1.7] text-ink">
                  {techGroup.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* System Architecture & Implementation Details */}
      <ScrollReveal variant="fade-up" className="mt-16 grid grid-cols-1 gap-12 border-t border-hairline pt-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            05 / System Architecture
          </h2>
          {project.architectureLayers.length > 0 ? (
            <dl className="mt-5 divide-y divide-hairline border-t border-hairline">
              {project.architectureLayers.map((layer) => (
                <div key={layer.module} className="py-4">
                  <dt className="text-sm font-medium text-ink">
                    {layer.layer}
                  </dt>
                  <dd className="mt-0.5 font-mono text-[11px] text-ink-muted">
                    {layer.module}
                  </dd>
                  <dd className="mt-2 text-sm leading-[1.68] text-ink-secondary">
                    {layer.responsibility}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-4 text-sm text-ink-muted">
              System architecture breakdown pending verification.
            </p>
          )}
        </div>

        <div className="lg:col-span-6">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            06 / Implementation Details
          </h2>
          <ul className="mt-5 space-y-4 border-t border-hairline pt-5">
            {project.implementationDetails.map((detail, index) => (
              <li
                key={`impl-${index}`}
                className="border-l border-hairline-strong pl-4 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]"
              >
                {detail}
              </li>
            ))}
          </ul>

          {project.mlDetails && (
            <div className="mt-8 border border-hairline bg-surface/40 p-5">
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                ML Models & Datasets
              </h3>
              <p className="mt-2 text-sm text-ink">
                Models: {project.mlDetails.models.join(", ")}
              </p>
              <p className="mt-1 text-sm text-ink-secondary">
                Datasets: {project.mlDetails.datasets.join(", ")}
              </p>
              <p className="mt-2 text-xs text-ink-muted">
                {project.mlDetails.notes}
              </p>
            </div>
          )}
        </div>
      </ScrollReveal>

      {/* Verified Results & Honest Limitations */}
      <ScrollReveal variant="fade-up" className="mt-16 grid grid-cols-1 border border-hairline-strong md:grid-cols-2">
        <div className="border-b border-hairline-strong p-6 sm:p-8 md:border-b-0 md:border-r">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            07 / Verified Results
          </h2>
          {project.verifiedResults.length > 0 ? (
            <ul className="mt-5 space-y-3">
              {project.verifiedResults.map((result, idx) => (
                <li
                  key={`res-${idx}`}
                  className="flex items-start gap-3 text-sm leading-[1.68] text-ink"
                >
                  <span aria-hidden="true" className="mt-1 text-signal">
                    ✓
                  </span>
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-ink-muted">
              No verified quantitative benchmarks published yet.
            </p>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            08 / Limitations & Open Scope
          </h2>
          <ul className="mt-5 space-y-3">
            {project.limitations.map((limitation, idx) => (
              <li
                key={`lim-${idx}`}
                className="flex items-start gap-3 text-sm leading-[1.68] text-ink-secondary"
              >
                <span aria-hidden="true" className="mt-1 font-mono text-xs text-ink-muted">
                  —
                </span>
                <span>{limitation}</span>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>

      {/* Action links row */}
      {(project.githubUrl || project.liveUrl) && (
        <div className="mt-12 flex flex-wrap items-center gap-3">
          {project.githubUrl && (
            <MagneticButton
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              ariaLabel={`Open ${project.title} GitHub repository`}
            >
              <span>Inspect Repository</span>
              <span aria-hidden="true">↗</span>
            </MagneticButton>
          )}

          {project.liveUrl && (
            <MagneticButton
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              ariaLabel={`Open ${project.title} live deployment`}
            >
              <span>Open Live Site</span>
              <span aria-hidden="true">↗</span>
            </MagneticButton>
          )}
        </div>
      )}

      {/* Previous & Next Project Navigation */}
      <nav
        aria-label="Case study pagination"
        className="mt-20 grid grid-cols-1 gap-6 border-t border-hairline-strong pt-8 sm:grid-cols-2"
      >
        <div>
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="group inline-flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                ← Previous Case Study
              </span>
              <span className="mt-2 font-display text-xl font-medium text-ink transition-transform duration-300 group-hover:-translate-x-1">
                {previousProject.title}
              </span>
            </Link>
          ) : (
            <Link
              href="/#projects"
              className="group inline-flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                ← Directory
              </span>
              <span className="mt-2 font-display text-lg font-medium text-ink-secondary transition-colors group-hover:text-ink">
                Selected Work Index
              </span>
            </Link>
          )}
        </div>

        <div className="sm:text-right">
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group inline-flex flex-col sm:items-end focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Next Case Study →
              </span>
              <span className="mt-2 font-display text-xl font-medium text-ink transition-transform duration-300 group-hover:translate-x-1">
                {nextProject.title}
              </span>
            </Link>
          ) : (
            <Link
              href="/#projects"
              className="group inline-flex flex-col sm:items-end focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Published Archive Complete
              </span>
              <span className="mt-2 font-display text-lg font-medium text-ink-secondary transition-colors group-hover:text-ink">
                Return to Portfolio →
              </span>
            </Link>
          )}
        </div>
      </nav>
    </main>
  );
}
