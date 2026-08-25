"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Masked rise. Each unit sits inside an overflow-hidden box and starts
 * fully below its own baseline, so the reveal reads as the type being
 * pulled up from behind the page rather than fading in.
 */
const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

const unit: Variants = {
  hidden: { y: "110%", rotate: 2 },
  visible: {
    y: "0%",
    rotate: 0,
    transition: { duration: 1.05, ease: EASE },
  },
};

interface RevealProps {
  children: string;
  className?: string;
  wordClassName?: string;
  stagger?: number;
  delay?: number;
  once?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}

/** Word-level stagger. Preferred for large display type. */
export function RevealWords({
  children,
  className,
  wordClassName,
  stagger = 0.055,
  delay = 0,
  once = true,
  as = "span",
}: RevealProps) {
  const Tag = motion[as];
  const words = children.split(" ");

  return (
    <Tag
      className={cn("inline-block", className)}
      variants={container(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom pb-[0.12em]"
        >
          <motion.span
            variants={unit}
            className={cn("inline-block will-change-transform", wordClassName)}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Line-level stagger for pre-broken editorial headlines, where the
 * author controls the line breaks rather than the layout engine.
 */
export function RevealLines({
  lines,
  className,
  lineClassName,
  stagger = 0.1,
  delay = 0,
  once = true,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  stagger?: number;
  delay?: number;
  once?: boolean;
}) {
  return (
    <motion.span
      className={cn("block", className)}
      variants={container(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            variants={unit}
            className={cn("block will-change-transform", lineClassName)}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Body copy: shorter travel, no rotation, slower stagger. */
export function RevealBlock({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
      transition={{ duration: 0.95, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
