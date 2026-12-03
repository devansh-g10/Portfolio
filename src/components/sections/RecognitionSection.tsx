"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterSection } from "@/components/animation/ChapterSection";
import { MaskedTextReveal } from "@/components/animation/MaskedTextReveal";
import { ScrollParallax } from "@/components/animation/ScrollParallax";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { CertificateMarquee } from "@/components/recognition/CertificateMarquee";
import { RecognitionViewer } from "@/components/recognition/RecognitionViewer";
import {
  RECOGNITION_SECTION_CONFIG,
  getAvailableCertificationCategories,
  getPublishedCertifications,
  getPublishedHackathons,
  type RecognitionFilterCategory,
  type ViewerDocument,
} from "@/config/recognition";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { scrollToChapter } from "@/lib/scroll/scrollStore";

export function RecognitionSection() {
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();

  const [activeCategory, setActiveCategory] =
    useState<RecognitionFilterCategory>("All");
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [returnFocusEl, setReturnFocusEl] = useState<HTMLElement | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const bentoRef = useRef<HTMLDivElement>(null);

  const hackathons = useMemo(() => getPublishedHackathons(), []);
  const certifications = useMemo(() => getPublishedCertifications(), []);
  const categories = useMemo(() => getAvailableCertificationCategories(), []);

  const featuredHackathon = useMemo(
    () => hackathons.find((h) => h.featured) ?? hackathons[0] ?? null,
    [hackathons]
  );
  const supportingHackathons = useMemo(
    () => hackathons.filter((h) => h.id !== featuredHackathon?.id),
    [hackathons, featuredHackathon]
  );

  const categoryCounts = useMemo(() => {
    const map: Record<RecognitionFilterCategory, number> = {
      All: certifications.length,
      "AI / ML": 0,
      Development: 0,
      Internships: 0,
      Hackathons: 0,
    };
    for (const cert of certifications) {
      map[cert.category] += 1;
    }
    return map;
  }, [certifications]);

  const filteredCerts = useMemo(() => {
    if (activeCategory === "All") return certifications;
    return certifications.filter((c) => c.category === activeCategory);
  }, [certifications, activeCategory]);

  // Unified ordered document list for lightbox Next/Prev browsing across Hackathons + Certificates
  const viewerDocuments = useMemo<readonly ViewerDocument[]>(() => {
    const hackathonDocs: ViewerDocument[] = hackathons.map((item) => ({
      id: `hack-${item.id}`,
      title: item.eventName,
      subtitle: `${item.organizer} · ${item.role}`,
      date: item.date,
      statusBadge: item.statusLabel,
      imageSrc: item.imageSrc,
      imageAlt: item.imageAlt,
      width: item.width,
      height: item.height,
      pdfSrc: null,
      verifyUrl: null,
    }));

    const certDocs: ViewerDocument[] = filteredCerts.map((cert) => ({
      id: `cert-${cert.id}`,
      title: cert.title,
      subtitle: cert.issuer,
      date: cert.issueDate,
      statusBadge: cert.category,
      imageSrc: cert.previewSrc,
      imageAlt: `${cert.title} certificate from ${cert.issuer}`,
      width: cert.width,
      height: cert.height,
      pdfSrc: cert.pdfSrc,
      verifyUrl: cert.verifyUrl,
    }));

    return [...hackathonDocs, ...certDocs];
  }, [hackathons, filteredCerts]);

  const openDocumentById = useCallback(
    (docId: string, triggerEl: HTMLElement | null) => {
      const idx = viewerDocuments.findIndex((doc) => doc.id === docId);
      if (idx === -1) return;
      setReturnFocusEl(triggerEl);
      setViewerIndex(idx);
    },
    [viewerDocuments]
  );

  // Scroll-synchronized Bento and gallery reveal choreography
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const bentoTiles = stage.querySelectorAll<HTMLElement>("[data-bento-tile]");
    const bentoImages = stage.querySelectorAll<HTMLElement>("[data-bento-media]");

    if (reducedMotion) {
      gsap.set([stage, ...bentoTiles, ...bentoImages], {
        clearProps: "transform,opacity,clipPath",
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (bentoTiles.length > 0 && bentoRef.current) {
        gsap.fromTo(
          bentoTiles,
          { y: isCompact ? 16 : 24, opacity: 0.08 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.07,
            duration: 0.68,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bentoRef.current,
              start: "top 92%",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          }
        );
      }

      bentoImages.forEach((media) => {
        gsap.fromTo(
          media,
          { clipPath: "inset(8% 0% 0% 0%)", scale: 1.03 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: media,
              start: "top 92%",
              end: "top 58%",
              scrub: isCompact ? 0.2 : 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, stageRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, isCompact, hackathons.length]);

  return (
    <ChapterSection
      id="achievements"
      chapterIndex={5}
      ariaLabel="05 Recognition"
      className="mx-auto flex min-h-dvh w-full max-w-[1440px] items-center px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div ref={stageRef} className="w-full">
        {/* 1. Numbered section label */}
        <div className="mb-4 flex items-center gap-3 sm:mb-6">
          <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
            {RECOGNITION_SECTION_CONFIG.eyebrow}
          </p>
        </div>

        {/* 2. Editorial heading */}
        <div className="max-w-5xl">
          <MaskedTextReveal
            lines={RECOGNITION_SECTION_CONFIG.headingLines}
            as="h2"
            scrub={0.28}
            start="top 92%"
            end="top 62%"
            className="font-display text-[clamp(1.85rem,4.5vw,4rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-ink"
          />
        </div>

        {/* 3. Supporting text */}
        <ScrollReveal variant="fade-up" start="top 94%">
          <p className="mt-4 max-w-2xl text-sm leading-[1.7] text-ink-secondary sm:mt-5 sm:text-base">
            {RECOGNITION_SECTION_CONFIG.supportingText}
          </p>
        </ScrollReveal>

        {/* 4. Hackathons & Achievements Bento Gallery */}
        {hackathons.length > 0 && (
          <section
            id="hackathons-gallery"
            ref={bentoRef}
            aria-label="Hackathons and Achievements Gallery"
            className="mt-12 sm:mt-16"
          >
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-hairline pb-3">
              <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-ink sm:text-xl">
                Hackathons &amp; Competitive Challenges
              </h3>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                Verified Event Records
              </span>
            </div>

            {/* Featured Hackathon Bento Hero Row */}
            {featuredHackathon && (
              <article
                data-bento-tile
                className="group grid grid-cols-1 border border-hairline-strong bg-canvas/45 transition-colors duration-400 hover:border-ink/45 lg:grid-cols-12"
              >
                <div className="relative overflow-hidden border-b border-hairline-strong bg-surface/50 lg:col-span-7 lg:border-r lg:border-b-0">
                  <ScrollParallax speed={isCompact ? 0 : -10} className="h-full">
                    <button
                      type="button"
                      onClick={(e) =>
                        openDocumentById(
                          `hack-${featuredHackathon.id}`,
                          e.currentTarget
                        )
                      }
                      aria-label={`Inspect photo for ${featuredHackathon.eventName}`}
                      className="block h-full w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-signal"
                    >
                      <div
                        data-bento-media
                        style={{
                          aspectRatio: `${featuredHackathon.width} / ${featuredHackathon.height}`,
                        }}
                        className="relative w-full overflow-hidden will-change-transform"
                      >
                        <Image
                          src={featuredHackathon.imageSrc}
                          alt={featuredHackathon.imageAlt}
                          width={featuredHackathon.width}
                          height={featuredHackathon.height}
                          unoptimized
                          loading="lazy"
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                        />
                      </div>
                    </button>
                  </ScrollParallax>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-signal"
                        />
                        Featured Hackathon
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">
                        {featuredHackathon.date}
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                      {featuredHackathon.eventName}
                    </h4>

                    <p className="mt-2 font-mono text-xs text-ink-secondary">
                      {featuredHackathon.organizer}
                    </p>

                    <dl className="mt-6 space-y-3 border-t border-hairline pt-4 text-xs">
                      <div className="flex justify-between gap-4">
                        <dt className="font-mono uppercase tracking-[0.16em] text-ink-muted">
                          Role / Team
                        </dt>
                        <dd className="text-right font-medium text-ink">
                          {featuredHackathon.role}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="font-mono uppercase tracking-[0.16em] text-ink-muted">
                          Standing
                        </dt>
                        <dd className="text-right font-medium text-ink-secondary">
                          {featuredHackathon.statusLabel}
                        </dd>
                      </div>
                      {featuredHackathon.certificateNote && (
                        <div className="flex justify-between gap-4">
                          <dt className="font-mono uppercase tracking-[0.16em] text-ink-muted">
                            Credential
                          </dt>
                          <dd className="text-right font-mono text-[11px] text-ink-secondary">
                            {featuredHackathon.certificateNote}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={(e) =>
                        openDocumentById(
                          `hack-${featuredHackathon.id}`,
                          e.currentTarget
                        )
                      }
                      className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-ink bg-ink px-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-canvas transition-opacity hover:opacity-90"
                    >
                      <span>View Photograph</span>
                      <span aria-hidden="true">↗</span>
                    </button>

                    {featuredHackathon.certificateImageSrc && (
                      <button
                        type="button"
                        onClick={(e) =>
                          openDocumentById(
                            "cert-hackindia-participation-cert",
                            e.currentTarget
                          )
                        }
                        className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-hairline-strong bg-surface px-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
                      >
                        <span>Certificate</span>
                        <span aria-hidden="true">↗</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            )}

            {/* Smaller supporting Bento tiles below */}
            {supportingHackathons.length > 0 && (
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {supportingHackathons.map((item) => (
                  <article
                    key={item.id}
                    data-bento-tile
                    className="group flex flex-col justify-between border border-hairline-strong bg-canvas/45 transition-colors duration-300 hover:border-ink/45"
                  >
                    <button
                      type="button"
                      onClick={(e) =>
                        openDocumentById(`hack-${item.id}`, e.currentTarget)
                      }
                      aria-label={`Inspect ${item.eventName}`}
                      className="flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden border-b border-hairline bg-surface/50 p-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-signal"
                    >
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        width={item.width}
                        height={item.height}
                        unoptimized
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="max-h-full w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          {item.date} · {item.organizer}
                        </p>
                        <h4 className="mt-1.5 font-display text-sm font-medium leading-snug text-ink sm:text-[15px]">
                          {item.eventName}
                        </h4>
                        <p className="mt-1.5 text-xs text-ink-secondary">
                          {item.statusLabel}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-muted">
                        <span>{item.role}</span>
                        <button
                          type="button"
                          onClick={(e) =>
                            openDocumentById(`hack-${item.id}`, e.currentTarget)
                          }
                          className="cursor-pointer text-ink-secondary transition-colors hover:text-ink"
                        >
                          Zoom ↗
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 5. Certifications Gallery */}
        {certifications.length > 0 && (
          <section
            id="certifications-gallery"
            aria-label="Certifications Gallery"
            className="mt-16 sm:mt-20"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-ink sm:text-xl">
                  Certifications &amp; Credentials
                </h3>
                <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                  Original Aspect-Preserved Records · Non-Cropped Display
                </p>
              </div>

              {/* Category filter pills (hides empty categories such as Internships when count === 0) */}
              <div
                role="tablist"
                aria-label="Filter certificates by category"
                className="flex flex-wrap items-center gap-2"
              >
                {categories.map((cat) => {
                  const selected = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCategory(cat)}
                      className={`inline-flex cursor-pointer items-baseline gap-1 rounded-full border px-4 py-2 text-xs font-medium tracking-[0.05em] transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                        selected
                          ? "border-ink bg-ink text-canvas"
                          : "border-hairline-strong bg-transparent text-ink-secondary hover:border-ink/60 hover:text-ink"
                      }`}
                    >
                      <span>{cat}</span>
                      <sup
                        className={`font-mono text-[9.5px] ${
                          selected ? "text-canvas/75" : "text-ink-muted"
                        }`}
                      >
                        {categoryCounts[cat]}
                      </sup>
                    </button>
                  );
                })}
              </div>
            </div>

            <CertificateMarquee certificates={filteredCerts} viewerOpen={viewerIndex !== null} onOpen={openDocumentById} />
          </section>
        )}
        <div className="mt-20 flex flex-col items-center gap-6 border-t border-hairline pt-12 text-center">
          <button
            type="button"
            onClick={() => scrollToChapter("zenith", 0)}
            className="inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-full border border-hairline-strong bg-surface px-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink backdrop-blur-md transition-colors duration-200 hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>

      {/* 6. Fullscreen Interactive Document Viewer */}
      <RecognitionViewer
        documents={viewerDocuments}
        activeIndex={viewerIndex}
        onClose={() => setViewerIndex(null)}
        onNavigate={setViewerIndex}
        returnFocusElement={returnFocusEl}
      />
    </ChapterSection>
  );
}
