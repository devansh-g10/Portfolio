"use client";

import { PORTFOLIO_CHAPTERS } from "@/config/chapters";
import { ChapterSection } from "@/components/animation/ChapterSection";
import { MaskedTextReveal } from "@/components/animation/MaskedTextReveal";
import { ScrollParallax } from "@/components/animation/ScrollParallax";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { SocialLinks } from "@/components/hero/SocialLinks";
import { scrollToChapter } from "@/lib/scroll/scrollStore";

function splitHeadlineLines(text: string): string[] {
  const words = text.split(" ");
  if (words.length <= 3) return [text];
  const midpoint = Math.ceil(words.length / 2);
  return [
    words.slice(0, midpoint).join(" "),
    words.slice(midpoint).join(" "),
  ];
}

export function ChapterMarkers() {
  const chapters = PORTFOLIO_CHAPTERS.slice(5);

  return (
    <div className="relative z-10 w-full">
      {chapters.map((chapter, offsetIndex) => {
        const chapterIndex = offsetIndex + 5;
        const isRight = chapter.layoutAlign === "right";
        const isCenter = chapter.layoutAlign === "center";
        const isLast = chapter.id === "achievements";
        const headlineLines = splitHeadlineLines(chapter.placeholderTitle);

        const alignmentClasses = isCenter
          ? "mx-auto items-center text-center"
          : isRight
            ? "ml-auto items-start text-left md:items-end md:text-right"
            : "mr-auto items-start text-left";

        return (
          <ChapterSection
            key={chapter.id}
            id={chapter.id}
            chapterIndex={chapterIndex}
            ariaLabel={`${chapter.index} ${chapter.label}`}
            className="mx-auto flex min-h-[82dvh] w-full max-w-[1440px] items-center px-5 py-24 sm:min-h-[92dvh] sm:px-8 sm:py-32 lg:px-12"
          >
            <div
              className={`flex max-w-2xl flex-col gap-5 sm:gap-6 ${alignmentClasses}`}
            >
              <ScrollParallax speed={-18}>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] tracking-[0.22em] text-ink-muted">
                    {chapter.index}
                  </span>
                  <span className="h-px w-8 bg-hairline-strong" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-secondary">
                    {chapter.eyebrow}
                  </span>
                </div>
              </ScrollParallax>

              <MaskedTextReveal
                lines={headlineLines}
                as="h2"
                className="font-display text-[clamp(1.45rem,3.6vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.025em] text-ink"
              />

              <ScrollReveal variant="scale-perspective" y={20} rotateXFrom={4}>
                <p
                  className={`max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-base ${
                    isCenter ? "mx-auto" : ""
                  }`}
                >
                  {chapter.placeholderSummary}
                </p>
              </ScrollReveal>

              {isLast && (
                <ScrollReveal variant="fade-up" y={16} delay={0.08}>
                  <div className="mt-2 flex flex-col items-center gap-6">
                    <SocialLinks className="justify-center" />
                    <button
                      type="button"
                      onClick={() => scrollToChapter("zenith", 0)}
                      className="inline-flex h-10 items-center gap-2.5 rounded-full border border-hairline-strong bg-surface px-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink backdrop-blur-md transition-colors duration-200 hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                    >
                      <span>Back to top</span>
                      <span aria-hidden="true">↑</span>
                    </button>
                  </div>
                </ScrollReveal>
              )}
            </div>
          </ChapterSection>
        );
      })}
    </div>
  );
}
