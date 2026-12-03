"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { CertificationEntry } from "@/config/recognition";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import "./certificate-marquee.css";

type OpenDocument = (id: string, trigger: HTMLElement) => void;

function Card({ cert, copy, onOpen }: { cert: CertificationEntry; copy: boolean; onOpen: OpenDocument }) {
  return (
<article
    aria-hidden={copy || undefined}
    data-cert-card
    className="group flex flex-col justify-between border border-hairline-strong bg-canvas/45 transition-colors duration-300 hover:border-ink/45"
  >
    {/* Aspect-preserved non-cropped thumbnail container */}
    <button
      type="button" tabIndex={copy ? -1 : undefined}
      onClick={(e) =>
        onOpen(`cert-${cert.id}`, e.currentTarget)
      }
      aria-label={`Open fullscreen preview of ${cert.title}`}
      className="flex w-full cursor-zoom-in items-center justify-center overflow-hidden border-b border-hairline bg-surface/55 p-4 sm:p-6 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-signal"
    >
      <div
        style={{ aspectRatio: `${cert.width} / ${cert.height}` }}
        className="relative flex max-h-[300px] w-full items-center justify-center"
      >
        <Image
          src={cert.thumbnailSrc}
          alt={`${cert.title} certificate from ${cert.issuer}`}
          width={cert.width}
          height={cert.height}
          unoptimized
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 45vw"
          className="max-h-[300px] w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.018]"
        />
      </div>
    </button>

    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">
          <span>{cert.category}</span>
          <span>{cert.issueDate}</span>
        </div>

        <h4 className="mt-2 font-display text-base font-medium leading-snug text-ink sm:text-lg">
          {cert.title}
        </h4>

        <p className="mt-1 text-xs font-medium text-ink-secondary sm:text-sm">
          {cert.issuer}
        </p>

        {cert.credentialNote && (
          <p className="mt-2 font-mono text-[11px] text-ink-muted">
            {cert.credentialNote}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
        <button
          type="button" tabIndex={copy ? -1 : undefined}
          onClick={(e) =>
            onOpen(`cert-${cert.id}`, e.currentTarget)
          }
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-ink-secondary"
        >
          <span>Inspect &amp; Zoom</span>
          <span aria-hidden="true">↗</span>
        </button>

        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank" tabIndex={copy ? -1 : undefined}
              rel="noopener noreferrer"
              className="text-ink-secondary underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
            >
              Verify ↗
            </a>
          )}

          {cert.pdfSrc && (
            <a
              href={cert.pdfSrc}
              target="_blank" tabIndex={copy ? -1 : undefined}
              rel="noopener noreferrer"
              className="text-ink-secondary underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
            >
              PDF ↗
            </a>
          )}
        </div>
      </div>
    </div>
  </article>
  );
}

const MARQUEE_PIXELS_PER_SECOND = { desktop: 100, mobile: 75 };

interface RowProps {
  cards: readonly CertificationEntry[];
  direction: 1 | -1;
  speed: number;
  paused: boolean;
  reduced: boolean;
  onOpen: OpenDocument;
}

function Row({ cards, direction, speed, paused, reduced, onOpen }: RowProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [touch, setTouch] = useState(false);
  const [hidden, setHidden] = useState(false);
  const period = useRef(0);

  useLayoutEffect(() => {
    const el = viewport.current;
    const group = el?.firstElementChild;
    if (!el || !(group instanceof HTMLElement)) return;
    const measure = () => {
      period.current = group.offsetWidth;
    };
    measure();
    el.scrollLeft = reduced ? 0 : period.current;
    const size = new ResizeObserver(([entry]) => {
      period.current = entry.borderBoxSize?.[0]?.inlineSize ?? group.offsetWidth;
    });
    size.observe(group);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    const visibility = () => setHidden(document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      size.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [reduced, cards.length]);

  useEffect(() => {
    const el = viewport.current;
    if (!el || paused || reduced || !visible || hidden || hover || focus || touch) return;
    let position = el.scrollLeft;
    let previous = performance.now();
    const advance = () => {
      const now = performance.now();
      const elapsedSeconds = (now - previous) / 1000;
      previous = now;
      const width = period.current;
      if (!width) return;
      // All groups have the same measured width, including the trailing gutter.
      const durationSeconds = width / speed;
      const travel = width * (elapsedSeconds / durationSeconds);
      position = ((position + direction * travel) % width + width) % width;
      el.scrollLeft = position;
    };
    gsap.ticker.add(advance);
    return () => gsap.ticker.remove(advance);
  }, [paused, reduced, visible, hidden, hover, focus, touch, direction, speed]);

  // At least four cards span a viewport at every supported width.
  const groups = reduced ? 1 : 2 + Math.ceil(4 / cards.length);
  return <ScrollReveal variant="fade-up" y={14} start="top 96%">
    <div ref={viewport} className="cert-marquee-row" data-lenis-prevent-horizontal
      onPointerEnter={e => setHover(e.pointerType === "mouse" || e.pointerType === "pen")}
      onPointerLeave={() => setHover(false)}
      onTouchStart={() => setTouch(true)} onTouchEnd={() => setTouch(false)} onTouchCancel={() => setTouch(false)}
      onFocusCapture={() => setFocus(true)}
      onBlurCapture={e => setFocus(e.currentTarget.contains(e.relatedTarget))}>
      {Array.from({ length: groups }, (_, index) => {
        const copy = index !== (reduced ? 0 : 1);
        return <div className="cert-marquee-group" key={index}>{cards.map(cert =>
          <Card key={cert.id} cert={cert} copy={copy} onOpen={onOpen} />)}</div>;
      })}
    </div>
  </ScrollReveal>;
}

export function CertificateMarquee({ certificates, viewerOpen, onOpen }: {
  certificates: readonly CertificationEntry[];
  viewerOpen: boolean;
  onOpen: OpenDocument;
}) {
  const reduced = useReducedMotion();
  const compact = useCompactViewport();
  const speed = MARQUEE_PIXELS_PER_SECOND[compact ? "mobile" : "desktop"];
  const [paused, setPaused] = useState(false);
  if (!certificates.length) return null;
  return <div className="cert-marquee">
    {!reduced && <div className="mt-4 flex justify-end">
      <button type="button" aria-label="Pause certificate animation" aria-pressed={paused}
        onClick={() => setPaused(value => !value)}
        className="rounded-full border border-hairline-strong px-4 py-2 font-mono text-xs text-ink focus-visible:outline-signal">
        {paused ? "Play" : "Pause"}
      </button>
    </div>}
    {[1, -1].map((direction, index) => {
      const cards = certificates.filter((_, i) => i % 2 === index);
      return cards.length > 0 && <Row key={cards.map(c => c.id).join("/")} cards={cards}
        direction={direction === 1 ? 1 : -1} speed={speed}
        paused={paused || viewerOpen} reduced={reduced} onOpen={onOpen} />;
    })}
  </div>;
}
