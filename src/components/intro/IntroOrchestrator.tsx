"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INTRO_STAGE_LABELS } from "@/config/intro";
import { CAMERA_CHOREOGRAPHY } from "@/config/scene";
import { useHasMounted } from "@/hooks/useHasMounted";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { startRealAssetLoading } from "@/lib/intro/assetLoader";
import {
  getIntroPhaseSnapshot,
  hasSeenIntroInSession,
  introMotionState,
  markIntroSessionSeen,
  markSceneReady,
  resetIntroMotionToComplete,
  setIntroPhase,
  setLoadProgress,
  subscribeIntroUI,
  subscribeSkipIntro,
} from "@/lib/intro/introStore";

function queryRevealGroups() {
  const navbar = document.querySelector<HTMLElement>("[data-intro-navbar]");
  const eyebrows = Array.from(
    document.querySelectorAll<HTMLElement>("[data-intro-eyebrow]")
  );
  const chars = Array.from(
    document.querySelectorAll<HTMLElement>("[data-hero-char]")
  );
  const words = Array.from(
    document.querySelectorAll<HTMLElement>("[data-hero-word]")
  );
  const cta = document.querySelector<HTMLElement>("[data-hero-cta]");
  const social = document.querySelector<HTMLElement>("[data-hero-social]");
  const portrait = document.querySelector<HTMLElement>("[data-hero-portrait]");
  const indicator = document.querySelector<HTMLElement>(
    "[data-intro-indicator]"
  );

  const all = [
    navbar,
    ...eyebrows,
    ...chars,
    ...words,
    cta,
    social,
    portrait,
    indicator,
  ].filter((el): el is HTMLElement => el !== null);

  return {
    navbar,
    eyebrows,
    chars,
    words,
    cta,
    social,
    portrait,
    indicator,
    all,
  };
}

