"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import gsap from "gsap";
import { useCompactViewport } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type MagneticButtonVariant = "primary" | "secondary" | "ghost";

interface MagneticButtonBaseProps {
  children: ReactNode;
  variant?: MagneticButtonVariant;
  className?: string;
  ariaLabel?: string;
  title?: string;
  magneticStrength?: number;
}

interface MagneticAsButton extends MagneticButtonBaseProps {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}

interface MagneticAsLink extends MagneticButtonBaseProps {
  href: string;
  download?: string | boolean;
  target?: string;
  rel?: string;
  disabled?: never;
  onClick?: () => void;
}

export type MagneticButtonProps = MagneticAsButton | MagneticAsLink;

const VARIANT_CLASSES: Record<MagneticButtonVariant, string> = {
  primary:
    "border border-ink bg-ink text-canvas hover:bg-transparent hover:text-ink",
  secondary:
    "border border-hairline-strong bg-surface/80 text-ink backdrop-blur-md hover:border-ink hover:bg-elevated",
  ghost:
    "border border-transparent bg-transparent text-ink-secondary hover:text-ink",
};

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    variant = "secondary",
    className = "",
    ariaLabel,
    title,
    magneticStrength = 0.28,
  } = props;

  const isDisabled = "disabled" in props ? Boolean(props.disabled) : false;
  const reducedMotion = useReducedMotion();
  const isCompact = useCompactViewport();

  const outerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const quickOuterX = useRef<gsap.QuickToFunc | null>(null);
  const quickOuterY = useRef<gsap.QuickToFunc | null>(null);
  const quickInnerX = useRef<gsap.QuickToFunc | null>(null);
  const quickInnerY = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || reducedMotion || isCompact || isDisabled) {
      return;
    }

    quickOuterX.current = gsap.quickTo(outer, "x", {
      duration: 0.36,
      ease: "power3.out",
    });
    quickOuterY.current = gsap.quickTo(outer, "y", {
      duration: 0.36,
      ease: "power3.out",
    });
    quickInnerX.current = gsap.quickTo(inner, "x", {
      duration: 0.36,
      ease: "power3.out",
    });
    quickInnerY.current = gsap.quickTo(inner, "y", {
      duration: 0.36,
      ease: "power3.out",
    });

    return () => {
      gsap.killTweensOf(outer);
      gsap.killTweensOf(inner);
      gsap.set([outer, inner], { clearProps: "x,y" });
      quickOuterX.current = null;
      quickOuterY.current = null;
      quickInnerX.current = null;
      quickInnerY.current = null;
    };
  }, [reducedMotion, isCompact, isDisabled]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (
      reducedMotion ||
      isCompact ||
      isDisabled ||
      event.pointerType !== "mouse"
    ) {
      return;
    }

    const outer = outerRef.current;
    if (!outer) return;

    const rect = outer.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);

    const maxShift = 7;
    const tx = Math.max(-maxShift, Math.min(maxShift, relX * magneticStrength));
    const ty = Math.max(-maxShift, Math.min(maxShift, relY * magneticStrength));

    quickOuterX.current?.(tx);
    quickOuterY.current?.(ty);
    quickInnerX.current?.(tx * 0.35);
    quickInnerY.current?.(ty * 0.35);
  };

  const handlePointerLeave = () => {
    quickOuterX.current?.(0);
    quickOuterY.current?.(0);
    quickInnerX.current?.(0);
    quickInnerY.current?.(0);
  };

  const baseClasses =
    "group relative inline-flex h-11 items-center justify-center rounded-full px-5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-signal";

  const stateClasses = isDisabled
    ? "cursor-not-allowed border border-hairline bg-surface/40 text-ink-muted opacity-65"
    : VARIANT_CLASSES[variant];

  const mergedClassName = `${baseClasses} ${stateClasses} ${className}`;

  if (typeof props.href === "string") {
    return (
      <a
        ref={outerRef as React.RefObject<HTMLAnchorElement>}
        href={props.href}
        download={props.download}
        target={props.target}
        rel={props.rel}
        aria-label={ariaLabel}
        title={title}
        onClick={props.onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={mergedClassName}
      >
        <span
          ref={innerRef}
          className="inline-flex items-center gap-2.5 will-change-transform"
        >
          {children}
        </span>
      </a>
    );
  }

  return (
    <button
      ref={outerRef as React.RefObject<HTMLButtonElement>}
      type={props.type ?? "button"}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      aria-label={ariaLabel}
      title={title}
      onClick={props.onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={mergedClassName}
    >
      <span
        ref={innerRef}
        className="inline-flex items-center gap-2.5 will-change-transform"
      >
        {children}
      </span>
    </button>
  );
}
