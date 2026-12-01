"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_THEMES, type ThemeMode } from "@/config/scene";
import { introMotionState } from "@/lib/intro/introStore";
import { createSeededRandom } from "@/lib/math/seededRandom";
import { scrollState } from "@/lib/scroll/scrollStore";

interface ProceduralStarsProps {
  count: number;
  themeMode: ThemeMode;
  reducedMotion: boolean;
}

const STAR_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScroll;
  uniform float uWarp;
  uniform float uReducedMotion;
  uniform vec2 uPointer;

  attribute float aScale;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aColorMix;

  varying float vTwinkle;
  varying float vColorMix;
  varying float vDepthFade;

  void main() {
    vColorMix = aColorMix;

    vec3 pos = position;

    // Subtle parallax offset scaled by star distance from camera plane
    float depthFactor = clamp((-pos.z + 18.0) / 70.0, 0.08, 1.0);
    pos.x += uPointer.x * (0.45 * (1.0 - depthFactor));
    pos.y += uPointer.y * (0.32 * (1.0 - depthFactor));

    // Gentle forward cosmic drift along scroll progression + hyperspace surge
    pos.z += uScroll * (2.6 * depthFactor) + uWarp * (6.0 * depthFactor);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = max(1.0, -mvPosition.z);

    float twinkleOsc = 0.72 + 0.28 * sin(uTime * aSpeed + aPhase);
    vTwinkle = mix(twinkleOsc, 0.9, uReducedMotion);

    // Distance attenuation to prevent harsh clipping near camera
    vDepthFade = smoothstep(2.2, 11.0, dist) * (1.0 - smoothstep(56.0, 82.0, dist));

    float pointSize = aScale * uPixelRatio * (118.0 / dist);
    gl_PointSize = clamp(pointSize, 1.15, 8.5);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const STAR_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorWarm;
  uniform float uAlpha;

  varying float vTwinkle;
  varying float vColorMix;
  varying float vDepthFade;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    // Anti-aliased soft stellar core + gentle halo
    float core = exp(-dist * 9.5);
    float halo = smoothstep(0.5, 0.04, dist) * 0.48;
    float intensity = clamp(core + halo, 0.0, 1.0);

    vec3 starTint = vColorMix < 0.55
      ? mix(uColorPrimary, uColorSecondary, vColorMix / 0.55)
      : mix(uColorSecondary, uColorWarm, (vColorMix - 0.55) / 0.45);

    float alpha = intensity * vTwinkle * vDepthFade * uAlpha;
    gl_FragColor = vec4(starTint, alpha);
  }
`;

export function ProceduralStars({
  count,
  themeMode,
  reducedMotion,
}: ProceduralStarsProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { gl } = useThree();

  const targetPrimary = useMemo(() => new THREE.Color(), []);
  const targetSecondary = useMemo(() => new THREE.Color(), []);
  const targetWarm = useMemo(() => new THREE.Color(), []);

  const geometry = useMemo(() => {
    const rand = createSeededRandom(42071);
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const speeds = new Float32Array(count);
    const colorMix = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      // Distribute stars in a wide cylindrical/spherical volume leaving a clear camera corridor.
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const radius = 14 + Math.pow(rand(), 0.72) * 58;

      let x = radius * Math.sin(phi) * Math.cos(theta);
      let y = radius * Math.sin(phi) * Math.sin(theta) * 0.78;
      const z = radius * Math.cos(phi) - 14;

      // Push stars slightly out of the central foreground tunnel so hero typography reads crisply.
      const radialXY = Math.hypot(x, y);
      if (z > -8 && radialXY < 4.5) {
        const push = (4.5 - radialXY) + 1.5;
        const angle = Math.atan2(y, x);
        x += Math.cos(angle) * push;
        y += Math.sin(angle) * push;
      }

      const i3 = i * 3;
      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      // Power-law scale distribution: many fine stars, few prominent beacons.
      scales[i] = 0.55 + Math.pow(rand(), 3.2) * 2.4;
      phases[i] = rand() * Math.PI * 2;
      speeds[i] = 0.45 + rand() * 1.15;
      colorMix[i] = rand();
    }

    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    buffer.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    buffer.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    buffer.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    buffer.setAttribute("aColorMix", new THREE.BufferAttribute(colorMix, 1));
    return buffer;
  }, [count]);

  const shaderArgs = useMemo(() => {
    const initial = SCENE_THEMES.dark;
    return {
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: 1 },
        uScroll: { value: 0 },
        uWarp: { value: 0 },
        uReducedMotion: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uColorPrimary: { value: new THREE.Color(initial.starPrimary) },
        uColorSecondary: { value: new THREE.Color(initial.starSecondary) },
        uColorWarm: { value: new THREE.Color(initial.starWarm) },
        uAlpha: { value: initial.starAlpha },
      },
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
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
    targetSecondary.set(palette.starSecondary);
    targetWarm.set(palette.starWarm);

    const lerpRate = reducedMotion ? 1 : 1 - Math.exp(-5 * delta);
    material.uniforms.uColorPrimary.value.lerp(targetPrimary, lerpRate);
    material.uniforms.uColorSecondary.value.lerp(targetSecondary, lerpRate);
    material.uniforms.uColorWarm.value.lerp(targetWarm, lerpRate);
    material.uniforms.uAlpha.value = THREE.MathUtils.lerp(
      material.uniforms.uAlpha.value,
      palette.starAlpha,
      lerpRate
    );

    material.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    material.uniforms.uPixelRatio.value = Math.min(gl.getPixelRatio(), 2);
    material.uniforms.uReducedMotion.value = reducedMotion ? 1 : 0;
    material.uniforms.uWarp.value = reducedMotion ? 0 : introMotionState.warpIntensity;
    material.uniforms.uScroll.value = THREE.MathUtils.damp(
      material.uniforms.uScroll.value,
      scrollState.progress,
      6,
      delta
    );

    const targetPtrX = reducedMotion ? 0 : scrollState.pointerX;
    const targetPtrY = reducedMotion ? 0 : scrollState.pointerY;
    material.uniforms.uPointer.value.x = THREE.MathUtils.damp(
      material.uniforms.uPointer.value.x,
      targetPtrX,
      4.5,
      delta
    );
    material.uniforms.uPointer.value.y = THREE.MathUtils.damp(
      material.uniforms.uPointer.value.y,
      targetPtrY,
      4.5,
      delta
    );

    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.008;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.025) * 0.02;
    }
  });

  return (
    <points
      ref={pointsRef}
      name="procedural-starfield"
      geometry={geometry}
      frustumCulled={false}
    >
      <shaderMaterial ref={materialRef} args={[shaderArgs]} />
    </points>
  );
}
