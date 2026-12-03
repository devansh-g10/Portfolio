import { PORTFOLIO_CHAPTERS, type PortfolioChapterId } from "./chapters";
import { PERSONAL_PROFILE } from "./profile";

export interface SpatialNavAnchor {
  id: PortfolioChapterId;
  index: string;
  label: string;
  progress: number;
}

export const SITE_IDENTITY = {
  name: PERSONAL_PROFILE.name,
  monogram: PERSONAL_PROFILE.monogram,
  role: PERSONAL_PROFILE.role,
  statement: PERSONAL_PROFILE.introduction,
  phaseTag: PERSONAL_PROFILE.brandTitle,
  domainLabel: "Systems / Machine Intelligence / WebGL",
  copyrightYear: 2026,
} as const;

export const PHASE_THREE_ANCHORS: readonly SpatialNavAnchor[] =
  PORTFOLIO_CHAPTERS.map((chapter) => ({
    id: chapter.id,
    index: chapter.index,
    label: chapter.label,
    progress: chapter.waypointProgress,
  }));

export const SITE_METADATA = {
  title: `${SITE_IDENTITY.name} — ${SITE_IDENTITY.role}`,
  description: `Personal portfolio of ${SITE_IDENTITY.name}, ${SITE_IDENTITY.role}. ${SITE_IDENTITY.statement}`,
} as const;
