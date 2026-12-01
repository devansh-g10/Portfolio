"use client";

import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Canvas } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { INTRO_CAMERA_START } from "@/config/intro";
import { CAMERA_CHOREOGRAPHY, type ThemeMode } from "@/config/scene";
import { useHasMounted } from "@/hooks/useHasMounted";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScenePerformance } from "@/hooks/useScenePerformance";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import {
  getIntroPhaseSnapshot,
  markSceneReady,
} from "@/lib/intro/introStore";
import { SpaceScene } from "./SpaceScene";
import { WebGLFallback } from "./WebGLFallback";

interface BoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Gracefully degrade to architectural fallback without breaking page UX.
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function PersistentCanvas() {
  const mounted = useHasMounted();
  const webglSupport = useWebGLSupport();
  const reducedMotion = useReducedMotion();
  const quality = useScenePerformance();
  const { resolvedTheme } = useTheme();

  const [contextLost, setContextLost] = useState(false);
  const [adaptiveScale, setAdaptiveScale] = useState(1);
  const cleanupContextRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (webglSupport === "unsupported" || contextLost) {
      markSceneReady();
    }
  }, [webglSupport, contextLost]);

  useEffect(() => {
    return () => {
      cleanupContextRef.current?.();
      cleanupContextRef.current = null;
    };
  }, []);

  const handleAdaptDpr = useCallback((factor: number) => {
    const next = Math.min(1, Math.max(0.55, Number(factor.toFixed(2))));
    setAdaptiveScale(next);
  }, []);

  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      cleanupContextRef.current?.();
      const canvas = gl.domElement;

      const onLost = (event: Event) => {
        event.preventDefault();
        setContextLost(true);
      };

      const onRestored = () => {
        setContextLost(false);
      };

      canvas.addEventListener("webglcontextlost", onLost, false);
      canvas.addEventListener("webglcontextrestored", onRestored, false);

      cleanupContextRef.current = () => {
        canvas.removeEventListener("webglcontextlost", onLost, false);
        canvas.removeEventListener("webglcontextrestored", onRestored, false);
      };
    },
    []
  );

  if (!mounted || webglSupport === "pending") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-canvas"
      />
    );
  }

  if (webglSupport === "unsupported" || contextLost) {
    return (
      <WebGLFallback
        reason={webglSupport === "unsupported" ? "unsupported" : "context-lost"}
      />
    );
  }

  const themeMode: ThemeMode = resolvedTheme === "light" ? "light" : "dark";
  const [minDpr, maxDpr] = quality.dprRange;
  const activeMaxDpr = Math.max(minDpr, minDpr + (maxDpr - minDpr) * adaptiveScale);
  const startFromIntro = !reducedMotion && getIntroPhaseSnapshot() !== "complete";
  const initialCameraPos = startFromIntro
    ? INTRO_CAMERA_START.position
    : CAMERA_CHOREOGRAPHY.positions[0];
  const initialCameraFov = startFromIntro
    ? INTRO_CAMERA_START.fov
    : CAMERA_CHOREOGRAPHY.fov;

  return (
    <WebGLErrorBoundary fallback={<WebGLFallback reason="error" />}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-dvh w-full select-none"
      >
        <Canvas
          dpr={[minDpr, activeMaxDpr]}
          frameloop={reducedMotion ? "demand" : "always"}
          camera={{
            fov: initialCameraFov,
            near: 0.1,
            far: 160,
            position: [...initialCameraPos],
          }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.04,
          }}
          onCreated={handleCreated}
          fallback={<WebGLFallback reason="unsupported" />}
        >
          <SpaceScene
            themeMode={themeMode}
            quality={quality}
            reducedMotion={reducedMotion}
            onAdaptDpr={handleAdaptDpr}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
