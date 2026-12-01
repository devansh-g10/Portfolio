"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCompactViewport } from "./useCompactViewport";
import { useReducedMotion } from "./useReducedMotion";

export type ScrollRevealVariant =
  | "masked-line"
  | "fade-up"
  | "scale-perspective"
  | "stagger-children";

export interface UseScrollRevealOptions {
  variant?: ScrollRevealVariant;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  y?: number;
  scaleFrom?: number;
  rotateXFrom?: number;
  stagger?: number;
  duration?: number;
  delay?: number;
  childSelector?: string;
}

export function useScrollReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: UseScrollRevealOptions = {}
): void {
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();

  const {
    variant = "fade-up",
    start = "top 84%",
    end = "top 42%",
    scrub = false,
    y = 28,
    scaleFrom = 0.96,
    rotateXFrom = 6,
    stagger = 0.08,
    duration = 0.78,
    delay = 0,
    childSelector = "[data-reveal-item]",
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      gsap.set(el, { clearProps: "transform,opacity,visibility" });
      if (variant === "stagger-children" || variant === "masked-line") {
        const children = el.querySelectorAll(childSelector);
        if (children.length > 0) {
          gsap.set(children, { clearProps: "transform,opacity,visibility" });
        }
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const travelY = isCompact ? y * 0.55 : y;
    const tiltX = isCompact ? rotateXFrom * 0.45 : rotateXFrom;

    const ctx = gsap.context(() => {
      const scrollConfig: ScrollTrigger.Vars = {
        trigger: el,
        start,
        end,
        scrub,
        toggleActions: scrub ? undefined : "play none none reverse",
        invalidateOnRefresh: true,
      };

      if (variant === "masked-line") {
        const items = el.querySelectorAll<HTMLElement>(childSelector);
        const targets = items.length > 0 ? items : el;
        gsap.fromTo(
          targets,
          { yPercent: 108, opacity: 0.05 },
          {
            yPercent: 0,
            opacity: 1,
            duration,
            delay,
            stagger,
            ease: "power3.out",
            scrollTrigger: scrollConfig,
          }
        );
        return;
      }

      if (variant === "stagger-children") {
        const items = el.querySelectorAll<HTMLElement>(childSelector);
        const targets = items.length > 0 ? items : el;
        gsap.fromTo(
          targets,
          { y: travelY, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration,
            delay,
            stagger,
            ease: "power3.out",
            scrollTrigger: scrollConfig,
          }
        );
        return;
      }

      if (variant === "scale-perspective") {
        gsap.fromTo(
          el,
          {
            y: travelY,
            scale: scaleFrom,
            rotateX: tiltX,
            opacity: 0,
            transformPerspective: 1000,
          },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            duration,
            delay,
            ease: "power3.out",
            scrollTrigger: scrollConfig,
          }
        );
        return;
      }

      gsap.fromTo(
        el,
        { y: travelY, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: scrollConfig,
        }
      );
    }, ref);

    return () => {
      ctx.revert();
    };
  }, [
    ref,
    reducedMotion,
    isCompact,
    variant,
    start,
    end,
    scrub,
    y,
    scaleFrom,
    rotateXFrom,
    stagger,
    duration,
    delay,
    childSelector,
  ]);
}
