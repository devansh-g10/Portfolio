"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { type PortfolioChapterId } from "@/config/chapters";
import { PHASE_THREE_ANCHORS, SITE_IDENTITY } from "@/config/site";
import { scrollToChapter, subscribeScroll } from "@/lib/scroll/scrollStore";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isHomeRoute = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    return subscribeScroll((snapshot) => {
      const nextScrolled = snapshot.progress > 0.03;
      const nextActive = snapshot.activeChapterIndex;

      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
    });
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const effectiveActiveIndex = pathname.startsWith("/projects") ? 3 : activeIndex;

  const handleNavigate = (
    chapterId: PortfolioChapterId,
    fallbackProgress: number
  ) => {
    setMobileMenuOpen(false);
    if (!isHomeRoute) {
      router.push(chapterId === "zenith" ? "/" : `/#${chapterId}`);
      return;
    }
    scrollToChapter(chapterId, fallbackProgress);
  };

  return (
    <header
      data-intro-reveal
      data-intro-navbar
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
        scrolled
          ? "border-b border-hairline bg-surface/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12"
      >
        <button
          type="button"
          onClick={() => handleNavigate("zenith", 0)}
          aria-label={`${SITE_IDENTITY.name} — Return to top`}
          className="group inline-flex shrink-0 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline font-display text-[11px] font-semibold tracking-wider text-ink transition-colors duration-250 group-hover:border-ink group-hover:bg-ink group-hover:text-canvas">
            {SITE_IDENTITY.monogram}
          </span>
          <span className="hidden h-3.5 w-px bg-hairline sm:inline-block" />
          <span className="hidden font-sans text-xs font-medium uppercase tracking-[0.18em] text-ink-secondary transition-colors duration-200 group-hover:text-ink sm:inline-block">
            {SITE_IDENTITY.name}
          </span>
        </button>

        {/* Desktop spatial waypoints with animated active & hover underlines */}
        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          {PHASE_THREE_ANCHORS.map((anchor, index) => {
            const isActive = index === effectiveActiveIndex;
            return (
              <button
                key={anchor.id}
                type="button"
                onClick={() => handleNavigate(anchor.id, anchor.progress)}
                aria-current={isActive ? "location" : undefined}
                className={`group relative inline-flex items-center gap-1.5 py-1.5 text-[11px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-ink after:transition-transform after:duration-300 after:ease-out ${
                  isActive
                    ? "text-ink after:scale-x-100"
                    : "text-ink-muted hover:text-ink-secondary after:scale-x-0 hover:after:scale-x-75 focus-visible:after:scale-x-100"
                }`}
              >
                <span className="font-mono text-[10px] tracking-[0.12em] opacity-75">
                  {anchor.index}
                </span>
                <span className="uppercase tracking-[0.14em]">
                  {anchor.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-1 w-1 rounded-full bg-current transition-all duration-250 ${
                    isActive
                      ? "scale-100 opacity-100"
                      : "scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-45"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-spatial-nav"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink backdrop-blur-md transition-colors hover:border-hairline-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal lg:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-4 w-4"
            >
              {mobileMenuOpen ? (
                <path d="M5 5l10 10M15 5L5 15" />
              ) : (
                <path d="M3.5 7h13M3.5 13h13" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile & tablet navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-spatial-nav"
          className="border-y border-hairline bg-canvas/95 px-5 py-5 backdrop-blur-xl sm:px-8 lg:hidden"
        >
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
            {SITE_IDENTITY.phaseTag}
          </p>
          <div className="flex flex-col divide-y divide-hairline">
            {PHASE_THREE_ANCHORS.map((anchor, index) => {
              const isActive = index === effectiveActiveIndex;
              return (
                <button
                  key={anchor.id}
                  type="button"
                  onClick={() => handleNavigate(anchor.id, anchor.progress)}
                  aria-current={isActive ? "location" : undefined}
                  className="flex items-center justify-between py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-ink-muted">
                      {anchor.index}
                    </span>
                    <span
                      className={`text-sm uppercase tracking-[0.16em] ${
                        isActive ? "font-medium text-ink" : "text-ink-secondary"
                      }`}
                    >
                      {anchor.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? "bg-ink" : "bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
