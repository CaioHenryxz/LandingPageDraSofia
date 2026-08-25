"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useLocale } from "@/components/providers/LocaleProvider";
import { cn } from "@/lib/cn";
import type { Locale } from "@/types";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Nav() {
  const { t, locale, setLocale } = useLocale();
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setCondensed(v > 60));

  useEffect(() => {
    const sections = t.nav
      .map((n) => document.querySelector(n.href))
      .filter(Boolean) as Element[];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [t.nav]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.15 }}
        className={cn(
          "fixed inset-x-0 top-0 z-[900] transition-[padding,background-color,backdrop-filter] duration-500",
          condensed
            ? "bg-canvas/85 py-3.5 backdrop-blur-xl backdrop-saturate-150"
            : "py-6",
        )}
      >
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-6 md:px-10">
          <a
            href="#top"
            data-cursor="link"
            className="font-display text-[1.05rem] leading-none tracking-[-0.01em] text-navy"
          >
            Dra. Sofia <span className="italic text-cobalt">Marinho</span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {t.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="link"
                className={cn(
                  "relative font-sans text-[11px] font-medium uppercase tracking-[0.28em] transition-colors duration-300",
                  active === item.href ? "text-cobalt" : "text-steel hover:text-navy",
                )}
              >
                {item.label}
                {active === item.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 h-px w-full bg-cobalt"
                    transition={{ duration: 0.45, ease: EASE }}
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <LocaleToggle locale={locale} setLocale={setLocale} />
            <button
              type="button"
              aria-label="Menu"
              data-cursor="link"
              onClick={() => setOpen((o) => !o)}
              className="relative flex h-6 w-6 flex-col items-end justify-center gap-[5px] md:hidden"
            >
              <span
                className={cn(
                  "block h-px bg-navy transition-all duration-400",
                  open ? "w-5 translate-y-[3px] rotate-45" : "w-5",
                )}
              />
              <span
                className={cn(
                  "block h-px bg-navy transition-all duration-400",
                  open ? "w-5 -translate-y-[3px] -rotate-45" : "w-3",
                )}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-[880] flex flex-col justify-center bg-canvas px-6 md:hidden"
          >
            <nav className="flex flex-col">
              {t.nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.07 }}
                  className="border-b border-steel/15 py-6 font-display text-[2.4rem] font-light leading-none tracking-[-0.02em] text-navy"
                >
                  <span className="mr-4 align-super font-sans text-[11px] tracking-[0.2em] text-cobalt">
                    0{i + 1}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function LocaleToggle({
  locale,
  setLocale,
}: {
  locale: Locale;
  setLocale: (l: Locale) => void;
}) {
  return (
    <div className="flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em]">
      {(["pt", "en"] as const).map((code, i) => (
        <span key={code} className="flex items-center gap-1.5">
          {i === 1 && <span className="text-steel/40">/</span>}
          <button
            type="button"
            data-cursor="link"
            onClick={() => setLocale(code)}
            className={cn(
              "transition-colors duration-300",
              locale === code ? "text-cobalt" : "text-steel/70 hover:text-navy",
            )}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  );
}
