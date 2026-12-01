"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_THEMES, type ThemeMode } from "@/config/scene";
import { scrollEnvironmentState, scrollState } from "@/lib/scroll/scrollStore";

interface AtmosphericGlowProps {
  themeMode: ThemeMode;
  reducedMotion: boolean;
}

const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uOpacity;
  uniform float uReducedMotion;
  uniform vec2 uPointer;
  uniform vec3 uColorCore;
  uniform vec3 uColorEdge;
  uniform vec3 uColorRim;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p *= 2.02;
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 center = vec2(0.5 + uPointer.x * 0.03, 0.48 + uPointer.y * 0.025);
    vec2 delta = vUv - center;
    delta.x *= 1.35;

    float radialDist = length(delta);

    float animatedTime = mix(uTime * 0.06, 0.0, uReducedMotion);
    vec2 flowUv = vUv * 2.8 + vec2(animatedTime, -animatedTime * 0.65 + uScroll * 0.35);
    float nebula = fbm(flowUv);
    float secondary = fbm(flowUv * 1.65 - vec2(animatedTime * 0.7, 0.0));

    // Smooth atmospheric core glow with subtle volumetric horizon falloff
    float coreGlow = exp(-radialDist * 3.15) * (0.72 + 0.38 * nebula);
    float rimArc = smoothstep(0.58, 0.24, abs(radialDist - 0.34)) * (0.25 + 0.45 * secondary);
    float outerVignette = smoothstep(0.95, 0.12, radialDist);
    float rectFade = smoothstep(0.0, 0.16, vUv.x) *
      smoothstep(1.0, 0.84, vUv.x) *
      smoothstep(0.0, 0.16, vUv.y) *
      smoothstep(1.0, 0.84, vUv.y);

    vec3 color = mix(uColorEdge, uColorCore, clamp(coreGlow * 1.15, 0.0, 1.0));
    color = mix(color, uColorRim, clamp(rimArc * 0.42, 0.0, 0.55));

    float alpha = clamp((coreGlow * 0.85 + rimArc * 0.28) * outerVignette * rectFade * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;

export function AtmosphericGlow({
  themeMode,
  reducedMotion,
}: AtmosphericGlowProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  const targetCore = useMemo(() => new THREE.Color(), []);
  const targetEdge = useMemo(() => new THREE.Color(), []);
  const targetRim = useMemo(() => new THREE.Color(), []);

  const geometry = useMemo(() => new THREE.PlaneGeometry(76, 48, 1, 1), []);

  const shaderArgs = useMemo(() => {
    const initial = SCENE_THEMES.dark;
    return {
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uOpacity: { value: initial.glowOpacity },
        uReducedMotion: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uColorCore: { value: new THREE.Color(initial.glowCore) },
        uColorEdge: { value: new THREE.Color(initial.glowEdge) },
        uColorRim: { value: new THREE.Color(initial.glowRim) },
      },
      vertexShader: ATMOSPHERE_VERTEX_SHADER,
      fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, rawDelta) => {
    const material = materialRef.current;
    if (!material) return;

    const delta = Math.min(rawDelta, 0.05);
    const palette = SCENE_THEMES[themeMode];

    targetCore.set(palette.glowCore);
    targetEdge.set(palette.glowEdge);
    targetRim.set(palette.glowRim);

    const rate = reducedMotion ? 1 : 1 - Math.exp(-4.5 * delta);
    material.uniforms.uColorCore.value.lerp(targetCore, rate);
    material.uniforms.uColorEdge.value.lerp(targetEdge, rate);
    material.uniforms.uColorRim.value.lerp(targetRim, rate);
    material.uniforms.uOpacity.value = THREE.MathUtils.lerp(
      material.uniforms.uOpacity.value,
      palette.glowOpacity * scrollEnvironmentState.glowOpacityMultiplier,
      rate
    );

    material.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    material.uniforms.uReducedMotion.value = reducedMotion ? 1 : 0;
    material.uniforms.uScroll.value = THREE.MathUtils.damp(
      material.uniforms.uScroll.value,
      scrollState.progress,
      5,
      delta
    );

    const ptrX = reducedMotion ? 0 : scrollState.pointerX;
    const ptrY = reducedMotion ? 0 : scrollState.pointerY;
    material.uniforms.uPointer.value.x = THREE.MathUtils.damp(
      material.uniforms.uPointer.value.x,
      ptrX,
      3.5,
      delta
    );
    material.uniforms.uPointer.value.y = THREE.MathUtils.damp(
      material.uniforms.uPointer.value.y,
      ptrY,
      3.5,
      delta
    );

    if (meshRef.current) {
      meshRef.current.position.z = -14 - scrollState.progress * 3.2;
      meshRef.current.scale.setScalar(
        THREE.MathUtils.damp(
          meshRef.current.scale.x,
          scrollEnvironmentState.glowScale,
          4.2,
          delta
        )
      );
    }
  });

  return (
    <mesh
      ref={meshRef}
      name="atmospheric-glow"
      position={[0, 0.1, -14]}
      geometry={geometry}
    >
      <shaderMaterial ref={materialRef} args={[shaderArgs]} />
    </mesh>
  );
}
