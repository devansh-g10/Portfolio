"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_THEMES, type ThemeMode } from "@/config/scene";
import { createSeededRandom } from "@/lib/math/seededRandom";
import { scrollEnvironmentState, scrollState } from "@/lib/scroll/scrollStore";

interface InstancedDustFieldProps {
  count: number;
  themeMode: ThemeMode;
  reducedMotion: boolean;
}

interface DustParticleSeed {
  baseX: number;
  baseY: number;
  baseZ: number;
  scale: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  rotSpeedX: number;
  rotSpeedY: number;
  driftRadius: number;
  driftSpeed: number;
  phase: number;
}

export function InstancedDustField({
  count,
  themeMode,
  reducedMotion,
}: InstancedDustFieldProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  const scratchDummy = useMemo(() => new THREE.Object3D(), []);
  const targetColor = useMemo(() => new THREE.Color(), []);
  const targetEmissive = useMemo(() => new THREE.Color(), []);
  const hasSeededStaticRef = useRef(false);

  const geometry = useMemo(() => new THREE.OctahedronGeometry(1, 0), []);

  const particles = useMemo<DustParticleSeed[]>(() => {
    const rand = createSeededRandom(98173);
    const items: DustParticleSeed[] = [];

    for (let i = 0; i < count; i += 1) {
      const angle = rand() * Math.PI * 2;
      const radial = 2.1 + Math.pow(rand(), 0.78) * 11.5;

      items.push({
        baseX: Math.cos(angle) * radial,
        baseY: (rand() - 0.5) * 9.5,
        baseZ: -16 + rand() * 25,
        scale: 0.014 + Math.pow(rand(), 2.1) * 0.042,
        rotX: rand() * Math.PI * 2,
        rotY: rand() * Math.PI * 2,
        rotZ: rand() * Math.PI * 2,
        rotSpeedX: (rand() - 0.5) * 0.35,
        rotSpeedY: (rand() - 0.5) * 0.45,
        driftRadius: 0.08 + rand() * 0.24,
        driftSpeed: 0.16 + rand() * 0.32,
        phase: rand() * Math.PI * 2,
      });
    }

    return items;
  }, [count]);

  useEffect(() => {
    hasSeededStaticRef.current = false;
  }, [particles, reducedMotion]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, rawDelta) => {
    const mesh = meshRef.current;
    const material = materialRef.current;
    if (!mesh || !material) return;

    const delta = Math.min(rawDelta, 0.05);
    const palette = SCENE_THEMES[themeMode];

    targetColor.set(palette.dustColor);
    targetEmissive.set(palette.dustEmissive);

    const colorRate = reducedMotion ? 1 : 1 - Math.exp(-5 * delta);
    material.color.lerp(targetColor, colorRate);
    material.emissive.lerp(targetEmissive, colorRate);

    if (reducedMotion && hasSeededStaticRef.current) {
      return;
    }

    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const scrollOffset = scrollState.progress * 2.1;
    const pointerParallaxX = reducedMotion ? 0 : scrollState.pointerX * 0.25;
    const pointerParallaxY = reducedMotion ? 0 : scrollState.pointerY * 0.18;

    mesh.rotation.y = THREE.MathUtils.damp(
      mesh.rotation.y,
      scrollEnvironmentState.dustTiltY * 0.22,
      4.5,
      delta
    );

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      const angle = t * p.driftSpeed + p.phase;

      scratchDummy.position.set(
        p.baseX + Math.cos(angle) * p.driftRadius + pointerParallaxX,
        p.baseY + Math.sin(angle * 0.85) * p.driftRadius + pointerParallaxY,
        p.baseZ + scrollOffset
      );

      scratchDummy.rotation.set(
        p.rotX + t * p.rotSpeedX,
        p.rotY + t * p.rotSpeedY,
        p.rotZ
      );

      scratchDummy.scale.setScalar(p.scale);
      scratchDummy.updateMatrix();
      mesh.setMatrixAt(i, scratchDummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
    hasSeededStaticRef.current = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      name="instanced-dust-field"
      args={[geometry, undefined, count]}
      frustumCulled={false}
    >
      <meshStandardMaterial
        ref={materialRef}
        color={SCENE_THEMES.dark.dustColor}
        emissive={SCENE_THEMES.dark.dustEmissive}
        emissiveIntensity={0.35}
        roughness={0.38}
        metalness={0.76}
        transparent
        opacity={0.72}
      />
    </instancedMesh>
  );
}
