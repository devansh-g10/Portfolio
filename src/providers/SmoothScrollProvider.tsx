"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  getIntroPhaseSnapshot,
  subscribeIntroUI,
} from "@/lib/intro/introStore";
import {
  registerScrollToHandler,
  registerScrollToTargetHandler,
  setActiveChapter,
  setPointerNormalized,
  setScrollProgress,
} from "@/lib/scroll/scrollStore";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.35,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        setScrollProgress(self.progress, self.getVelocity());
      },
    });

    const syncScrollLock = (phase: string) => {
      const locked =
        !reducedMotion && phase !== "complete" && phase !== "revealing";
      if (locked) {
        document.documentElement.style.overflow = "hidden";
        lenis?.stop();
      } else {
        document.documentElement.style.overflow = "";
        lenis?.start();
        ScrollTrigger.refresh();
      }
    };

    syncScrollLock(getIntroPhaseSnapshot());
    const unsubscribeIntro = subscribeIntroUI((introState) => {
      syncScrollLock(introState.phase);
    });

    // Ensure initial progress matches current scroll offset on mount or refresh.
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    setScrollProgress(window.scrollY / maxScroll, 0);

    registerScrollToHandler((normalized) => {
      const targetMax = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const targetY = targetMax * normalized;

      if (lenis && !reducedMotion) {
        lenis.scrollTo(targetY, {
          duration: 1.3,
          force: true,
        });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: "auto",
        });
      }
    });

    registerScrollToTargetHandler((targetId, fallbackProgress) => {
      const element = document.getElementById(targetId);
      if (element) {
        if (lenis && !reducedMotion) {
          lenis.scrollTo(element, {
            duration: 1.3,
            offset: 0,
            force: true,
          });
        } else {
          const top = element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top,
            behavior: "auto",
          });
        }
        return;
      }

      const targetMax = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const fallbackY = targetMax * fallbackProgress;
      if (lenis && !reducedMotion) {
        lenis.scrollTo(fallbackY, { duration: 1.3 });
      } else {
        window.scrollTo({ top: fallbackY, behavior: "auto" });
      }
    });

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType === "touch") return;
      const x = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const y = -((event.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      setPointerNormalized(x, y);
    };

    const handlePointerLeave = () => {
      setPointerNormalized(0, 0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    let refreshRaf = 0;
    const resizeObserver = new ResizeObserver(() => {
      if (refreshRaf) cancelAnimationFrame(refreshRaf);
      refreshRaf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });
    resizeObserver.observe(document.body);

    return () => {
      if (refreshRaf) cancelAnimationFrame(refreshRaf);
      unsubscribeIntro();
      document.documentElement.style.overflow = "";
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      registerScrollToHandler(null);
      registerScrollToTargetHandler(null);
      trigger.kill();

      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
      }
      if (lenis) {
        lenis.destroy();
        if (lenisRef.current === lenis) {
          lenisRef.current = null;
        }
      }
    };
  }, [reducedMotion]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const hash = window.location.hash.replace(/^#/, "");
      if (pathname === "/" && hash) {
        const target = document.getElementById(hash);
        if (target) {
          if (lenisRef.current && !reducedMotion) {
            lenisRef.current.scrollTo(target, { immediate: true });
          } else {
            target.scrollIntoView({ behavior: "auto", block: "start" });
          }
          ScrollTrigger.refresh();
        }
      } else if (pathname.startsWith("/projects")) {
        setActiveChapter("projects", 3);
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [pathname, reducedMotion]);

  return <>{children}</>;
}
