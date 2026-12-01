"use client";

import { useSyncExternalStore } from "react";

export type WebGLSupportState = "pending" | "supported" | "unsupported";

let cachedSupport: WebGLSupportState | null = null;
const emptySubscribe = () => () => {};

function detectWebGL(): WebGLSupportState {
  if (typeof window === "undefined") return "pending";
  if (cachedSupport !== null) return cachedSupport;

  try {
    const canvas = document.createElement("canvas");
    const attributes: WebGLContextAttributes = {
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
      failIfMajorPerformanceCaveat: false,
    };

    const gl2 = canvas.getContext("webgl2", attributes);
    const gl1 = gl2 ? null : canvas.getContext("webgl", attributes);
    const activeContext = gl2 ?? gl1;

    if (!activeContext) {
      cachedSupport = "unsupported";
      return cachedSupport;
    }

    // Release temporary probe context so we do not waste a browser WebGL context slot.
    const loseContext = activeContext.getExtension("WEBGL_lose_context");
    loseContext?.loseContext();

    cachedSupport = "supported";
    return cachedSupport;
  } catch {
    cachedSupport = "unsupported";
    return cachedSupport;
  }
}

export function useWebGLSupport(): WebGLSupportState {
  return useSyncExternalStore(
    emptySubscribe,
    detectWebGL,
    (): WebGLSupportState => "pending"
  );
}
