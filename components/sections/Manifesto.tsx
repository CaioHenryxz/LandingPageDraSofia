"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { RevealLines, RevealBlock } from "@/components/ui/RevealText";
import { ImageCard } from "@/components/ui/ImageCard";
import { useLocale } from "@/components/providers/LocaleProvider";
import { IMAGES } from "@/lib/images";

export function Manifesto() {
  const { t } = useLocale();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Counter-parallax: the headline column travels faster than the body,
  // opening a gap as the section crosses the viewport.
  const headY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const bodyY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <section
      ref={ref}
      id="manifesto"
      className="relative border-t border-steel/12 py-16 md:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-8 md:px-10">
        <motion.div style={{ y: headY }} className="md:col-span-5">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-8 bg-cobalt" />
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-steel">
              {t.manifesto.index} — {t.manifesto.label}
            </span>
          </div>

          <h2 className="font-display text-display-md font-light leading-[0.98] tracking-[-0.045em] text-navy">
            <RevealLines
              lines={t.manifesto.lines}
              lineClassName="[&:last-child]:italic [&:last-child]:text-cobalt"
            />
          </h2>

          <div className="mt-14 hidden md:block">
            <ImageCard
              src={IMAGES.monochrome.src}
              alt={IMAGES.monochrome.alt}
              meta={IMAGES.monochrome.meta}
              aspect="landscape"
              parallax={44}
              sizes="40vw"
            />
          </div>
        </motion.div>

        <motion.div
          style={{ y: bodyY }}
          className="md:col-span-6 md:col-start-7 md:pt-20"
        >
          {t.manifesto.body.map((paragraph, i) => (
            <RevealBlock key={i} delay={i * 0.09}>
              <p
                className={
                  i === 0
                    ? "mb-6 font-display text-lead font-light leading-[1.5] text-navy"
                    : "mb-6 font-sans text-body leading-[1.7] text-steel last:mb-0"
                }
              >
                {paragraph}
              </p>
            </RevealBlock>
          ))}

          <RevealBlock delay={0.3}>
            <div className="mt-12">
              <ImageCard
                src={IMAGES.corridor.src}
                alt={IMAGES.corridor.alt}
                meta={IMAGES.corridor.meta}
                aspect="landscape"
                parallax={60}
                sizes="(max-width: 768px) 100vw, 48vw"
              />
            </div>
          </RevealBlock>
        </motion.div>
      </div>
    </section>
  );
}
