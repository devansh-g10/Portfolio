"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_THEMES, type QualityTier, type ThemeMode } from "@/config/scene";
import { introMotionState } from "@/lib/intro/introStore";
import { createSeededRandom } from "@/lib/math/seededRandom";

interface HyperspaceStreaksProps {
  themeMode: ThemeMode;
  qualityTier: QualityTier;
  reducedMotion: boolean;
}

const STREAK_VERTEX_SHADER = /* glsl */ `
  uniform float uWarp;
  uniform float uTravel;

  attribute float aEndpoint;
  attribute float aSpeed;
  attribute float aSeed;

  varying float vEndpoint;
  varying float vSeed;
  varying float vWarp;

  void main() {
    vEndpoint = aEndpoint;
    vSeed = aSeed;
    vWarp = uWarp;

    float tunnelDepth = 64.0;
    // Wrap Z inside [-36, +28] so streaks stream continuously past the camera
    float wrappedZ = mod(position.z + uTravel * (0.7 + aSpeed * 0.85) + 36.0, tunnelDepth) - 36.0;

    // Elongate tail backward along -Z proportional to uWarp
    float streakLength = (1.6 + aSpeed * 4.4) * uWarp * aEndpoint;
    float finalZ = wrappedZ - streakLength;

    // Subtle radial flare at peak warp
    float radialExpand = 1.0 + uWarp * 0.14 * (1.0 - aEndpoint);
    vec3 pos = vec3(position.x * radialExpand, position.y * radialExpand, finalZ);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const STREAK_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorHead;
  uniform vec3 uColorTail;
  uniform float uAlphaScale;

  varying float vEndpoint;
  varying float vSeed;
  varying float vWarp;

  void main() {
    if (vWarp < 0.005) discard;

    float tailFade = pow(1.0 - vEndpoint, 1.55);
    vec3 color = mix(uColorHead, uColorTail, vEndpoint * 0.75 + vSeed * 0.25);
    float alpha = tailFade * vWarp * uAlphaScale;

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;

export function HyperspaceStreaks({
  themeMode,
  qualityTier,
  reducedMotion,
}: HyperspaceStreaksProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const count = qualityTier === "high" ? 900 : qualityTier === "balanced" ? 600 : 320;

  const targetHead = useMemo(() => new THREE.Color(), []);
  const targetTail = useMemo(() => new THREE.Color(), []);

  const geometry = useMemo(() => {
    const rand = createSeededRandom(73109);
    const vertexCount = count * 2;
    const positions = new Float32Array(vertexCount * 3);
    const endpoints = new Float32Array(vertexCount);
    const speeds = new Float32Array(vertexCount);
    const seeds = new Float32Array(vertexCount);

    for (let i = 0; i < count; i += 1) {
      const angle = rand() * Math.PI * 2;
      // Keep central sightline clear; frame periphery with radial star tunnels
      const radius = 1.25 + Math.pow(rand(), 0.75) * 14.5;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.82;
      const z = -36 + rand() * 64;
      const speed = 0.55 + rand() * 1.1;
      const seed = rand();

      for (let v = 0; v < 2; v += 1) {
        const idx = i * 2 + v;
        const i3 = idx * 3;
        positions[i3] = x;
        positions[i3 + 1] = y;
        positions[i3 + 2] = z;
        endpoints[idx] = v;
        speeds[idx] = speed;
        seeds[idx] = seed;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aEndpoint", new THREE.BufferAttribute(endpoints, 1));
    geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    return geo;
  }, [count]);

  const shaderArgs = useMemo(() => {
    const initial = SCENE_THEMES.dark;
    return {
      uniforms: {
        uWarp: { value: 0 },
        uTravel: { value: 0 },
        uColorHead: { value: new THREE.Color(initial.starPrimary) },
        uColorTail: { value: new THREE.Color(initial.starSecondary) },
        uAlphaScale: { value: 0.78 },
      },
      vertexShader: STREAK_VERTEX_SHADER,
      fragmentShader: STREAK_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useEffect(() => {
    const material = materialRef.current;
    if (!material) return;
    material.blending =
      themeMode === "dark" ? THREE.AdditiveBlending : THREE.NormalBlending;
    material.needsUpdate = true;
  }, [themeMode]);

  useFrame((_, rawDelta) => {
    const material = materialRef.current;
    if (!material) return;

    const delta = Math.min(rawDelta, 0.05);
    const palette = SCENE_THEMES[themeMode];

    targetHead.set(palette.starPrimary);
    targetTail.set(palette.starSecondary);

    const rate = reducedMotion ? 1 : 1 - Math.exp(-6 * delta);
    material.uniforms.uColorHead.value.lerp(targetHead, rate);
    material.uniforms.uColorTail.value.lerp(targetTail, rate);
    material.uniforms.uAlphaScale.value = themeMode === "dark" ? 0.82 : 0.56;

    if (!reducedMotion && introMotionState.warpIntensity > 0.005) {
      introMotionState.warpTravel += delta * (14 + introMotionState.warpIntensity * 38);
    }

    material.uniforms.uWarp.value = reducedMotion ? 0 : introMotionState.warpIntensity;
    material.uniforms.uTravel.value = introMotionState.warpTravel;
  });

  return (
    <lineSegments
      name="hyperspace-streaks"
      geometry={geometry}
      frustumCulled={false}
    >
      <shaderMaterial ref={materialRef} args={[shaderArgs]} />
    </lineSegments>
  );
}
