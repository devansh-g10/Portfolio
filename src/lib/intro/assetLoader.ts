import * as THREE from "three";
import { INTRO_STAGE_LABELS } from "@/config/intro";
import {
  getIntroUISnapshot,
  setLoadProgress,
  subscribeIntroUI,
} from "./introStore";

interface MilestoneState {
  dom: number;
  threeAssets: number;
  fonts: number;
  webgl: number;
}

/**
 * Tracks real initialization progress from 0 -> 1 across:
 * 1. Document readiness + THREE.DefaultLoadingManager queue
 * 2. Self-hosted WebFont loading (`document.fonts`)
 * 3. WebGL renderer initialization & first shader-compiled frame
 */
export function startRealAssetLoading(
  webglUnsupported: boolean
): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  const milestones: MilestoneState = {
    dom: document.readyState === "complete" ? 1 : 0.35,
    threeAssets: 1,
    fonts: 0,
    webgl: webglUnsupported || getIntroUISnapshot().sceneReady ? 1 : 0,
  };

  return new Promise<void>((resolve) => {
    let resolved = false;
    let cleanupFn = () => {};

    const finish = () => {
      if (resolved) return;
      resolved = true;
      setLoadProgress(1, INTRO_STAGE_LABELS.ready);
      cleanupFn();
      resolve();
    };

    const computeAndPublish = () => {
      if (resolved) return;

      const weighted =
        milestones.dom * 0.2 +
        milestones.threeAssets * 0.1 +
        milestones.fonts * 0.3 +
        milestones.webgl * 0.4;

      let label: string = INTRO_STAGE_LABELS.init;
      if (milestones.webgl >= 1 && weighted >= 0.99) {
        label = INTRO_STAGE_LABELS.ready;
      } else if (milestones.fonts >= 1) {
        label = INTRO_STAGE_LABELS.webgl;
      } else if (milestones.dom >= 1) {
        label = INTRO_STAGE_LABELS.fonts;
      }

      setLoadProgress(weighted, label);

      if (
        milestones.dom >= 1 &&
        milestones.threeAssets >= 1 &&
        milestones.fonts >= 1 &&
        milestones.webgl >= 1
      ) {
        finish();
      }
    };

    const manager = THREE.DefaultLoadingManager;
    const prevStart = manager.onStart;
    const prevProgress = manager.onProgress;
    const prevLoad = manager.onLoad;
    const prevError = manager.onError;

    manager.onStart = (url, itemsLoaded, itemsTotal) => {
      milestones.threeAssets =
        itemsTotal > 0 ? Math.min(1, itemsLoaded / itemsTotal) : 1;
      computeAndPublish();
      prevStart?.(url, itemsLoaded, itemsTotal);
    };

    manager.onProgress = (url, itemsLoaded, itemsTotal) => {
      milestones.threeAssets =
        itemsTotal > 0 ? Math.min(1, itemsLoaded / itemsTotal) : 1;
      computeAndPublish();
      prevProgress?.(url, itemsLoaded, itemsTotal);
    };

    manager.onLoad = () => {
      milestones.threeAssets = 1;
      computeAndPublish();
      prevLoad?.();
    };

    manager.onError = (url) => {
      milestones.threeAssets = 1;
      computeAndPublish();
      prevError?.(url);
    };

    const onWindowLoad = () => {
      milestones.dom = 1;
      computeAndPublish();
    };

    if (document.readyState !== "complete") {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    // Track real browser font face readiness for self-hosted variable fonts.
    const fontSet = document.fonts;
    if (fontSet && fontSet.ready) {
      const totalFaces = Math.max(1, fontSet.size);
      const loadedFaces = Array.from(fontSet).filter(
        (face) => face.status === "loaded"
      ).length;
      milestones.fonts = Math.min(0.9, loadedFaces / totalFaces);

      fontSet.ready
        .then(() => {
          milestones.fonts = 1;
          computeAndPublish();
        })
        .catch(() => {
          milestones.fonts = 1;
          computeAndPublish();
        });
    } else {
      milestones.fonts = 1;
    }

    const unsubscribeScene = subscribeIntroUI((state) => {
      if (state.sceneReady && milestones.webgl < 1) {
        milestones.webgl = 1;
        computeAndPublish();
      }
    });

    // Safety ceiling if a browser restricts WebGL creation unexpectedly.
    const fallbackTimer = window.setTimeout(() => {
      if (!resolved) {
        milestones.dom = 1;
        milestones.fonts = 1;
        milestones.threeAssets = 1;
        milestones.webgl = 1;
        computeAndPublish();
      }
    }, 3500);

    cleanupFn = () => {
      window.removeEventListener("load", onWindowLoad);
      window.clearTimeout(fallbackTimer);
      unsubscribeScene();
      manager.onStart = prevStart;
      manager.onProgress = prevProgress;
      manager.onLoad = prevLoad;
      manager.onError = prevError;
    };

    computeAndPublish();
  });
}
