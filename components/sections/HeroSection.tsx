"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ImageCard } from "@/components/ui/ImageCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { VideoButton } from "@/components/ui/VideoButton";
import { useLocale } from "@/components/providers/LocaleProvider";
import { CV_PATH, LINKEDIN } from "@/lib/content";
import { IMAGES } from "@/lib/images";

const EASE = [0.16, 1, 0.3, 1] as const;
const GOLDEN_HOUR_VIDEO = "https://videos.pexels.com/video-files/3129595/3129595-hd_1920_1080_25fps.mp4";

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

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const typeYRaw = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const typeY = useSpring(typeYRaw, { stiffness: 220, damping: 40, mass: 0.4 });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const ruleY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const nameLines = [t.hero.given, t.hero.family];

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40"
    >
      <video
        aria-hidden
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.18] mix-blend-multiply"
      >
        <source src={GOLDEN_HOUR_VIDEO} type="video/mp4" />
      </video>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-canvas/75" />
      {/* clinical grid — 1px steel rules at 12-col rhythm, barely there */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #64748B 1px, transparent 1px)",
          backgroundSize: "8.333vw 100%",
        }}
      />
      {/* overhead light pool */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(255,255,255,0.9),rgba(248,250,252,0)_70%)]"
      />

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-12 px-6 md:grid-cols-12 md:gap-8 md:px-10">
        {/* ── type block: cols 1–7 ── */}
        <motion.div
          style={{ y: typeY, opacity: fade }}
          className="md:col-span-7 md:pb-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            className="mb-6 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-cobalt" />
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-steel">
              {t.hero.eyebrow}
            </span>
          </motion.div>

          <h1 className="max-w-full overflow-hidden font-display font-light leading-[0.84] tracking-[-0.035em] text-navy">
            {nameLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  initial={{ y: "112%", rotate: 1.5 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 1.35, ease: EASE, delay: 0.3 + i * 0.09 }}
                  className={
                    i === 1
                      ? "block text-display-lg italic tracking-[-0.05em] text-cobalt will-change-transform"
                      : "block text-display-lg tracking-[-0.05em] will-change-transform"
                  }
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            style={{ y: ruleY }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.75 }}
            className="my-6 h-px w-full origin-left bg-steel/25"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.85 }}
            className="max-w-[36ch] font-display text-lead font-light leading-[1.5] text-navy/75"
          >
            {t.hero.statement}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1 }}
            className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-5"
          >
            <VideoButton href={CV_PATH} videoSrc={GOLDEN_HOUR_VIDEO}>
              {t.hero.cv}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3.5 w-3.5">
                <path d="M12 3v13m0 0l-5-5m5 5l5-5M4 21h16" strokeLinecap="round" />
              </svg>
            </VideoButton>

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
          style={{ y: imageY, opacity: fade }}
          className="mx-auto w-full max-w-[16rem] md:col-span-4 md:col-start-9 md:mx-0 md:max-w-[20rem] md:-mr-6 lg:-mr-10"
        >
          <ImageCard
            src={IMAGES.hero.src}
            alt={IMAGES.hero.alt}
            meta={IMAGES.hero.meta}
            aspect="tall"
            treatment="portrait"
            priority
            parallax={34}
            sizes="(max-width: 768px) 100vw, 42vw"
          />
        </motion.div>
      </div>

      <div className="mx-auto mt-12 grid w-full max-w-[1440px] grid-cols-1 border-y border-steel/20 px-6 sm:grid-cols-3 md:mt-14 md:px-10">
        {t.hero.stats.map((stat) => (
          <div key={stat.label} className="flex items-baseline justify-between gap-4 border-b border-steel/15 py-4 last:border-b-0 sm:block sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0">
            <strong className="block whitespace-nowrap font-display text-xl font-light tracking-[-0.03em] text-navy md:text-2xl">{stat.value}</strong>
            <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-steel">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* ── baseline: location + scroll indicator ── */}
      <motion.div
        style={{ opacity: fade }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="mx-auto mt-10 flex w-full max-w-[1440px] items-center justify-between gap-6 px-6 md:mt-14 md:px-10"
      >
        <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-steel">
          {t.hero.place}
        </span>

        <div className="flex items-center gap-4">
          <span className="hidden font-sans text-[11px] uppercase tracking-[0.24em] text-steel sm:block">
            {t.hero.scroll}
          </span>
          <div className="relative h-px w-24 overflow-hidden bg-steel/20 sm:w-40">
            <motion.span
              className="absolute inset-y-0 w-1/3 bg-cobalt"
              animate={{ x: ["-110%", "330%"] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
