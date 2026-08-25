"use client";

import { useRef, useState, type ReactNode, type ElementType } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * MagneticButton
 * ──────────────
 * Three bodies moving at different rates inside one hit area:
 *
 *   1. the shell   — follows the pointer at `strength`
 *   2. the label   — follows at `strength * 1.6` (leads the shell)
 *   3. the halo    — follows at `strength * 0.45` (lags behind)
 *
 * That rate difference is the whole trick. A single element sliding
 * toward the cursor reads as a CSS transform; three layers separating
 * and re-converging reads as mass. The spring is deliberately
 * underdamped (damping 15) so the button overshoots slightly on
 * release and settles — a critically damped spring feels mechanical.
 *
 * The hit area is padded beyond the visible shell via `field`, so the
 * attraction begins *before* the pointer technically reaches the button.
 */

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  download?: boolean;
  external?: boolean;
  variant?: "solid" | "outline" | "bare";
  strength?: number;
  /** Invisible padding around the shell where magnetism starts (px). */
  field?: number;
  className?: string;
  cursorLabel?: string;
};

export function MagneticButton({
  children,
  href,
  onClick,
  download,
  external,
  variant = "solid",
  strength = 0.34,
  field = 26,
  className,
  cursorLabel,
}: MagneticButtonProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const spring = { stiffness: 200, damping: 15, mass: 0.5 };
  const shellX = useSpring(x, spring);
  const shellY = useSpring(y, spring);

  // Derived layers — no extra state, no extra listeners.
  const labelX = useTransform(shellX, (v) => v * 1.6);
  const labelY = useTransform(shellY, (v) => v * 1.6);
  const haloX = useTransform(shellX, (v) => v * 0.45);
  const haloY = useTransform(shellY, (v) => v * 0.45);

  // Slight counter-rotation sells the mass of the shell.
  const rotate = useTransform(shellX, [-40, 40], [-2.2, 2.2]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const handleLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  const shell = cn(
    "relative inline-flex items-center justify-center overflow-hidden rounded-full",
    "px-8 py-4 font-sans text-[11px] font-medium uppercase tracking-[0.18em]",
    "transition-colors duration-500 ease-out will-change-transform",
    variant === "solid" && "bg-navy text-canvas",
    variant === "outline" && "border border-steel/35 text-navy",
    variant === "bare" && "px-0 py-1 text-navy",
    className,
  );

  const Tag: ElementType = href ? motion.a : motion.button;

  const anchorProps = href
    ? {
        href,
        ...(external ? { target: "_blank", rel: "noreferrer" } : {}),
        ...(download ? { download: true } : {}),
      }
    : { type: "button" as const, onClick };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={handleLeave}
      style={{ padding: field, margin: -field }}
      className="inline-block"
    >
      <motion.div style={{ x: shellX, y: shellY, rotate }} className="relative inline-block">
        {/* halo — lags, so it trails the shell like a shadow with inertia */}
        {variant !== "bare" && (
          <motion.span
            aria-hidden
            style={{ x: haloX, y: haloY }}
            animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1.28 : 0.9 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 -z-10 rounded-full bg-cobalt/12 blur-xl"
          />
        )}

        <Tag {...anchorProps} data-cursor="link" data-cursor-label={cursorLabel} className={shell}>
          {/* cobalt fill rising from the floor of the button */}
          {variant !== "bare" && (
            <motion.span
              aria-hidden
              initial={false}
              animate={{ scaleY: hovered ? 1 : 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 origin-bottom bg-cobalt"
            />
          )}

          <motion.span
            style={{ x: labelX, y: labelY }}
            className={cn(
              "relative z-10 inline-flex items-center gap-2.5 whitespace-nowrap transition-colors duration-400",
              variant === "outline" && hovered && "text-canvas",
              variant === "solid" && "text-canvas",
            )}
          >
            {children}
          </motion.span>

          {/* bare variant: two-stage underline wipe */}
          {variant === "bare" && (
            <>
              <span className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-100 bg-steel/40 transition-transform duration-500 group-hover:scale-x-0" />
              <motion.span
                aria-hidden
                animate={{ scaleX: hovered ? 1 : 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: hovered ? 0.08 : 0 }}
                className="absolute bottom-0 left-0 h-px w-full origin-left bg-cobalt"
              />
            </>
          )}
        </Tag>
      </motion.div>
    </div>
  );
}
