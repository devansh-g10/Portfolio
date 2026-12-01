"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore, type ReactNode } from "react";
import { PerformanceMonitor } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  SCENE_THEMES,
  type QualityProfile,
  type ThemeMode,
} from "@/config/scene";
import {
  getIntroPhaseSnapshot,
  markSceneReady,
  subscribeIntroUI,
} from "@/lib/intro/introStore";
import {
  scrollEnvironmentState,
  scrollState,
  subscribeScroll,
} from "@/lib/scroll/scrollStore";
import { AtmosphericGlow } from "./AtmosphericGlow";
import { CameraRig } from "./CameraRig";
import { HyperspaceStreaks } from "./HyperspaceStreaks";
import { InstancedDustField } from "./InstancedDustField";
import { MonogramParticles } from "./MonogramParticles";
import { ProceduralStars } from "./ProceduralStars";
import { SceneExtensionAnchor } from "./SceneExtensionAnchor";

interface SpaceSceneProps {
  themeMode: ThemeMode;
  quality: QualityProfile;
  reducedMotion: boolean;
  onAdaptDpr: (factor: number) => void;
  extensionSlot?: ReactNode;
}

export function SpaceScene({
  themeMode,
  quality,
  reducedMotion,
  onAdaptDpr,
  extensionSlot,
}: SpaceSceneProps) {
  const { invalidate, gl, scene, camera } = useThree();
  const signaledReadyRef = useRef(false);

  const introPhase = useSyncExternalStore(
    subscribeIntroUI,
    getIntroPhaseSnapshot,
    () => "complete" as const
  );
  const introActive = !reducedMotion && introPhase !== "complete";

  const bgColorRef = useRef<THREE.Color>(null);
  const fogRef = useRef<THREE.FogExp2>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);

  const targetBg = useMemo(() => new THREE.Color(), []);
  const targetFog = useMemo(() => new THREE.Color(), []);
  const targetKey = useMemo(() => new THREE.Color(), []);
  const targetRim = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    invalidate();
  }, [themeMode, quality, reducedMotion, introPhase, invalidate]);

  useEffect(() => {
    // Pre-compile WebGL shaders before reporting readiness to prevent hyperspace frame hitch.
    try {
      gl.compile(scene, camera);
    } catch {
      // Ignore compile hint failure; first render will compile normally.
    }
  }, [gl, scene, camera]);

  useEffect(() => {
    if (!reducedMotion) return;
    return subscribeScroll(() => {
      invalidate();
    });
  }, [reducedMotion, invalidate]);

  useFrame((_, rawDelta) => {
    if (!signaledReadyRef.current) {
      signaledReadyRef.current = true;
      markSceneReady();
    }
    const delta = Math.min(rawDelta, 0.05);
    const palette = SCENE_THEMES[themeMode];
    const rate = reducedMotion ? 1 : 1 - Math.exp(-4.8 * delta);

    if (bgColorRef.current) {
      targetBg.set(palette.background);
      bgColorRef.current.lerp(targetBg, rate);
    }

    if (fogRef.current) {
      targetFog.set(palette.fogColor);
      fogRef.current.color.lerp(targetFog, rate);
      fogRef.current.density = THREE.MathUtils.lerp(
        fogRef.current.density,
        palette.fogDensity * scrollEnvironmentState.fogMultiplier,
        rate
      );
    }

    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(
        ambientLightRef.current.intensity,
        palette.ambientIntensity,
        rate
      );
    }

    if (keyLightRef.current) {
      targetKey.set(palette.keyLightColor);
      keyLightRef.current.color.lerp(targetKey, rate);
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        palette.keyLightIntensity * scrollEnvironmentState.keyLightMultiplier,
        rate
      );
      if (!reducedMotion) {
        const orbitAngle = scrollState.progress * Math.PI * 0.65;
        keyLightRef.current.position.set(
          Math.cos(orbitAngle) * 5.5,
          6 - scrollState.progress * 1.4,
          Math.sin(orbitAngle) * 2.5 + 6.5
        );
      }
    }

    if (rimLightRef.current) {
      targetRim.set(palette.rimLightColor);
      rimLightRef.current.color.lerp(targetRim, rate);
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        rimLightRef.current.intensity,
        palette.rimLightIntensity * scrollEnvironmentState.rimLightMultiplier,
        rate
      );
    }
  });

  return (
    <>
      <color
        ref={bgColorRef}
        attach="background"
        args={[SCENE_THEMES.dark.background]}
      />
      <fogExp2
        ref={fogRef}
        attach="fog"
        args={[SCENE_THEMES.dark.fogColor, SCENE_THEMES.dark.fogDensity]}
      />

      {!reducedMotion && (
        <PerformanceMonitor
          ms={350}
          iterations={8}
          threshold={0.78}
          onChange={({ factor }) => onAdaptDpr(factor)}
        />
      )}

      <ambientLight
        ref={ambientLightRef}
        intensity={SCENE_THEMES.dark.ambientIntensity}
      />
      <directionalLight
        ref={keyLightRef}
        position={[5, 6, 7]}
        intensity={SCENE_THEMES.dark.keyLightIntensity}
        color={SCENE_THEMES.dark.keyLightColor}
      />
      <directionalLight
        ref={rimLightRef}
        position={[-6, -3, -5]}
        intensity={SCENE_THEMES.dark.rimLightIntensity}
        color={SCENE_THEMES.dark.rimLightColor}
      />

      <CameraRig reducedMotion={reducedMotion} />

      <AtmosphericGlow themeMode={themeMode} reducedMotion={reducedMotion} />
      <ProceduralStars
        count={quality.starCount}
        themeMode={themeMode}
        reducedMotion={reducedMotion}
      />
      <InstancedDustField
        count={quality.dustCount}
        themeMode={themeMode}
        reducedMotion={reducedMotion}
      />

      {introActive && (
        <>
          <MonogramParticles
            themeMode={themeMode}
            qualityTier={quality.tier}
            reducedMotion={reducedMotion}
          />
          <HyperspaceStreaks
            themeMode={themeMode}
            qualityTier={quality.tier}
            reducedMotion={reducedMotion}
          />
        </>
      )}

      <SceneExtensionAnchor>{extensionSlot}</SceneExtensionAnchor>
    </>
  );
}
