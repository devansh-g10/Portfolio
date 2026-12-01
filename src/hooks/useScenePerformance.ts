"use client";

import { useMemo, useSyncExternalStore } from "react";
import { QUALITY_PROFILES, type QualityProfile, type QualityTier } from "@/config/scene";
import { useReducedMotion } from "./useReducedMotion";

function subscribeResize(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getTierSnapshot(): QualityTier {
  if (typeof window === "undefined") return "balanced";

  const isCompactViewport = window.innerWidth < 768;
  const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency ?? 4 : 4;
  const memory =
    typeof navigator !== "undefined" && "deviceMemory" in navigator
      ? Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8)
      : 8;

  if (cores <= 2 || memory <= 2) {
    return "reduced";
  }

  if (isCompactViewport || cores <= 4 || memory <= 4) {
    return "balanced";
  }

  return "high";
}

function getServerTierSnapshot(): QualityTier {
  return "balanced";
}

export function useScenePerformance(): QualityProfile {
  const reducedMotion = useReducedMotion();
  const hardwareTier = useSyncExternalStore(
    subscribeResize,
    getTierSnapshot,
    getServerTierSnapshot
  );

  return useMemo(() => {
    const resolvedTier: QualityTier = reducedMotion ? "reduced" : hardwareTier;
    return QUALITY_PROFILES[resolvedTier];
  }, [hardwareTier, reducedMotion]);
}
