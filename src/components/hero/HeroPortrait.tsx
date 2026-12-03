"use client";

import Image from "next/image";
import { useState } from "react";
import { ScrollParallax } from "@/components/animation/ScrollParallax";
import type { ProfilePortraitConfig } from "@/config/profile";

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
      className="hidden lg:block lg:justify-self-end"
    >
      <ScrollParallax speed={-22}>
        <figure className="relative w-64 xl:w-72">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-surface">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              fill
              unoptimized
              priority
              sizes="(max-width: 1280px) 256px, 288px"
              onError={() => setHasError(true)}
              className="object-cover grayscale contrast-[1.04] transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/45 via-transparent to-transparent"
            />
          </div>
          {portrait.caption && (
            <figcaption className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              {portrait.caption}
            </figcaption>
          )}
        </figure>
      </ScrollParallax>
    </div>
  );
}
