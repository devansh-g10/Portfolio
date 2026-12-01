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
  const lines = Array.from(
    document.querySelectorAll<HTMLElement>("[data-intro-line]")
  );
  const statement = document.querySelector<HTMLElement>(
    "[data-intro-statement]"
  );
  const indicator = document.querySelector<HTMLElement>(
    "[data-intro-indicator]"
  );

  const all = [navbar, ...eyebrows, ...lines, statement, indicator].filter(
    (el): el is HTMLElement => el !== null
  );

  return { navbar, eyebrows, lines, statement, indicator, all };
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
        gsap.set(all, { clearProps: "transform,opacity,visibility" });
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
        gsap.set(all, { clearProps: "transform,opacity,visibility" });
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
        gsap.set(all, { autoAlpha: 0, y: 14 });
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
            duration: 0.4,
            stagger: 0.035,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          0.1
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
      const { navbar, eyebrows, lines, statement, indicator, all } =
        queryRevealGroups();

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

      // Stage 3: Staggered homepage reveal overlapping camera deceleration
      masterTl.call(
        () => {
          setIntroPhase("revealing");
          if (all.length > 0) {
            gsap.set(all, { autoAlpha: 0, y: 20 });
          }
          if (navbar) {
            gsap.set(navbar, { autoAlpha: 0, y: -14 });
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
            duration: 0.65,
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
            duration: 0.62,
            stagger: 0.04,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "hyperspace+=1.08"
        );
      }

      if (lines.length > 0) {
        masterTl.to(
          lines,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "hyperspace+=1.15"
        );
      }

      if (statement) {
        masterTl.to(
          statement,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "hyperspace+=1.32"
        );
      }

      if (indicator) {
        masterTl.to(
          indicator,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "hyperspace+=1.42"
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
