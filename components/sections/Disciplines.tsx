"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RevealWords } from "@/components/ui/RevealText";
import { useLocale } from "@/components/providers/LocaleProvider";
import { cn } from "@/lib/cn";
import type { Discipline } from "@/types";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Disciplines() {
  const { t } = useLocale();

  return (
    <section
      id="dominios"
      className="relative border-t border-steel/12 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="mb-14 flex items-baseline gap-5">
          <span className="font-display text-2xl italic text-cobalt">
            {t.disciplines.index}
          </span>
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-steel">
            {t.disciplines.label}
          </span>
        </div>

        <h2 className="mb-12 max-w-[18ch] font-display text-display-sm font-light leading-[1.02] tracking-[-0.045em] text-navy">
          <RevealWords>{t.disciplines.heading}</RevealWords>
        </h2>

        <div className="grid border-t border-steel/18 md:grid-cols-2 md:gap-x-10">
          {t.disciplines.items.map((item, i) => (
            <DisciplineRow key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DisciplineRow({ item, index }: { item: Discipline; index: number }) {
  const [open, setOpen] = useState(true);
  const rowRef = useRef<HTMLDivElement>(null);

  // Pointer-tracked wash: a soft light follows the cursor across the row,
  // so the hover state feels like the row is being lit rather than filled.
  const [pos, setPos] = useState({ x: 50, y: 50 });

  return (
    <motion.div
      ref={rowRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.85, ease: EASE, delay: index * 0.07 }}
      className="group relative border-b border-steel/18"
      onPointerMove={(e) => {
        const r = rowRef.current?.getBoundingClientRect();
        if (!r) return;
        setPos({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, rgba(37,99,235,0.06), transparent 70%)`,
        }}
      />

      <button
        type="button"
        data-cursor="link"
        onClick={() => setOpen((o) => !o)}
        className="relative flex w-full items-baseline gap-6 py-8 text-left md:gap-10 md:py-10"
      >
        <span className="w-8 shrink-0 font-display text-sm italic text-cobalt">
          {item.index}
        </span>

        <span className="flex-1">
          <span className="block font-display text-display-xs font-light leading-[1.1] tracking-[-0.045em] text-navy transition-transform duration-500 ease-out group-hover:translate-x-2">
            {item.title}
          </span>
          <span className="mt-1.5 block font-sans text-body text-steel">
            {item.summary}
          </span>
        </span>

        <span
          aria-hidden
          className={cn(
            "hidden h-6 w-6 shrink-0 items-center justify-center transition-transform duration-500 md:flex",
            open && "rotate-45",
          )}
        >
          <span className="absolute h-px w-4 bg-steel/50" />
          <span className="absolute h-4 w-px bg-steel/50" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="relative overflow-hidden"
          >
            <ul className="grid gap-x-8 gap-y-2 pb-7 pl-14 sm:grid-cols-2 md:pl-[4.5rem]">
              {item.items.map((entry, i) => (
                <motion.li
                  key={entry}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: 0.08 + i * 0.05 }}
                  className="font-sans text-body text-steel"
                >
                  <span className="mr-2 text-cobalt/60">—</span>
                  {entry}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
