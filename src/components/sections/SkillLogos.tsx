import { useId } from "react";
import type {
  ExpertiseCategoryIconKind,
  SkillLogoId,
} from "@/config/expertise";

/**
 * Crisp category outline icons displayed next to each Bento card title.
 */
export function CategoryOutlineIcon({
  kind,
  className = "h-5 w-5",
}: {
  kind: ExpertiseCategoryIconKind;
  className?: string;
}) {
  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true as const,
  };

  switch (kind) {
    case "ai-ml":
      return (
        <svg {...shared}>
          <path d="M9.5 4.5a2.5 2.5 0 0 1 5 0v.5a2.5 2.5 0 0 1 2 2.45V9a2.5 2.5 0 0 1 2 2.45v1.1A2.5 2.5 0 0 1 16.5 15v1.55a2.5 2.5 0 0 1-2 2.45v.5a2.5 2.5 0 0 1-5 0V19a2.5 2.5 0 0 1-2-2.45V15a2.5 2.5 0 0 1-2-2.45v-1.1A2.5 2.5 0 0 1 7.5 9V7.45A2.5 2.5 0 0 1 9.5 5z" />
          <path d="M12 4.5v15" />
          <circle cx="9.5" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="14.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "languages":
      return (
        <svg {...shared}>
          <polyline points="8 7 3 12 8 17" />
          <polyline points="16 7 21 12 16 17" />
          <line x1="14" y1="5" x2="10" y2="19" />
        </svg>
      );
    case "generative-ai":
      return (
        <svg {...shared}>
          <path d="M12 3l1.9 4.9L19 9.8l-5.1 1.9L12 16.6l-1.9-4.9L5 9.8l5.1-1.9z" />
          <path d="M18.5 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
        </svg>
      );
    case "data-science":
      return (
        <svg {...shared}>
          <path d="M3 3v18h18" />
          <path d="M7 15l4-4 3 3 5-6" />
          <circle cx="19" cy="8" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      );
    case "web-dev":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8" />
          <path d="M3.6 15h16.8" />
          <path d="M12 3a13.5 13.5 0 0 1 0 18a13.5 13.5 0 0 1 0-18z" />
        </svg>
      );
    case "databases":
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" />
          <path d="M4.5 12v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" />
        </svg>
      );
    case "tools":
      return (
        <svg {...shared}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z" />
        </svg>
      );
    case "cs-fundamentals":
      return (
        <svg {...shared}>
          <circle cx="12" cy="5" r="2.2" />
          <circle cx="6.5" cy="17.5" r="2.2" />
          <circle cx="17.5" cy="17.5" r="2.2" />
          <path d="M12 7.2v4.3" />
          <path d="M12 11.5H7.8l-1.3 3.8" />
          <path d="M12 11.5h4.2l1.3 3.8" />
        </svg>
      );
  }
}

/**
 * Official-style Devicon / Simple Icons vector logos rendered inline with zero network latency
 * and dual-theme legibility across Dark and Light modes.
 */
