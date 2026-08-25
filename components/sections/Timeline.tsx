"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useLocale } from "@/components/providers/LocaleProvider";
import { cn } from "@/lib/cn";
import type { Milestone, MilestoneKind } from "@/types";

const EASE = [0.16, 1, 0.3, 1] as const;

const KIND_STYLE: Record<MilestoneKind, string> = {
  clinical: "border-cobalt/40 text-cobalt",
  research: "border-navy/25 text-navy/70",
  education: "border-steel/30 text-steel",
  distinction: "border-cobalt bg-cobalt text-white",
};

/**
 * Clinical Timeline
 * ─────────────────
 * A steel rail runs the height of the list. A cobalt bar is scaled
 * along it directly from `scrollYProgress`, so the line fills as the
 * reader descends — the scroll position *is* the animation value.
 * No scrubbing library, no ScrollTrigger instance.
 *
 * Each node owns a second `useScroll` scoped to itself and interpolates
 * its own marker from hollow to filled. Fill front and node states
 * therefore agree by construction: both are driven by geometry rather
 * than by timers, so they can never drift out of sync.
 */
export function Timeline() {
  const { t } = useLocale();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    // Fill begins when the list top hits 78% of the viewport and
    // completes when its bottom passes 62% — tuned so the leading edge
    // sits just ahead of whatever the reader is currently on.
    offset: ["start 0.78", "end 0.62"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 34,
    mass: 0.35,
  });

  const headOpacity = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 1, 1, 0]);

  return (
    <section id="trajetoria" className="relative border-t border-steel/12 py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10">
        <header className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-cobalt" />
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-steel">
                {t.timeline.index} — {t.timeline.label}
              </span>
            </div>
          </div>
          <div className="md:col-span-8">
            <h2 className="max-w-[18ch] font-display text-display-sm font-light leading-[1.02] tracking-[-0.045em] text-navy">
              {t.timeline.heading}
            </h2>
          </div>
        </header>

        <div ref={ref} className="relative grid grid-cols-1 md:grid-cols-12">
          {/* ── rail: steel track + cobalt fill ── */}
          <div
            aria-hidden
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px md:left-1/3 md:ml-[-0.5px]"
          >
            <div className="absolute inset-0 bg-steel/20" />
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="absolute inset-0 bg-gradient-to-b from-cobalt to-cobalt-deep"
            />
            <motion.div
              style={{ scaleY, transformOrigin: "top", opacity: headOpacity }}
              className="absolute inset-0"
            >
              <span className="absolute bottom-0 left-1/2 block h-16 w-[3px] -translate-x-1/2 bg-gradient-to-t from-cobalt to-transparent blur-[2px]" />
            </motion.div>
          </div>

          <ol className="contents">
            {t.timeline.items.map((item, i) => (
              <TimelineNode
                key={item.id}
                item={item}
                index={i}
                kinds={t.timeline.kinds}
                ongoingLabel={t.timeline.ongoing}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function TimelineNode({
  item,
  index,
  kinds,
  ongoingLabel,
}: {
  item: Milestone;
  index: number;
  kinds: Record<MilestoneKind, string>;
  ongoingLabel: string;
}) {
  const ref = useRef<HTMLLIElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "start 0.55"],
  });
  const dotScale = useTransform(scrollYProgress, [0, 1], [0.62, 1]);
  const dotFill = useTransform(
    scrollYProgress,
    [0, 1],
    ["rgba(248,250,252,1)", "rgba(37,99,235,1)"],
  );

  return (
    <li
      ref={ref}
      className="group relative col-span-full grid grid-cols-1 pb-14 pl-9 last:pb-0 md:grid-cols-12 md:pl-0"
    >
      <motion.span
        aria-hidden
        style={{ scale: dotScale, backgroundColor: dotFill }}
        className="absolute left-0 top-[6px] h-[15px] w-[15px] rounded-full border-2 border-cobalt md:left-1/3 md:-translate-x-1/2"
      />

      {/* period — right-aligned into the rail on desktop */}
      <div className="md:col-span-4 md:pr-14 md:text-right">
        <motion.span
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="block font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-steel"
        >
          {item.period}
        </motion.span>
      </div>

      {/* content */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12%" }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
        className="md:col-span-8 md:pl-14"
      >
        <div className="mb-3 flex flex-wrap items-center gap-2.5">
          <span
            className={cn(
              "border px-2.5 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.18em]",
              KIND_STYLE[item.kind],
            )}
          >
            {kinds[item.kind]}
          </span>

          {item.ongoing && (
            <span className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-cobalt">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cobalt" />
              </span>
              {ongoingLabel}
            </span>
          )}

          <span className="ml-auto hidden font-display text-sm italic text-steel/40 md:block">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3
          className={cn(
            "font-display text-lead font-light leading-[1.2] tracking-[-0.04em]",
            item.featured ? "text-cobalt" : "text-navy",
          )}
        >
          {item.title}
        </h3>

        <p className="mt-1.5 font-display text-[0.98rem] italic text-steel">
          {item.institution}
        </p>

        <p className="mt-3 max-w-[52ch] font-sans text-body leading-[1.7] text-steel">
          {item.body}
        </p>

        <span
          aria-hidden
          className="mt-6 block h-px w-full origin-left scale-x-0 bg-cobalt/25 transition-transform duration-700 ease-out group-hover:scale-x-100"
        />
      </motion.div>
    </li>
  );
}
