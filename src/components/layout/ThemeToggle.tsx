"use client";

import { useTheme } from "next-themes";
import { useHasMounted } from "@/hooks/useHasMounted";

export function ThemeToggle() {
  const mounted = useHasMounted();
  const { resolvedTheme, setTheme } = useTheme();

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-9 w-[88px] rounded-full border border-hairline bg-surface/60"
      />
    );
  }

  const isDark = resolvedTheme !== "light";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={!isDark}
      className="group inline-flex h-9 items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 text-xs font-medium tracking-wide text-ink backdrop-blur-md transition-colors duration-200 hover:border-hairline-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
    >
      <span className="relative flex h-3.5 w-3.5 items-center justify-center">
        {isDark ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            className="h-3.5 w-3.5 text-ink transition-transform duration-300 group-hover:rotate-12"
          >
            <circle cx="12" cy="12" r="4.25" />
            <path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            className="h-3.5 w-3.5 text-ink transition-transform duration-300 group-hover:-rotate-12"
          >
            <path d="M20.2 14.5A8.2 8.2 0 0 1 9.5 3.8a8.4 8.4 0 1 0 10.7 10.7Z" />
          </svg>
        )}
      </span>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary group-hover:text-ink">
        {isDark ? "Light" : "Dark"}
      </span>
    </button>
  );
}