export function SkillLogo({
  logo,
  className = "h-4 w-4 shrink-0",
}: {
  logo: SkillLogoId;
  className?: string;
}) {
  const uid = useId();

  switch (logo) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 10c0 4 2.2 3.9 2.2 3.9h1.3v-1.9s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S16 2 11.9 2zm-2 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5S20 18 20 14c0-4-2.2-3.9-2.2-3.9h-1.3V12s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.7S8 22 12.1 22zm2-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#EA2D2E"
            d="M10.2 14.9s-.8.5.6.7c1.7.2 2.6.2 4.5-.2 0 0 .5.3 1.2.6-4.2 1.8-9.5-.1-6.3-1.1zm-.5-2.1s-.9.6.5.8c1.8.2 3.3.2 5.8-.3 0 0 .3.3.9.5-5.1 1.5-10.7.1-7.2-1z"
          />
          <path
            fill="#5382A1"
            d="M13.5 9.1c1 1.2-.3 2.3-.3 2.3s2.6-1.4 1.4-3.1c-1.1-1.5-1.9-2.2 2.6-4.8 0 0-7.1 1.8-3.7 5.6zm5 8.1s.6.5-.7.9c-2.6.8-10.7 1-13 0-.8-.3.7-.8 1.2-.9.5-.1.8-.1.8-.1-.9-.6-5.9 1.2-2.5 1.8 9.1 1.5 16.6-.7 14.2-1.7z"
          />
          <path
            fill="#EA2D2E"
            d="M10.7 10.6s-4.1 1-1.4 1.3c1.1.1 3.3.1 5.4-.1 1.7-.1 3.4-.4 3.4-.4s-.6.3-1 .5c-4.2 1.1-12.3.6-10-.5 2-1 3.6-.8 3.6-.8zm7.4 3.6c4.3-2.2 2.3-4.3.9-4.1-.3.1-.5.1-.5.1s.1-.2.4-.3c2.8-1 5 2.9-.9 4.5 0 0 .1-.1.1-.2z"
          />
          <path
            fill="#5382A1"
            d="M13.6 2s2.4 2.4-2.3 6.1c-3.8 3-.9 4.7 0 6.7-2.2-2-3.9-3.8-2.8-5.4 1.6-2.4 6-3.5 5.1-7.4z"
          />
          <path
            fill="#EA2D2E"
            d="M11.3 20.6c4 .3 10.2-.1 10.4-2 0 0-.3.7-3.4 1.3-3.5.7-7.8.6-10.3.2 0 0 .5.4 3.3.5z"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M13.5 11.4H11v7.4H9.1v-7.4H6.6V9.8h6.9v1.6zm6.9 5.3c0 1.4-1.1 2.3-3 2.3-1.2 0-2.3-.4-3-.9v-1.7c.7.5 1.7 1 2.9 1 .9 0 1.3-.4 1.3-.8 0-.5-.5-.8-1.6-1.2-1.5-.6-2.5-1.3-2.5-2.6 0-1.4 1.1-2.3 2.9-2.3 1 0 1.9.2 2.6.6v1.6c-.7-.4-1.5-.7-2.4-.7-.7 0-1.2.3-1.2.7 0 .5.4.7 1.6 1.2 1.7.6 2.4 1.3 2.4 2.8z"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            fill="#141518"
            d="M13 17.5c.3.6.9 1 1.7 1 .8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.4-1.3-2.4-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.5.9c-.3-.6-.7-.8-1.2-.8-.6 0-.9.3-.9.8 0 .5.3.8 1.2 1.2l.5.2c1.7.7 2.6 1.4 2.6 3.1 0 1.8-1.4 2.7-3.3 2.7-1.8 0-3-.9-3.5-2l1.9-.8zm-6.1.1c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.4h1.9v6.5c0 2-1.2 2.9-2.9 2.9-1.5 0-2.4-.8-2.9-1.8l1.7-.9z"
          />
        </svg>
      );

    case "sql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.6" fill="#0EA5E9" />
          <path
            fill="#0284C7"
            d="M4.5 7.4v4.4c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5V7.4c-1.6 1-4.4 1.6-7.5 1.6s-5.9-.6-7.5-1.6zm0 6.3v4.4c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-4.4c-1.6 1-4.4 1.6-7.5 1.6s-5.9-.6-7.5-1.6z"
          />
        </svg>
      );

    case "tensorflow":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#FF6F00"
            d="M11.6 2.3L3.2 7.1v4.2l5-2.9v11.3l3.4 2V2.3zm.8 0v19.4l3.4-2V14l2.7 1.6v-3.8L15.8 10V8.4l5 2.9V7.1l-8.4-4.8z"
          />
        </svg>
      );

    case "keras":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#D00000" />
          <path
            fill="#FFFFFF"
            d="M8.5 6.8h2.2v5l4.4-5h2.7l-4.5 5 4.7 5.4h-2.8l-4.5-5.2v5.2H8.5V6.8z"
          />
        </svg>
      );

    case "scikit-learn":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="9.2" cy="14.5" r="5.5" fill="#F89939" />
          <circle cx="15.8" cy="9.8" r="4.2" fill="#3499CD" fillOpacity="0.92" />
          <circle cx="15.8" cy="9.8" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case "machine-learning":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1.8"
          className={className}
          aria-hidden="true"
        >
          <circle cx="5" cy="7" r="2" fill="#3B82F6" />
          <circle cx="5" cy="17" r="2" fill="#3B82F6" />
          <circle cx="12" cy="5" r="2" fill="#0284C7" />
          <circle cx="12" cy="12" r="2" fill="#0284C7" />
          <circle cx="12" cy="19" r="2" fill="#0284C7" />
          <circle cx="19" cy="12" r="2.2" fill="#6366F1" />
          <path d="M6.8 6.5l3.4-1.1M6.8 7.5l3.5 3.8M6.8 16.5l3.5-3.8M6.8 17.5l3.4 1.1M13.8 5.8l3.5 5M14 12h3M13.8 18.2l3.5-5" />
        </svg>
      );

    case "deep-learning":
    case "neural-net":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="1.8"
          className={className}
          aria-hidden="true"
        >
          <polygon points="12 3 21 7.5 12 12 3 7.5" fill="#8B5CF6" fillOpacity="0.22" />
          <polyline points="3 12 12 16.5 21 12" />
          <polyline points="3 16.5 12 21 21 16.5" />
        </svg>
      );

    case "gemini": {
      const gradId = `gemini-grad-${uid}`;
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${gradId})`}
            d="M12 2c.4 5.2 4.8 9.6 10 10-5.2.4-9.6 4.8-10 10-.4-5.2-4.8-9.6-10-10 5.2-.4 9.6-4.8 10-10z"
          />
        </svg>
      );
    }

    case "mistral":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="4" width="4" height="3.2" fill="#FFD800" />
          <rect x="17" y="4" width="4" height="3.2" fill="#FFD800" />
          <rect x="3" y="7.2" width="7" height="3.2" fill="#FFAF00" />
          <rect x="14" y="7.2" width="7" height="3.2" fill="#FFAF00" />
          <rect x="3" y="10.4" width="18" height="3.2" fill="#FF8205" />
          <rect x="3" y="13.6" width="4" height="3.2" fill="#FA500F" />
          <rect x="10" y="13.6" width="4" height="3.2" fill="#FA500F" />
          <rect x="17" y="13.6" width="4" height="3.2" fill="#FA500F" />
          <rect x="3" y="16.8" width="4" height="3.2" fill="#E10500" />
          <rect x="17" y="16.8" width="4" height="3.2" fill="#E10500" />
        </svg>
      );

    case "langchain":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#2DD4BF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M9.5 14.5l-2 2a3.2 3.2 0 0 1-4.5-4.5l3-3a3.2 3.2 0 0 1 4.5 0" />
          <path d="M14.5 9.5l2-2a3.2 3.2 0 0 1 4.5 4.5l-3 3a3.2 3.2 0 0 1-4.5 0" />
          <line x1="9" y1="15" x2="15" y2="9" />
        </svg>
      );

    case "ai-api":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="7" y="7" width="10" height="10" rx="2" fill="#38BDF8" fillOpacity="0.18" />
          <path d="M10 3v2M14 3v2M10 19v2M14 19v2M3 10h2M3 14h2M19 10h2M19 14h2" />
          <circle cx="12" cy="12" r="1.5" fill="#38BDF8" stroke="none" />
        </svg>
      );

    case "numpy":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#4DABCF" d="M12 2.2L3.5 7v10L12 21.8V12z" />
          <path fill="#4D77CF" d="M12 2.2L20.5 7v10L12 21.8V12z" />
          <path
            fill="#FFFFFF"
            d="M8.3 9.2h1.6l3.9 4.5V9.2h1.6v6.6h-1.6l-3.9-4.5v4.5H8.3V9.2z"
          />
        </svg>
      );

    case "pandas":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="6" y="3" width="2.4" height="5.5" rx="0.5" fill="#3B82F6" />
          <rect x="6" y="10.2" width="2.4" height="2.4" rx="0.5" fill="#F59E0B" />
          <rect x="6" y="14.2" width="2.4" height="5.8" rx="0.5" fill="#3B82F6" />
          <rect x="10.8" y="4" width="2.4" height="17" rx="0.5" fill="currentColor" />
          <rect x="15.6" y="3" width="2.4" height="5.8" rx="0.5" fill="#3B82F6" />
          <rect x="15.6" y="10.4" width="2.4" height="2.4" rx="0.5" fill="#EC4899" />
          <rect x="15.6" y="14.4" width="2.4" height="5.6" rx="0.5" fill="#3B82F6" />
        </svg>
      );

    case "regression":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1.8"
          strokeLinecap="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M4 19V5M4 19h16" />
          <path d="M6.5 16L18.5 7" stroke="#0284C7" />
          <circle cx="9" cy="11.5" r="1.4" fill="#10B981" stroke="none" />
          <circle cx="13.5" cy="12" r="1.4" fill="#10B981" stroke="none" />
          <circle cx="17" cy="9.5" r="1.4" fill="#10B981" stroke="none" />
        </svg>
      );

    case "classification":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="1.8"
          strokeLinecap="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="5.5" r="2" fill="#8B5CF6" fillOpacity="0.25" />
          <circle cx="6.5" cy="17.5" r="2" fill="#3B82F6" fillOpacity="0.25" stroke="#3B82F6" />
          <circle cx="17.5" cy="17.5" r="2" fill="#10B981" fillOpacity="0.25" stroke="#10B981" />
          <path d="M12 7.5v3.8M12 11.3l-4.6 4.4M12 11.3l4.6 4.4" />
        </svg>
      );

    case "matplotlib":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="8.5"
            fill="none"
            stroke="#11557C"
            strokeWidth="1.4"
          />
          <path fill="#11557C" d="M12 12L12 3.5A8.5 8.5 0 0 1 19.6 8.3Z" />
          <path fill="#E15759" d="M12 12L19.6 8.3A8.5 8.5 0 0 1 16 19.5Z" />
          <path fill="#F28E2B" d="M12 12L16 19.5A8.5 8.5 0 0 1 5.2 17Z" />
          <path fill="#59A14F" d="M12 12L5.2 17A8.5 8.5 0 0 1 12 3.5Z" />
        </svg>
      );

    case "seaborn":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#4C72B0"
            d="M3 16c2.5-6 5.5-9.5 9-9.5S17.5 10 21 16c-3 2.5-6 3.5-9 3.5S6 18.5 3 16z"
            fillOpacity="0.85"
          />
          <path
            fill="#55A868"
            d="M4.5 16.5c2-4 4.8-6.5 7.5-6.5s5.5 2.5 7.5 6.5c-2.5 1.8-5 2.5-7.5 2.5s-5-.7-7.5-2.5z"
            fillOpacity="0.9"
          />
        </svg>
      );

    case "data-analysis":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0EA5E9"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M4 19V5M4 19h16" />
          <rect x="7.5" y="13" width="2.4" height="4" rx="0.5" fill="#0EA5E9" />
          <rect x="12" y="10" width="2.4" height="7" rx="0.5" fill="#38BDF8" />
          <rect x="16.5" y="7" width="2.4" height="10" rx="0.5" fill="#6366F1" stroke="#6366F1" />
        </svg>
      );

    case "supervised-learning":
    case "unsupervised-learning":
    case "reinforcement-learning":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#10B981"
          strokeWidth="1.8"
          strokeLinecap="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M4 19V5M4 19h16" />
          {logo === "supervised-learning" && (
            <>
              <path d="M6 16L19 7" stroke="#0284C7" />
              <circle cx="9" cy="12" r="1.4" fill="#10B981" stroke="none" />
              <circle cx="15" cy="11" r="1.4" fill="#10B981" stroke="none" />
            </>
          )}
          {logo === "unsupervised-learning" && (
            <>
              <circle cx="9" cy="9" r="3" stroke="#8B5CF6" />
              <circle cx="16" cy="14" r="3" stroke="#0284C7" />
            </>
          )}
          {logo === "reinforcement-learning" && (
            <path d="M6 15l4-4 3 2.5 5.5-6.5" stroke="#D97706" />
          )}
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0891B2" />
          <g fill="none" stroke="#0891B2" strokeWidth="1.45">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="currentColor" />
          <path
            className="text-canvas"
            fill="currentColor"
            d="M9.1 16V8h1.5l5.9 7.8-.9.8L10 9.8V16H9.1zm4.6-8h1.4v4.7l-1.4-1.8V8z"
          />
        </svg>
      );

    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path fill="#FFFFFF" d="M12.7 5.5L7.8 13h3.6l-.6 5.5L16.2 11h-3.6l.1-5.5z" />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#5FA04E"
            d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z"
          />
          <path
            fill="#FFFFFF"
            d="M9.2 15.2V8.8h1.5l2.9 4.1V8.8h1.4v6.4h-1.4l-3-4.2v4.2H9.2z"
          />
        </svg>
      );

    case "expressjs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="2.2"
            y="4.5"
            width="19.6"
            height="15"
            rx="3.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <text
            x="12"
            y="14.7"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="monospace"
            fill="currentColor"
          >
            ex
          </text>
        </svg>
      );

    case "tailwindcss":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M12 6.5c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3 1 1 2.1 2.1 4.6 2.1 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3-1-1-2.1-2.1-4.6-2.1zm-4.9 5.9c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3 1 1 2.1 2.1 4.6 2.1 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3-1-1-2.1-2.1-4.6-2.1z"
          />
        </svg>
      );

    case "threejs":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <polygon points="4 4 20 8.5 8.5 20" />
          <polygon points="10.2 9.2 16 11 11.4 15.6" />
        </svg>
      );

    case "gsap":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#88CE02" />
          <path
            fill="#141518"
            d="M15.8 11.4H12v1.8h2c-.3 1-1.1 1.6-2.2 1.6-1.5 0-2.5-1.1-2.5-2.8s1-2.8 2.5-2.8c.9 0 1.6.4 2 1.1l1.7-.9C14.8 8 13.5 7.3 11.8 7.3 9.2 7.3 7.3 9.3 7.3 12s1.9 4.7 4.5 4.7c2.7 0 4.3-1.8 4.3-4.5 0-.3 0-.6-.3-.8z"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#4169E1"
            d="M16.5 4.2c-1.7-.7-3.4-.3-4.5.6-1.1-.9-2.8-1.3-4.5-.6C5.1 5.2 4 7.7 4.7 10.6c.7 2.9 2.4 4.8 4.2 5.2v2.4c0 1.3.9 2.2 2 2.2.9 0 1.6-.6 1.8-1.5.2-.9 0-2-.2-2.6h.8c2.2 0 4.8-1.8 5.9-5.5.8-2.9-.3-5.6-2.7-6.6z"
          />
          <circle cx="9.2" cy="9.2" r="1" fill="#FFFFFF" />
          <circle cx="14.8" cy="9.2" r="1" fill="#FFFFFF" />
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#47A248"
            d="M12.3 2.5s4.7 4 4.7 10c0 4.1-2.7 6.8-4.2 7.8l-.5 1.8h-.7l-.4-1.8C9.7 19.3 7 16.6 7 12.5c0-6 4.7-10 4.7-10h.6z"
          />
          <path fill="#C2BFBF" d="M12 6.5v13.8c.2 0 .4-.1.5-.2V6.5H12z" />
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#00758F"
            d="M19.5 16.5c-1.5-.8-2.7-.6-3.7-.3-1.4-2.5-3.4-4.7-5.8-6-1.2-.7-2.6-.9-3.9-.6-.8.2-1.4.8-1.6 1.5.9-.3 1.9-.2 2.7.2 1.8.8 3.2 2.3 4.2 4.1.6 1.1 1.7 1.8 2.9 1.9 1.4.1 2.8-.1 4.1.6.4.2.8.5 1.1.9.1-.8 0-1.7 0-2.3z"
          />
          <circle cx="12.5" cy="10.2" r="1.1" fill="#F29111" />
        </svg>
      );

    case "redis":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#D82C20"
            d="M20.4 14.3L12 18.2l-8.4-3.9v2.3L12 20.5l8.4-3.9v-2.3zm0-4.1L12 14.1 3.6 10.2v2.3L12 16.4l8.4-3.9v-2.3z"
          />
          <path
            fill="#FF4438"
            d="M12 3.8L3.6 7.7 12 11.6l8.4-3.9L12 3.8z"
          />
        </svg>
      );

    case "prisma":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="currentColor"
            d="M18.9 16.7L13.1 4.4a1.2 1.2 0 0 0-2.1-.1L5.1 15.1a1.2 1.2 0 0 0 .1 1.4l3 3.7a1.2 1.2 0 0 0 1.4.3l8.6-2.5a1.2 1.2 0 0 0 .7-1.3zm-8.5 2.1l2.1-11.2 4.3 9-6.4 2.2z"
          />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.4 11.1L12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.2 2.2a1.6 1.6 0 0 1 2 2l2.1 2.1a1.6 1.6 0 1 1-.9.9l-2-2v5.1a1.6 1.6 0 1 1-1.3-.1V9.4a1.6 1.6 0 0 1-.9-2.1L8.4 5.2 2.6 11.1a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.8z"
          />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.51 2.86 8.33 6.84 9.68.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.85c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.22C22 6.58 17.52 2 12 2z" />
        </svg>
      );

    case "vite":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#646CFF" d="M21 5.2L12.4 20.6a.6.6 0 0 1-1 0L2.9 5.2a.6.6 0 0 1 .7-.9l8.3 1.5h.2l8.2-1.5a.6.6 0 0 1 .7.9z" />
          <path fill="#FFD62E" d="M15.8 3.2l-5.7 1.1-.4 7.1 2.7-.6-.7 3.8 2-.9-.9 4.2 5-8.4-2.8.5 1.2-6.8z" />
        </svg>
      );

    case "bullmq":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F43F5E"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M5 6c0 2.5 2 4 4 4h6c2 0 4-1.5 4-4" />
          <path d="M7.5 10l1.2 8.5h6.6L16.5 10" fill="#F43F5E" fillOpacity="0.16" />
          <circle cx="10.2" cy="13.5" r="0.8" fill="#F43F5E" stroke="none" />
          <circle cx="13.8" cy="13.5" r="0.8" fill="#F43F5E" stroke="none" />
        </svg>
      );

    case "eslint":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#4B32C3"
            d="M7.6 4.4h8.8l4.4 7.6-4.4 7.6H7.6L3.2 12l4.4-7.6z"
          />
          <path
            fill="#8080F2"
            d="M9.4 7.5h5.2L17.2 12l-2.6 4.5H9.4L6.8 12l2.6-4.5z"
          />
        </svg>
      );

    case "dsa":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#60A5FA"
          strokeWidth="1.8"
          strokeLinecap="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="5" r="2" fill="#60A5FA" fillOpacity="0.25" />
          <circle cx="6.5" cy="17.5" r="2" fill="#60A5FA" fillOpacity="0.25" />
          <circle cx="17.5" cy="17.5" r="2" fill="#60A5FA" fillOpacity="0.25" />
          <path d="M10.7 6.6L7.5 15.6M13.3 6.6l3.2 9M8.5 17.5h7" />
        </svg>
      );

    case "oop":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#A78BFA"
          strokeWidth="1.8"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" fill="#A78BFA" fillOpacity="0.14" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
        </svg>
      );

    case "dbms":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#2DD4BF"
          strokeWidth="1.8"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="12" cy="6" rx="7" ry="2.5" fill="#2DD4BF" fillOpacity="0.16" />
          <path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" />
          <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
        </svg>
      );

    case "system-architecture":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="1.8"
          strokeLinecap="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="4" y="4" width="6" height="5" rx="1" />
          <rect x="14" y="4" width="6" height="5" rx="1" />
          <rect x="9" y="15" width="6" height="5" rx="1" />
          <path d="M7 9v3h10V9M12 12v3" />
        </svg>
      );
  }
}
