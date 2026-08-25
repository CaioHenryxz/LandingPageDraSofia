"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { RevealWords } from "@/components/ui/RevealText";
import { useLocale } from "@/components/providers/LocaleProvider";
import { LINKEDIN, CV_PATH } from "@/lib/content";

export function Contact() {
  const { t } = useLocale();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [70, 0]);

  const links = [
    { label: t.contact.linkedin, href: LINKEDIN, external: true },
    { label: t.contact.cv, href: CV_PATH, external: false },
  ];

  return (
    <section
      ref={ref}
      id="contato"
      className="relative overflow-hidden border-t border-steel/12 bg-navy py-20 text-white md:py-28"
    >
      <motion.div
        style={{ y }}
        className="mx-auto w-full max-w-[1400px] px-6 md:px-10"
      >
        <div className="mb-10 flex items-baseline gap-5">
          <span className="font-display text-2xl italic text-cobalt">
            {t.contact.index}
          </span>
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-white/50">
            {t.contact.label}
          </span>
        </div>

        <h2 className="max-w-[12ch] font-display text-display-lg font-light leading-[0.92] tracking-[-0.05em]">
          <RevealWords wordClassName="text-white">{t.contact.heading}</RevealWords>
        </h2>

        <p className="mt-8 max-w-[38ch] font-sans text-body leading-[1.7] text-white/62">
          {t.contact.body}
        </p>

        <div className="mt-16 flex flex-col border-t border-white/15">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-cursor="link"
              {...(link.external
                ? { target: "_blank", rel: "noreferrer" }
                : { download: true })}
              className="group relative flex items-center justify-between border-b border-white/15 py-7 md:py-9"
            >
              <span className="relative z-10 font-display text-display-xs font-light transition-transform duration-500 ease-out group-hover:translate-x-3">
                {link.label}
              </span>
              <span
                aria-hidden
                className="relative z-10 font-sans text-[11px] uppercase tracking-[0.22em] text-white/45 transition-all duration-500 group-hover:translate-x-0 group-hover:text-cobalt"
              >
                ↗
              </span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-0 bg-white/[0.05] transition-[height] duration-500 ease-out group-hover:h-full"
              />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
