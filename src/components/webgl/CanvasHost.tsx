"use client";

import dynamic from "next/dynamic";

const PersistentCanvas = dynamic(() => import("./PersistentCanvas"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-canvas"
    />
  ),
});

export function CanvasHost() {
  return <PersistentCanvas />;
}
