"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * ImageCard
 * ─────────
 * Reveal choreography, in order:
 *
 *   t=0.00  mask closed (clip-path inset 100% from the bottom),
 *           image pre-scaled to 1.24
 *   t=0.00  mask opens over 1.3s on an expo-out curve
 *   t=0.00  image counter-scales 1.24 → 1 over 1.6s
 *
 * The mask finishing *before* the zoom is what makes it read as a
 * camera settling rather than a CSS transition. Both run on the same
 * trigger, different durations — no chaining, no orchestration cost.
 *
 * On top of that the frame carries a scroll-linked parallax: the image
 * is 118% of the frame height and travels vertically inside it, so it
 * drifts against the page instead of moving with it.
 *
 * Treatment: grayscale at rest with a cobalt duotone wash in
 * `multiply`, both lifted on hover. Colour arriving on interaction
 * is the entire reason the images feel clinical rather than stocky.
 */

type ImageCardProps = {
  src: string;
  alt: string;
  caption?: string;
  meta?: string;
  /** Vertical parallax travel in px across the full scroll range. */
  parallax?: number;
  aspect?: "portrait" | "landscape" | "square" | "tall";
  treatment?: "clinical" | "portrait";
  priority?: boolean;
  className?: string;
  sizes?: string;
};

const ASPECT: Record<NonNullable<ImageCardProps["aspect"]>, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[16/10]",
  square: "aspect-square",
  tall: "aspect-[3/4.6]",
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function ImageCard({
  src,
  alt,
  caption,
  meta,
  parallax = 56,
  aspect = "portrait",
  treatment = "clinical",
  priority = false,
  className,
  sizes = "(max-width: 768px) 100vw, 40vw",
}: ImageCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [-parallax, parallax]);
  const y = useSpring(rawY, { stiffness: 180, damping: 40, mass: 0.4 });

  return (
    <figure ref={ref} className={cn("group relative", className)}>
      <motion.div
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
        transition={{ duration: 1.3, ease: EASE }}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        data-cursor="read"
        data-cursor-label={meta}
        className={cn(
          "relative w-full overflow-hidden bg-navy/5",
          ASPECT[aspect],
        )}
      >
        {/* parallax carriage — taller than the frame so travel never exposes an edge */}
        <motion.div
          style={{ y: treatment === "portrait" ? 0 : y }}
          className={cn(
            "absolute inset-x-0",
            treatment === "portrait" ? "inset-y-0" : "-inset-y-[9%]",
          )}
        >
          <motion.div
            initial={{ scale: treatment === "portrait" ? 1 : 1.24 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
            transition={{ duration: 1.6, ease: EASE }}
            className="relative h-full w-full"
          >
            <motion.div
              animate={{ scale: hovered ? 1.045 : 1 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                sizes={sizes}
                className={cn(
                  "object-cover transition-[filter] duration-[900ms] ease-out",
                  treatment === "portrait"
                    ? hovered
                      ? "grayscale-0 contrast-[1.03]"
                      : "grayscale-0 contrast-[1.01]"
                    : hovered
                      ? "grayscale-0 contrast-[1.05]"
                      : "grayscale contrast-[1.12]",
                )}
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* cobalt duotone — recedes on hover so colour "arrives" */}
        <motion.div
          aria-hidden
          animate={{
            opacity: treatment === "portrait"
              ? hovered ? 0.04 : 0.12
              : hovered ? 0.18 : 0.52,
          }}
          transition={{ duration: 0.9, ease: EASE }}
          className="pointer-events-none absolute inset-0 mix-blend-multiply"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,27,61,0.34) 0%, rgba(37,99,235,0.22) 55%, rgba(11,27,61,0.46) 100%)",
          }}
        />

        {/* hairline frame drawn on hover, corner to corner */}
        <span aria-hidden className="pointer-events-none absolute inset-0">
          <motion.span
            animate={{ scaleX: hovered ? 1 : 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="absolute left-0 top-0 h-px w-full origin-left bg-canvas/70"
          />
          <motion.span
            animate={{ scaleY: hovered ? 1 : 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.08 }}
            className="absolute right-0 top-0 h-full w-px origin-top bg-canvas/70"
          />
          <motion.span
            animate={{ scaleX: hovered ? 1 : 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.16 }}
            className="absolute bottom-0 right-0 h-px w-full origin-right bg-canvas/70"
          />
          <motion.span
            animate={{ scaleY: hovered ? 1 : 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.24 }}
            className="absolute bottom-0 left-0 h-full w-px origin-bottom bg-canvas/70"
          />
        </span>

        {/* meta chip, masked in from the left */}
        {meta && (
          <div className="absolute bottom-0 left-0 overflow-hidden">
            <motion.span
              animate={{ y: hovered ? "0%" : "105%" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="block bg-canvas px-4 py-2.5 font-sans text-[11px] uppercase tracking-[0.22em] text-navy"
            >
              {meta}
            </motion.span>
          </div>
        )}
      </motion.div>

      {caption && (
        <motion.figcaption
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
          className="mt-4 flex items-baseline gap-3 font-sans text-[11px] leading-relaxed text-steel"
        >
          <span className="mt-[2px] h-px w-6 shrink-0 bg-cobalt/50" />
          {caption}
        </motion.figcaption>
      )}
    </figure>
  );
}