export function IntroOrchestrator() {
  const mounted = useHasMounted();
  const reducedMotion = useReducedMotion();
  const webglSupport = useWebGLSupport();
  const startedRef = useRef(false);

  useEffect(() => {
    if (!mounted || webglSupport === "pending") return;

    gsap.registerPlugin(ScrollTrigger);

    // Immediate completion path for reduced motion or repeat visits in the same session.
    if (
      reducedMotion ||
      hasSeenIntroInSession() ||
      getIntroPhaseSnapshot() === "complete"
    ) {
      resetIntroMotionToComplete();
      markSceneReady();
      markIntroSessionSeen();
      setIntroPhase("complete");
      document.documentElement.dataset.intro = "done";
      const { all } = queryRevealGroups();
      if (all.length > 0) {
        gsap.set(all, { clearProps: "transform,opacity,visibility,clipPath" });
      }
      ScrollTrigger.refresh();
      return;
    }

    if (startedRef.current) return;
    startedRef.current = true;

    let masterTl: gsap.core.Timeline | null = null;
    let skipTl: gsap.core.Timeline | null = null;
    let cancelled = false;

    // Follow real asset loading progress gently with GPU particle convergence [0 -> 0.72].
    const unsubscribeProgress = subscribeIntroUI((ui) => {
      if (ui.phase === "loading") {
        gsap.to(introMotionState, {
          formation: ui.loadProgress * 0.72,
          duration: 0.32,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    });

    const finalizeIntro = () => {
      if (cancelled) return;
      resetIntroMotionToComplete();
      markIntroSessionSeen();
      setIntroPhase("complete");
      document.documentElement.dataset.intro = "done";

      const { all } = queryRevealGroups();
      if (all.length > 0) {
        gsap.set(all, { clearProps: "transform,opacity,visibility,clipPath" });
      }
      ScrollTrigger.refresh();
    };

    const runSkip = () => {
      if (cancelled || getIntroPhaseSnapshot() === "complete") return;
      unsubscribeProgress();
      masterTl?.kill();
      gsap.killTweensOf(introMotionState);

      const preloaderRoot = document.querySelector<HTMLElement>(
        "[data-preloader-root]"
      );
      const { all } = queryRevealGroups();

      if (all.length > 0) {
        gsap.set(all, { autoAlpha: 0, y: 12 });
      }
      setIntroPhase("revealing");
      document.documentElement.dataset.intro = "done";

      skipTl = gsap.timeline({
        onComplete: finalizeIntro,
      });

      if (preloaderRoot) {
        skipTl.to(
          preloaderRoot,
          {
            autoAlpha: 0,
            duration: 0.28,
            ease: "power2.out",
          },
          0
        );
      }

      skipTl.to(
        introMotionState,
        {
          formation: 1,
          dispersal: 1,
          warpIntensity: 0,
          monogramOpacity: 0,
          cameraMix: 1,
          cameraFov: CAMERA_CHOREOGRAPHY.fov,
          duration: 0.42,
          ease: "power3.out",
        },
        0
      );

      if (all.length > 0) {
        skipTl.to(
          all,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.36,
            stagger: 0.008,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility,clipPath",
          },
          0.08
        );
      }
    };

    const unsubscribeSkip = subscribeSkipIntro(runSkip);

    startRealAssetLoading(webglSupport === "unsupported").then(() => {
      if (cancelled || getIntroPhaseSnapshot() === "complete" || skipTl) return;
      unsubscribeProgress();

      const preloaderChrome = Array.from(
        document.querySelectorAll<HTMLElement>("[data-preloader-chrome]")
      );
      const preloaderRing = document.querySelector<HTMLElement>(
        "[data-preloader-ring]"
      );
      const {
        navbar,
        eyebrows,
        chars,
        words,
        cta,
        social,
        portrait,
        indicator,
        all,
      } = queryRevealGroups();

      masterTl = gsap.timeline({
        onComplete: finalizeIntro,
      });

      // Stage 1: Finish DM particle monogram assembly
      masterTl.call(() => {
        setIntroPhase("forming");
        setLoadProgress(1, INTRO_STAGE_LABELS.forming);
      });

      masterTl.to(introMotionState, {
        formation: 1,
        duration: 0.95,
        ease: "power3.out",
      });

      // Hold momentarily so the assembled DM monogram registers clearly
      masterTl.to({}, { duration: 0.25 });

      // Stage 2: Hyperspace starfield transition + camera entry flight
      masterTl.call(() => {
        setIntroPhase("hyperspace");
        setLoadProgress(1, INTRO_STAGE_LABELS.hyperspace);
      });

      if (preloaderChrome.length > 0) {
        masterTl.to(
          preloaderChrome,
          {
            autoAlpha: 0,
            y: -10,
            duration: 0.42,
            ease: "power2.inOut",
          },
          "hyperspace"
        );
      }

      if (preloaderRing) {
        masterTl.to(
          preloaderRing,
          {
            autoAlpha: 0,
            scale: 1.24,
            duration: 0.55,
            ease: "power2.in",
          },
          "hyperspace"
        );
      }

      masterTl.to(
        introMotionState,
        {
          dispersal: 1,
          monogramOpacity: 0,
          duration: 0.85,
          ease: "power2.in",
        },
        "hyperspace"
      );

      masterTl.to(
        introMotionState,
        {
          warpIntensity: 1,
          duration: 0.42,
          ease: "power2.in",
        },
        "hyperspace+=0.08"
      );

      masterTl.to(
        introMotionState,
        {
          warpIntensity: 0,
          duration: 0.92,
          ease: "power3.out",
        },
        "hyperspace+=0.5"
      );

      masterTl.to(
        introMotionState,
        {
          cameraMix: 1,
          cameraFov: CAMERA_CHOREOGRAPHY.fov,
          duration: 1.42,
          ease: "power3.inOut",
        },
        "hyperspace+=0.06"
      );

      // Stage 3: Staggered Phase 4 hero typography & UI reveal overlapping camera deceleration
      masterTl.call(
        () => {
          setIntroPhase("revealing");
          if (all.length > 0) {
            gsap.set(all, { autoAlpha: 0, y: 18 });
          }
          if (navbar) {
            gsap.set(navbar, { autoAlpha: 0, y: -14 });
          }
          if (chars.length > 0) {
            gsap.set(chars, {
              autoAlpha: 0,
              yPercent: 112,
              y: 0,
              rotateX: 22,
              transformPerspective: 800,
            });
          }
          if (words.length > 0) {
            gsap.set(words, {
              autoAlpha: 0,
              yPercent: 110,
              y: 0,
            });
          }
          if (portrait) {
            gsap.set(portrait, {
              autoAlpha: 0,
              y: 0,
              clipPath: "inset(14% 0% 0% 0%)",
            });
          }
          document.documentElement.dataset.intro = "done";
        },
        undefined,
        "hyperspace+=0.98"
      );

      if (navbar) {
        masterTl.to(
          navbar,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.62,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "hyperspace+=1.02"
        );
      }

      if (eyebrows.length > 0) {
        masterTl.to(
          eyebrows,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.58,
            stagger: 0.04,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "hyperspace+=1.08"
        );
      }

      if (chars.length > 0) {
        masterTl.to(
          chars,
          {
            autoAlpha: 1,
            yPercent: 0,
            rotateX: 0,
            duration: 0.66,
            stagger: 0.02,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "hyperspace+=1.14"
        );
      }

      if (words.length > 0) {
        masterTl.to(
          words,
          {
            autoAlpha: 1,
            yPercent: 0,
            duration: 0.56,
            stagger: 0.02,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "hyperspace+=1.32"
        );
      }

      if (cta) {
        masterTl.to(
          cta,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.56,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "hyperspace+=1.48"
        );
      }

      if (social) {
        masterTl.to(
          social,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.52,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "hyperspace+=1.56"
        );
      }

      if (portrait) {
        masterTl.to(
          portrait,
          {
            autoAlpha: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility,clipPath",
          },
          "hyperspace+=1.35"
        );
      }

      if (indicator) {
        masterTl.to(
          indicator,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.54,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "hyperspace+=1.62"
        );
      }
    });

    return () => {
      cancelled = true;
      unsubscribeProgress();
      unsubscribeSkip();
      masterTl?.kill();
      skipTl?.kill();
      gsap.killTweensOf(introMotionState);
    };
  }, [mounted, reducedMotion, webglSupport]);

  return null;
}
