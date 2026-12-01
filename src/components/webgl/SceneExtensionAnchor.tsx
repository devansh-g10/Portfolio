"use client";

import type { ReactNode } from "react";

/**
 * Spatial coordinate anchors reserved for future phases (robot assembly,
 * interactive shader monuments, and section focal points).
 */
export const SCENE_ANCHORS = {
  /** Primary hero centerpiece anchor (Phase 2+ robot stage). */
  robotStage: [0, -0.45, -1.2] as const,
  /** Mid-depth anchor for future custom shader structures. */
  shaderFocal: [0, 0, -4.5] as const,
} as const;

interface SceneExtensionAnchorProps {
  children?: ReactNode;
}

/**
 * Empty structural mount point in Phase 1. Keeps the scene graph cleanly
 * extensible so Phase 2+ 3D models and shaders drop in without refactoring
 * the camera rig or lighting pipeline.
 */
export function SceneExtensionAnchor({ children }: SceneExtensionAnchorProps) {
  return (
    <group name="scene-extension-anchor" position={SCENE_ANCHORS.robotStage}>
      {children}
    </group>
  );
}
