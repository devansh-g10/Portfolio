"use client";

import { useRef, type ReactNode } from "react";
import { useScrollParallax } from "@/hooks/useScrollParallax";

interface ScrollParallaxProps {
  children: ReactNode;
  speed?: number;
  scaleFrom?: number;
  scaleTo?: number;
  className?: string;
}

export function ScrollParallax({
  children,
  speed = 36,
  scaleFrom = 1,
  scaleTo = 1,
  className = "",
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useScrollParallax(ref, {
    speed,
    scaleFrom,
    scaleTo,
  });

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
