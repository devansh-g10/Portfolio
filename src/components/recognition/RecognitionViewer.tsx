"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import type { ViewerDocument } from "@/config/recognition";
import { useHasMounted } from "@/hooks/useHasMounted";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface RecognitionViewerProps {
  documents: readonly ViewerDocument[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  returnFocusElement: HTMLElement | null;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.5;

export function RecognitionViewer({
  documents,
  activeIndex,
  onClose,
  onNavigate,
  returnFocusElement,
}: RecognitionViewerProps) {
  const mounted = useHasMounted();
  const reducedMotion = useReducedMotion();
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const backdropRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null
  );
  const touchSwipeRef = useRef<{ x: number; y: number } | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < documents.length;
  const currentDoc = isOpen ? documents[activeIndex] : null;

  const resetTransform = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleClose = () => {
    resetTransform();
    onClose();
  };

  const handlePrev = () => {
    if (!isOpen || documents.length <= 1) return;
    resetTransform();
    onNavigate((activeIndex - 1 + documents.length) % documents.length);
  };

  const handleNext = () => {
    if (!isOpen || documents.length <= 1) return;
    resetTransform();
    onNavigate((activeIndex + 1) % documents.length);
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))));
  };

  const handleZoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2)));
      if (next <= MIN_ZOOM) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    if (!reducedMotion && backdropRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: "power2.out" }
      );
    }

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      returnFocusElement?.focus();
    };
  }, [isOpen, reducedMotion, returnFocusElement]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        const controls = backdropRef.current?.querySelectorAll<HTMLElement>("button:not(:disabled), a[href]");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      } else if (event.key === "Escape") {
        event.preventDefault();
        resetTransform();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        resetTransform();
        onNavigate((activeIndex - 1 + documents.length) % documents.length);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        resetTransform();
        onNavigate((activeIndex + 1) % documents.length);
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
      } else if (event.key === "-") {
        event.preventDefault();
        setZoom((z) => {
          const next = Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2)));
          if (next <= MIN_ZOOM) setPan({ x: 0, y: 0 });
          return next;
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, activeIndex, documents.length, onClose, onNavigate]);

  if (!mounted || !isOpen || !currentDoc) return null;

  return createPortal(
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Document preview: ${currentDoc.title}`}
      data-lenis-prevent
      data-recognition-viewer
      className="fixed inset-0 z-50 flex flex-col justify-between bg-canvas/95 backdrop-blur-xl"
      onWheel={(e) => e.stopPropagation()}
    >
      {/* Top toolbar */}
      <div className="flex flex-col items-stretch justify-between gap-2 border-b sm:flex-row sm:items-center sm:gap-4 border-hairline px-4 py-3.5 sm:px-8">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
            {activeIndex + 1} / {documents.length} · {currentDoc.statusBadge}
          </p>
          <h3 className="font-display sm:truncate text-sm font-medium text-ink sm:text-base">
            {currentDoc.title}
          </h3>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-2">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface font-mono text-sm text-ink transition-colors hover:border-hairline-strong disabled:cursor-not-allowed disabled:opacity-40"
          >
            −
          </button>
          <span
            data-viewer-zoom-readout
            className="min-w-[3.2rem] text-center font-mono text-[11px] tabular-nums text-ink-secondary"
          >
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface font-mono text-sm text-ink transition-colors hover:border-hairline-strong disabled:cursor-not-allowed disabled:opacity-40"
          >
            +
          </button>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Close viewer"
            className="ml-2 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-hairline-strong bg-surface px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            <span>Close</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>
      </div>

      {/* Interactive image viewport */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8 select-none"
        onTouchStart={(e) => {
          if (e.touches.length === 1 && zoom <= 1) {
            touchSwipeRef.current = {
              x: e.touches[0].clientX,
              y: e.touches[0].clientY,
            };
          }
        }}
        onTouchEnd={(e) => {
          const start = touchSwipeRef.current;
          touchSwipeRef.current = null;
          if (!start || zoom > 1 || e.changedTouches.length === 0) return;
          const dx = e.changedTouches[0].clientX - start.x;
          const dy = e.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            if (dx > 0) handlePrev();
            else handleNext();
          }
        }}
        onPointerDown={(e) => {
          if (zoom <= 1) return;
          setDragging(true);
          dragStartRef.current = {
            x: e.clientX,
            y: e.clientY,
            originX: pan.x,
            originY: pan.y,
          };
        }}
        onPointerMove={(e) => {
          if (!dragging || !dragStartRef.current || zoom <= 1) return;
          setPan({
            x: dragStartRef.current.originX + (e.clientX - dragStartRef.current.x),
            y: dragStartRef.current.originY + (e.clientY - dragStartRef.current.y),
          });
        }}
        onPointerUp={() => {
          setDragging(false);
          dragStartRef.current = null;
        }}
        onPointerCancel={() => {
          setDragging(false);
          dragStartRef.current = null;
        }}
      >
        {documents.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous document"
            className="absolute left-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-canvas/85 font-mono text-sm text-ink backdrop-blur-md transition-colors hover:border-ink sm:left-6"
          >
            ←
          </button>
        )}

        <div
          onDoubleClick={() => {
            if (zoom > 1) resetTransform();
            else setZoom(2);
          }}
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          }}
          className={`relative flex max-h-[72dvh] max-w-[90vw] items-center justify-center transition-transform duration-200 ease-out ${
            zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
          }`}
        >
          <Image
            src={currentDoc.imageSrc}
            alt={currentDoc.imageAlt}
            width={currentDoc.width}
            height={currentDoc.height}
            unoptimized
            priority
            className="max-h-[72dvh] w-auto max-w-[88vw] border border-hairline-strong bg-surface object-contain"
          />
        </div>

        {documents.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next document"
            className="absolute right-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-canvas/85 font-mono text-sm text-ink backdrop-blur-md transition-colors hover:border-ink sm:right-6"
          >
            →
          </button>
        )}
      </div>

      {/* Bottom metadata & PDF / verification bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline px-4 py-3.5 sm:px-8">
        <div className="min-w-0">
          <p className="text-xs font-medium text-ink-secondary">
            {currentDoc.subtitle}
          </p>
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-ink-muted">
            {currentDoc.date}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {currentDoc.verifyUrl && (
            <a
              href={currentDoc.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline-strong bg-surface px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink"
            >
              <span>Verify Credential</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}

          {currentDoc.pdfSrc && (
            <>
              <a
                href={currentDoc.pdfSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink bg-ink px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-canvas transition-opacity hover:opacity-90"
              >
                <span>Open PDF</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={currentDoc.pdfSrc}
                download
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline-strong bg-transparent px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:border-ink hover:text-ink"
              >
                <span>Download PDF</span>
                <span aria-hidden="true">↓</span>
              </a>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
