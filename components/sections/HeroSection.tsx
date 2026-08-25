"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ImageCard } from "@/components/ui/ImageCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLocale } from "@/components/providers/LocaleProvider";
import { CV_PATH, LINKEDIN } from "@/lib/content";
import { IMAGES } from "@/lib/images";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * HeroSection
 * ───────────
 * Asymmetric 12-column split: type occupies 1→7, image 8→12 and bleeds
 * past the right gutter. The imbalance is the point — a centred hero
 * is the single fastest way to look like a template.
 *
 * Reveal: the name is split into lines, each inside its own
 * overflow-hidden box, starting at y:112% with a 1.5° tilt. They release
 * on a 90ms stagger. Because each box clips independently, the type
 * appears to be pulled up from behind the page rather than faded in.
 *
 * Scroll: three planes leave at different rates — type −180px,
 * image −70px, rule −40px — producing depth without a parallax library.
 */
export function HeroSection() {
  const { t } = useLocale();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const typeYRaw = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const typeY = useSpring(typeYRaw, { stiffness: 220, damping: 40, mass: 0.4 });

  const nameLines = [t.hero.given, t.hero.family];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pb-12 pt-28 md:min-h-[calc(100svh-4rem)] md:pb-16 md:pt-36"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_18%,rgba(212,154,50,0.16),transparent_28%),linear-gradient(135deg,rgba(234,215,189,0.5),transparent_45%)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #59664a 1px, transparent 1px)",
          backgroundSize: "8.333vw 100%",
        }}
      />
      <div className="relative mx-auto grid w-full max-w-[1240px] gap-10 px-6 md:grid-cols-12 md:items-center md:gap-12 md:px-10">
        <motion.div style={{ y: typeY }} className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-cobalt" />
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-steel">
              {t.hero.eyebrow}
            </span>
          </motion.div>

          <h1 className="max-w-[11ch] font-display text-[clamp(3.5rem,10vw,7.5rem)] font-light leading-[0.86] tracking-[-0.06em] text-navy">
            {nameLines.map((line, i) => (
              <span key={line} className="block">
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.1 }}
                  className={i === 1 ? "block italic text-cobalt" : "block"}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="my-6 h-px w-full bg-navy/20" />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.85 }}
            className="max-w-[34ch] font-display text-lead font-light leading-[1.45] text-navy/80"
          >
            {t.hero.statement}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <MagneticButton href={CV_PATH} download variant="solid">
              {t.hero.cv}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3.5 w-3.5">
                <path d="M12 3v13m0 0l-5-5m5 5l5-5M4 21h16" strokeLinecap="round" />
              </svg>
            </MagneticButton>

            <MagneticButton href={LINKEDIN} external variant="outline">
              LinkedIn
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3.5 w-3.5">
                <path d="M7 17L17 7M17 7H8m9 0v9" strokeLinecap="round" />
              </svg>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* ── image block: cols 8–12, bleeds right ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.25 }}
          className="mx-auto w-full max-w-[14rem] md:col-span-4 md:col-start-9 md:mx-0 md:max-w-[19rem]"
        >
          <ImageCard
            src={IMAGES.hero.src}
            alt={IMAGES.hero.alt}
            meta={IMAGES.hero.meta}
            aspect="tall"
            treatment="portrait"
            priority
            parallax={0}
            sizes="(max-width: 768px) 100vw, 42vw"
          />
        </motion.div>
      </div>

      <div className="relative mx-auto mt-10 grid w-full max-w-[1240px] grid-cols-3 border-y border-navy/20 px-6 md:mt-12 md:px-10">
        {t.hero.stats.map((stat) => (
          <div key={stat.label} className="min-w-0 border-r border-navy/15 px-2 py-4 first:pl-0 last:border-r-0 last:pr-0 sm:px-5">
            <strong className="block truncate font-display text-lg font-light tracking-[-0.04em] text-navy sm:text-2xl">{stat.value}</strong>
            <span className="mt-1 block truncate font-sans text-[9px] uppercase tracking-[0.16em] text-steel sm:text-[11px] sm:tracking-[0.2em]">{stat.label}</span>
          </div>
        ))}
      </div>

    </section>
  );
}
