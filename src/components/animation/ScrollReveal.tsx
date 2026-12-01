"use client";

import { useRef, type ReactNode } from "react";
import {
  useScrollReveal,
  type ScrollRevealVariant,
} from "@/hooks/useScrollReveal";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: ScrollRevealVariant;
  className?: string;
  scrub?: boolean | number;
  start?: string;
  end?: string;
  y?: number;
  scaleFrom?: number;
  rotateXFrom?: number;
  stagger?: number;
  delay?: number;
}

export function ScrollReveal({
  children,
  variant = "fade-up",
  className = "",
  scrub = false,
  start = "top 86%",
  end = "top 46%",
  y = 26,
  scaleFrom = 0.96,
  rotateXFrom = 5,
  stagger = 0.08,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useScrollReveal(ref, {
    variant,
    scrub,
    start,
    end,
    y,
    scaleFrom,
    rotateXFrom,
    stagger,
    delay,
  });

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
