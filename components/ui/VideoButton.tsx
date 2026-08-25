"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type VideoButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  videoSrc: string;
  external?: boolean;
  className?: string;
};

export function VideoButton({
  children,
  href,
  onClick,
  videoSrc,
  external = false,
  className,
}: VideoButtonProps) {
  const content = (
    <>
      <video
        aria-hidden
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      <span aria-hidden className="absolute inset-0 bg-ink-warm/65 transition-colors duration-500 group-hover:bg-cobalt-deep/65" />
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </>
  );

  const classes = cn(
    "group relative inline-flex min-h-14 items-center justify-center overflow-hidden rounded-full px-7 py-4",
    "font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-canvas",
    "transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-none",
    className,
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        data-cursor="link"
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        whileTap={{ scale: 0.97 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" onClick={onClick} className={classes} data-cursor="link" whileTap={{ scale: 0.97 }}>
      {content}
    </motion.button>
  );
}
