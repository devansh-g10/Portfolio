"use client";

import Image from "next/image";
import { useState } from "react";
import { ScrollParallax } from "@/components/animation/ScrollParallax";
import { PERSONAL_PROFILE, type ProfilePortraitConfig } from "@/config/profile";
import { scrollToChapter } from "@/lib/scroll/scrollStore";

interface HeroPortraitProps {
  portrait: ProfilePortraitConfig;
}

/**
 * Optional portrait frame with cinematic masking and subtle scroll parallax.
 * Gracefully renders nothing when no verified portrait path exists or on image error,
 * allowing the Hero to remain a clean typography-first layout.
 */
export function HeroPortrait({ portrait }: HeroPortraitProps) {
  const [hasError, setHasError] = useState(false);

  if (!portrait.src || hasError) {
    return null;
  }

  return (
    <div
      data-intro-reveal
      data-hero-portrait
      className="home-portrait"
    >
      <ScrollParallax speed={-22}>
        <div className="home-portrait-figure">
          <div className="home-portrait-header" aria-hidden="true">
            <span className="home-portrait-monogram">{PERSONAL_PROFILE.monogram}</span>
            <span>Meet the developer</span>
            <span className="home-portrait-index">01</span>
          </div>
          <figure className="home-portrait-body">
          <div className="home-portrait-frame">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={828}
              height={828}
              preload
              quality={95}
              onError={() => setHasError(true)}
              className="home-portrait-image"
            />
            <div
              aria-hidden="true"
              className="home-portrait-shade"
            />
          </div>
          <figcaption className="home-portrait-caption">
            <p className="home-portrait-name">{PERSONAL_PROFILE.name}</p>
            <p className="home-portrait-role">{PERSONAL_PROFILE.role}</p>
            <ul className="home-portrait-focus" aria-label="Engineering focus">
              <li>Full-stack</li>
              <li>Applied ML</li>
            </ul>
            {portrait.caption && <p className="home-portrait-note">{portrait.caption}</p>}
          </figcaption>
          </figure>
          <button className="home-portrait-link" type="button" onClick={() => scrollToChapter("skills", 0.4)}>
            <span>Explore my expertise</span>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M4 16 16 4M5 4h11v11" />
            </svg>
          </button>
        </div>
      </ScrollParallax>
    </div>
  );
}
