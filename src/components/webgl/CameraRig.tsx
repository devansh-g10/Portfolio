"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sampleChapterStateInto } from "@/config/chapters";
import { INTRO_CAMERA_START } from "@/config/intro";
import { CAMERA_CHOREOGRAPHY } from "@/config/scene";
import { introMotionState } from "@/lib/intro/introStore";
import {
  clamp01,
  scrollEnvironmentState,
  scrollState,
} from "@/lib/scroll/scrollStore";

interface CameraRigProps {
  reducedMotion: boolean;
}

export function CameraRig({ reducedMotion }: CameraRigProps) {
  const smoothedProgressRef = useRef(0);
  const hasSnappedInitialRef = useRef(false);
  const smoothedPointerRef = useRef({ x: 0, y: 0 });
  const smoothedLookAtRef = useRef(
    new THREE.Vector3(...CAMERA_CHOREOGRAPHY.targets[0])
  );

  const scratchPos = useMemo(() => new THREE.Vector3(), []);
  const scratchTarget = useMemo(() => new THREE.Vector3(), []);
  const introStartVec = useMemo(
    () => new THREE.Vector3(...INTRO_CAMERA_START.position),
    []
  );
  const introTargetVec = useMemo(
    () => new THREE.Vector3(...INTRO_CAMERA_START.target),
    []
  );

  const positionCurve = useMemo(() => {
    const vectors = CAMERA_CHOREOGRAPHY.positions.map(
      ([x, y, z]) => new THREE.Vector3(x, y, z)
    );
    return new THREE.CatmullRomCurve3(vectors, false, "catmullrom", 0.5);
  }, []);

  const targetCurve = useMemo(() => {
    const vectors = CAMERA_CHOREOGRAPHY.targets.map(
      ([x, y, z]) => new THREE.Vector3(x, y, z)
    );
    return new THREE.CatmullRomCurve3(vectors, false, "catmullrom", 0.5);
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const activeCamera = state.camera;
    const aspect = state.size.width / Math.max(1, state.size.height);
    const portraitZOffset = aspect < 0.78 ? 1.55 : 0;

    if (reducedMotion) {
      const t = clamp01(scrollState.progress);
      smoothedProgressRef.current = t;
      sampleChapterStateInto(t, scrollEnvironmentState);
      positionCurve.getPointAt(t, scratchPos);
      targetCurve.getPointAt(t, scratchTarget);

      if (
        activeCamera instanceof THREE.PerspectiveCamera &&
        Math.abs(activeCamera.fov - scrollEnvironmentState.fov) > 0.05
      ) {
        activeCamera.fov = scrollEnvironmentState.fov;
        activeCamera.updateProjectionMatrix();
      }

      activeCamera.position.set(
        scratchPos.x,
        scratchPos.y,
        scratchPos.z + portraitZOffset
      );
      activeCamera.lookAt(scratchTarget);
      activeCamera.rotation.z = 0;
      return;
    }

    const mix = clamp01(introMotionState.cameraMix);

    // If page loaded directly past intro (e.g. reload mid-scroll), snap initial progress immediately.
    if (!hasSnappedInitialRef.current && mix >= 0.999) {
      hasSnappedInitialRef.current = true;
      smoothedProgressRef.current = clamp01(scrollState.progress);
    }

    // Smoothly damp normalized scroll progress so rapid forward/reverse scroll stays fluid.
    smoothedProgressRef.current = clamp01(
      THREE.MathUtils.damp(
        smoothedProgressRef.current,
        scrollState.progress,
        6.0,
        delta
      )
    );

    const progress = smoothedProgressRef.current;
    sampleChapterStateInto(progress, scrollEnvironmentState);
    positionCurve.getPointAt(progress, scratchPos);
    targetCurve.getPointAt(progress, scratchTarget);

    if (mix < 0.999) {
      scratchPos.lerpVectors(introStartVec, scratchPos, mix);
      scratchTarget.lerpVectors(introTargetVec, scratchTarget, mix);
    }

    // Smooth mouse-based parallax (handed over seamlessly once camera lands at Zenith)
    const ptr = smoothedPointerRef.current;
    ptr.x = THREE.MathUtils.damp(ptr.x, scrollState.pointerX * mix, 3.8, delta);
    ptr.y = THREE.MathUtils.damp(ptr.y, scrollState.pointerY * mix, 3.8, delta);

    const { parallaxStrength, idleDrift } = CAMERA_CHOREOGRAPHY;
    const elapsed = state.clock.elapsedTime;

    // Slow ambient breathing camera drift
    const driftX =
      Math.sin(elapsed * idleDrift.frequency) *
      idleDrift.amplitudeX *
      (0.35 + 0.65 * mix);
    const driftY =
      Math.cos(elapsed * idleDrift.frequency * 0.78) *
      idleDrift.amplitudeY *
      (0.35 + 0.65 * mix);

    const desiredX = scratchPos.x + ptr.x * parallaxStrength.x + driftX;
    const desiredY = scratchPos.y + ptr.y * parallaxStrength.y + driftY;
    const desiredZ = scratchPos.z + portraitZOffset;

    if (mix < 0.999) {
      // Follow centralized GSAP cameraMix directly during hyperspace dive for exact timing sync.
      activeCamera.position.set(desiredX, desiredY, desiredZ);
    } else {
      activeCamera.position.x = THREE.MathUtils.damp(
        activeCamera.position.x,
        desiredX,
        5.0,
        delta
      );
      activeCamera.position.y = THREE.MathUtils.damp(
        activeCamera.position.y,
        desiredY,
        5.0,
        delta
      );
      activeCamera.position.z = THREE.MathUtils.damp(
        activeCamera.position.z,
        desiredZ,
        5.5,
        delta
      );
    }

    if (activeCamera instanceof THREE.PerspectiveCamera) {
      const baseFov =
        mix < 0.999
          ? THREE.MathUtils.lerp(
              introMotionState.cameraFov,
              scrollEnvironmentState.fov,
              mix
            )
          : scrollEnvironmentState.fov;
      const targetFov = baseFov + introMotionState.warpIntensity * 6.5;
      if (Math.abs(activeCamera.fov - targetFov) > 0.01) {
        activeCamera.fov = THREE.MathUtils.damp(
          activeCamera.fov,
          targetFov,
          8,
          delta
        );
        activeCamera.updateProjectionMatrix();
      }
    }

    const lookAt = smoothedLookAtRef.current;
    lookAt.x = THREE.MathUtils.damp(
      lookAt.x,
      scratchTarget.x + ptr.x * 0.16,
      4.5,
      delta
    );
    lookAt.y = THREE.MathUtils.damp(
      lookAt.y,
      scratchTarget.y + ptr.y * 0.12,
      4.5,
      delta
    );
    lookAt.z = THREE.MathUtils.damp(lookAt.z, scratchTarget.z, 5.0, delta);

    activeCamera.lookAt(lookAt);

    // Combine subtle chapter banking roll and lateral cursor parallax roll
    const desiredRoll =
      scrollEnvironmentState.roll * mix - ptr.x * parallaxStrength.roll;
    activeCamera.rotation.z = THREE.MathUtils.damp(
      activeCamera.rotation.z,
      desiredRoll,
      3.8,
      delta
    );
  });

  return null;
}
