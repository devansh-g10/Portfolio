"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCompactViewport } from "./useCompactViewport";
import { useReducedMotion } from "./useReducedMotion";

export interface UseScrollParallaxOptions {
  /** Pixel vertical travel across the viewport pass (positive moves slower, negative faster). */
  speed?: number;
  start?: string;
  end?: string;
  scaleFrom?: number;
  scaleTo?: number;
}

export function useScrollParallax<T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: UseScrollParallaxOptions = {}
): void {
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();

  const {
    speed = 42,
    start = "top bottom",
    end = "bottom top",
    scaleFrom = 1,
    scaleTo = 1,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      gsap.set(el, { clearProps: "transform" });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const travel = isCompact ? speed * 0.45 : speed;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -travel, scale: scaleFrom },
        {
          y: travel,
          scale: scaleTo,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start,
            end,
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, ref);

    return () => {
      ctx.revert();
    };
  }, [ref, reducedMotion, isCompact, speed, start, end, scaleFrom, scaleTo]);
}
