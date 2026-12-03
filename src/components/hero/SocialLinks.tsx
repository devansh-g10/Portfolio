"use client";

import { PERSONAL_PROFILE, type SocialPlatformId } from "@/config/profile";

function SocialIcon({ platform }: { platform: SocialPlatformId }) {
  if (platform === "github") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
      >
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    );
  }

  if (platform === "linkedin") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
    >
      <path d="M15.2 4.8 8.4 11.6a3 3 0 0 0 0 4.2l2.6 2.6a3 3 0 0 0 4.2 0l3.1-3.1" />
      <path d="M11.8 13.7h7.7" />
      <path d="M9.6 6.6 5.2 11a3 3 0 0 0 0 4.2l1.6 1.6" />
    </svg>
  );
}

interface SocialLinksProps {
  className?: string;
  compact?: boolean;
}

export function SocialLinks({
  className = "",
  compact = false,
}: SocialLinksProps) {
  if (PERSONAL_PROFILE.socials.length === 0) {
    return null;
  }

  return (
    <ul
      aria-label="Developer profiles"
      className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}
    >
      {PERSONAL_PROFILE.socials.map((social) => (
        <li key={social.id}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.ariaLabel}
            className="group relative inline-flex items-center gap-2 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary transition-colors duration-200 hover:text-ink focus-visible:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
          >
            <SocialIcon platform={social.id} />
            {!compact && <span>{social.label}</span>}
            <span
              aria-hidden="true"
              className="text-[10px] text-ink-muted opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
            >
              ↗
            </span>
            {/* Animated hairline underline */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
