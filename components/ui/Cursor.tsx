"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useIsCoarsePointer, usePrefersReducedMotion } from "@/lib/hooks";

type CursorState = "default" | "link" | "read";

/**
 * A cobalt dot tracking the pointer 1:1, plus a ring on a lagging spring.
 * Over anything carrying [data-cursor], the dot dissolves and the ring
 * inflates into a translucent cobalt disc — optionally carrying a label
 * from [data-cursor-label]. No per-component wiring.
 */
export function Cursor() {
  const coarse = useIsCoarsePointer();
  const reduced = usePrefersReducedMotion();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 32, mass: 0.55 });
  const ringY = useSpring(y, { stiffness: 300, damping: 32, mass: 0.55 });

  const [state, setState] = useState<CursorState>("default");
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (coarse || reduced) return;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const onOver = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      setState(el ? ((el.dataset.cursor as CursorState) ?? "link") : "default");
      setLabel(el?.dataset.cursorLabel ?? null);
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [coarse, reduced, visible, x, y]);

  if (coarse || reduced) return null;

  const size = state === "default" ? 30 : state === "read" ? 92 : 64;
  const scale = down ? 0.86 : 1;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[999]">
      <motion.div
        className="absolute left-0 top-0 rounded-full border"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          opacity: visible ? 1 : 0,
          scale,
          backgroundColor:
            state === "default" ? "rgba(37,99,235,0)" : "rgba(37,99,235,0.13)",
          borderColor:
            state === "default" ? "rgba(100,116,139,0.45)" : "rgba(37,99,235,0.55)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 grid place-items-center px-2 text-center font-sans text-[8px] font-medium uppercase leading-tight tracking-[0.16em] text-cobalt"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        className="absolute left-0 top-0 -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-cobalt"
        style={{ x, y }}
        animate={{ opacity: visible && state === "default" ? 1 : 0 }}
        transition={{ duration: 0.22 }}
      />
    </div>
  );
}
