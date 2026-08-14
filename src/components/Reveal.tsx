"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/**
 * REVEAL — reusable scroll-in animation.
 * --------------------------------------
 * Wrap any block in <Reveal> and it fades + rises into view the first time
 * it enters the viewport. Reused across every section for a consistent feel.
 *
 *  - `once: true` so it animates a single time (no replay on scroll-up).
 *  - Fully respects prefers-reduced-motion (no movement for those users).
 *  - Only transform/opacity animate → zero layout shift.
 */
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  const variants: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE, delay },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      {children}
    </motion.div>
  );
}
