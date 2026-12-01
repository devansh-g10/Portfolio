"use client";

interface WebGLFallbackProps {
  reason?: "unsupported" | "context-lost" | "error";
}

export function WebGLFallback({ reason = "unsupported" }: WebGLFallbackProps) {
  return (
    <div
      aria-hidden="true"
      data-webgl-fallback={reason}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-canvas transition-colors duration-500"
    >
      {/* Subtle architectural radial atmospheric vignette */}
      <div
        className="absolute inset-0 opacity-80 dark:opacity-90"
        style={{
          background:
            "radial-gradient(ellipse 75% 58% at 50% 42%, var(--glow-ambient, rgba(141, 169, 212, 0.14)) 0%, transparent 72%)",
        }}
      />

      {/* Minimal hairline horizon meridian */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14] dark:opacity-[0.16]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
      >
        <circle
          cx="720"
          cy="450"
          r="310"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <circle
          cx="720"
          cy="450"
          r="520"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          strokeDasharray="3 9"
        />
        <line
          x1="0"
          y1="450"
          x2="1440"
          y2="450"
          stroke="currentColor"
          strokeWidth="0.5"
        />
      </svg>
    </div>
  );
}
