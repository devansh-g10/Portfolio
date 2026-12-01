"use client";

import { useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type HeadingTag = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface MaskedTextRevealProps {
  lines: readonly string[];
  as?: HeadingTag;
  className?: string;
  lineClassName?: string;
  scrub?: boolean | number;
  stagger?: number;
  start?: string;
  end?: string;
}

export function MaskedTextReveal({
  lines,
  as: Tag = "h2",
  className = "",
  lineClassName = "",
  scrub = false,
  stagger = 0.09,
  start = "top 86%",
  end = "top 46%",
}: MaskedTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useScrollReveal(containerRef, {
    variant: "masked-line",
    scrub,
    stagger,
    start,
    end,
    childSelector: "[data-reveal-item]",
  });

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {lines.map((line, index) => (
          <span key={`${index}-${line}`} className="block overflow-hidden">
            <span
              data-reveal-item
              className={`block will-change-transform ${lineClassName}`}
            >
              {line}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
