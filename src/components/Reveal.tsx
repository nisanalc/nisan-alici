"use client";

import { motion } from "motion/react";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "p" | "li" | "h2" | "h3" | "span";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </M>
  );
}

/** Heading whose lines slide up out of a mask when scrolled into view. */
export function MaskHeading({
  lines,
  className,
  as = "h2",
}: {
  lines: React.ReactNode[];
  className?: string;
  as?: "h2" | "h3";
}) {
  // Observe the heading itself: the inner lines start clipped by their mask,
  // so an observer on them would never fire.
  const H = motion[as];
  return (
    <H
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: 0.09 }}
    >
      {lines.map((l, i) => (
        <span key={i} className="line-mask">
          <motion.span
            className="block"
            variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.09 }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </H>
  );
}

/** Image that wipes in (clip-path) and settles from a slight zoom. */
export function ImageReveal({
  children,
  className,
  from = "bottom",
}: {
  children: React.ReactNode;
  className?: string;
  from?: "bottom" | "left" | "right";
}) {
  const start =
    from === "bottom" ? "inset(100% 0 0 0)" : from === "left" ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";
  return (
    <motion.div
      className={`relative overflow-hidden ${className ?? ""}`}
      initial={{ clipPath: start }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.3, ease: [0.7, 0, 0.2, 1] }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.25 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
