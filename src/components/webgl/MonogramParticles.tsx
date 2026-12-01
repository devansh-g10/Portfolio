"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_THEMES, type QualityTier, type ThemeMode } from "@/config/scene";
import { introMotionState } from "@/lib/intro/introStore";
import { buildMonogramParticleBuffers } from "@/lib/webgl/monogramGeometry";

interface MonogramParticlesProps {
  themeMode: ThemeMode;
  qualityTier: QualityTier;
  reducedMotion: boolean;
}

const MONOGRAM_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uFormation;
  uniform float uDispersal;
  uniform float uPixelRatio;
  uniform float uScaleFactor;

  attribute vec3 aScatterPos;
  attribute float aScale;
  attribute float aDelay;
  attribute float aSeed;

  varying float vSeed;
  varying float vProgress;
  varying float vDispersal;

  void main() {
    vSeed = aSeed;
    vDispersal = uDispersal;

    // Staggered smooth convergence per particle
    float span = max(0.25, 1.0 - aDelay);
    float localT = clamp((uFormation - aDelay) / span, 0.0, 1.0);
    // Quintic ease-out for magnetic architectural lock-in
    float inv = 1.0 - localT;
    float eased = 1.0 - inv * inv * inv * inv * inv;
    vProgress = eased;

    vec3 target = position * uScaleFactor;
    vec3 scatter = aScatterPos;

    // Tangential spiral curl that decays cleanly as particles settle into "DM"
    float swirl = (1.0 - eased) * (1.75 + aSeed * 1.45);
    float c = cos(swirl);
    float s = sin(swirl);
    vec3 swirledScatter = vec3(
      scatter.x * c - scatter.y * s,
      scatter.x * s + scatter.y * c,
      scatter.z
    );

    vec3 pos = mix(swirledScatter, target, eased);

    // Subtle organic breathing when formed
    float breath = sin(uTime * 1.6 + aSeed * 6.2831) * 0.012 * eased * (1.0 - uDispersal);
    pos.z += breath;

    // Radial hyperspace dispersal toward camera lens during warp transition
    if (uDispersal > 0.001) {
      float radialAngle = atan(pos.y, pos.x + 0.0001);
      float burst = uDispersal * uDispersal;
      pos.x += cos(radialAngle) * (1.8 + aSeed * 3.2) * burst;
      pos.y += sin(radialAngle) * (1.8 + aSeed * 3.2) * burst;
      pos.z += (6.5 + aSeed * 8.5) * burst;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = max(1.0, -mvPosition.z);

    float sizeMix = mix(0.85, 1.15, eased);
    float pointSize = aScale * sizeMix * uPixelRatio * (46.0 / dist);
    gl_PointSize = clamp(pointSize, 1.35, 7.5);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const MONOGRAM_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorPrimary;
  uniform vec3 uColorAccent;
  uniform float uOpacity;

  varying float vSeed;
  varying float vProgress;
  varying float vDispersal;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    float core = exp(-dist * 8.2);
    float halo = smoothstep(0.5, 0.06, dist) * 0.45;
    float alphaShape = clamp(core + halo, 0.0, 1.0);

    vec3 tint = mix(uColorPrimary, uColorAccent, smoothstep(0.3, 0.95, vSeed) * 0.55);

    float formAlpha = mix(0.32, 1.0, vProgress);
    float disperseFade = 1.0 - smoothstep(0.15, 0.95, vDispersal);
    float alpha = alphaShape * formAlpha * disperseFade * uOpacity;

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(tint, alpha);
  }
`;

export function MonogramParticles({
  themeMode,
  qualityTier,
  reducedMotion,
}: MonogramParticlesProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { gl } = useThree();

  const count = qualityTier === "high" ? 2400 : qualityTier === "balanced" ? 1650 : 950;

  const targetPrimary = useMemo(() => new THREE.Color(), []);
  const targetAccent = useMemo(() => new THREE.Color(), []);

  const geometry = useMemo(() => {
    const buffers = buildMonogramParticleBuffers(count);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(buffers.targetPositions, 3)
    );
    geo.setAttribute(
      "aScatterPos",
      new THREE.BufferAttribute(buffers.scatterPositions, 3)
    );
    geo.setAttribute("aScale", new THREE.BufferAttribute(buffers.scales, 1));
    geo.setAttribute("aDelay", new THREE.BufferAttribute(buffers.delays, 1));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(buffers.seeds, 1));
    return geo;
  }, [count]);

  const shaderArgs = useMemo(() => {
    const initial = SCENE_THEMES.dark;
    return {
      uniforms: {
        uTime: { value: 0 },
        uFormation: { value: 0 },
        uDispersal: { value: 0 },
        uPixelRatio: { value: 1 },
        uScaleFactor: { value: 0.92 },
        uColorPrimary: { value: new THREE.Color(initial.starPrimary) },
        uColorAccent: { value: new THREE.Color(initial.starSecondary) },
        uOpacity: { value: 1 },
      },
      vertexShader: MONOGRAM_VERTEX_SHADER,
      fragmentShader: MONOGRAM_FRAGMENT_SHADER,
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

  useFrame((state, rawDelta) => {
    const material = materialRef.current;
    if (!material) return;

    const delta = Math.min(rawDelta, 0.05);
    const palette = SCENE_THEMES[themeMode];

    targetPrimary.set(palette.starPrimary);
    targetAccent.set(
      themeMode === "dark" ? palette.starSecondary : "#355078"
    );

    const rate = reducedMotion ? 1 : 1 - Math.exp(-6 * delta);
    material.uniforms.uColorPrimary.value.lerp(targetPrimary, rate);
    material.uniforms.uColorAccent.value.lerp(targetAccent, rate);

    const aspect = state.size.width / Math.max(1, state.size.height);
    const desiredScale = aspect < 0.78 ? 0.64 : 0.92;

    material.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    material.uniforms.uPixelRatio.value = Math.min(gl.getPixelRatio(), 2);
    material.uniforms.uScaleFactor.value = desiredScale;
    material.uniforms.uFormation.value = introMotionState.formation;
    material.uniforms.uDispersal.value = introMotionState.dispersal;
    material.uniforms.uOpacity.value =
      introMotionState.monogramOpacity * (themeMode === "dark" ? 0.95 : 0.85);
  });

  // Positioned along the sightline between intro start [0, 0.52, 23.5] and target [0, 0, -2.2].
  return (
    <points
      name="monogram-particles"
      position={[0, 0.37, 16.2]}
      geometry={geometry}
      frustumCulled={false}
    >
      <shaderMaterial ref={materialRef} args={[shaderArgs]} />
    </points>
  );
}
