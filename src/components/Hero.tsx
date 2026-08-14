"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { LogoEmblem } from "@/components/Logo";
import { site } from "@/data/site";

/**
 * HOME HERO
 * ---------
 * A full-bleed, cinematic, editorial hero. Key ideas:
 *  - Dark premium canvas with a full-bleed project photo behind a gradient
 *    (the gradient keeps the text readable no matter the image).
 *  - The real SSSAM emblem "assembles" on load: its four pieces converge,
 *    then the copy rises in sequence.
 *  - Fully respects prefers-reduced-motion (nothing moves for those users).
 *  - Only transform/opacity animate, so there is zero layout shift.
 */

// A soft, expensive-feeling easing curve reused across the reveal.
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Hero() {
  const reduce = useReducedMotion();

  // Parent controls the timing/stagger of its children.
  const group: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: reduce ? 0 : 0.15 },
    },
  };

  // Generic "rise + fade" used for the text lines.
  const rise: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  // NOTE: the emblem's four pieces are animated with a CSS keyframe (see
  // globals.css .emblem-piece), not Framer Motion — CSS reliably drives SVG
  // <path> children and runs even before hydration.

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-premium text-paper">
      {/* Background photo layer.
          ⚠️ PLACEHOLDER: drop a real photo at /public/images/hero-construction.jpg
          (a wide, high-quality site/aviation/industrial shot works best). */}
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center opacity-55"
        style={{ backgroundImage: "url('/images/hero-construction.jpg')" }}
      />
      {/* Gradient overlays for text legibility + mood. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-premium via-premium/85 to-premium/30"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-premium via-transparent to-premium/40"
      />

      {/* Content */}
      <motion.div
        variants={group}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-20 pt-32"
      >
        {/* Eyebrow */}
        <motion.p
          variants={rise}
          className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-paper/70"
        >
          <span className="sssam-diamond" aria-hidden />
          Diversified International Group — Est. {site.established}
        </motion.p>

        {/* Assembling emblem — the real SSSAM mark.
            Kept OUTSIDE the Framer opacity reveal on purpose: the pieces run
            their own CSS assemble on load, so wrapping them in a fade-in would
            hide the animation until it had already finished. */}
        <div className="mt-8">
          <LogoEmblem animated className="h-20 w-auto sm:h-24" />
        </div>

        {/* Headline — editorial, global, confident */}
        <motion.h1
          variants={rise}
          className="mt-6 max-w-4xl text-balance font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl"
        >
          Building what matters,
          <br className="hidden sm:block" />{" "}
          <span className="text-paper/80">wherever it matters.</span>
        </motion.h1>

        {/* Crimson→green brand accent */}
        <motion.span
          variants={rise}
          aria-hidden
          className="mt-6 block h-1 w-24 rounded-full brand-rule"
        />

        {/* Sub-copy */}
        <motion.p
          variants={rise}
          className="mt-6 max-w-xl text-lg leading-relaxed text-paper/75"
        >
          Across nine divisions — from construction and engineering to aviation
          and supply — SSSAM Limited delivers to one standard of excellence.
          Quality services, without borders, since {site.established}.
        </motion.p>

        {/* Calls to action */}
        <motion.div variants={rise} className="mt-9 flex flex-wrap gap-4">
          <Link
            href="/services/"
            className="rounded-sm bg-crimson px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-crimson-deep"
          >
            Explore our divisions
          </Link>
          <Link
            href="/contact/"
            className="rounded-sm border border-paper/30 px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
          >
            Get in touch
          </Link>
        </motion.div>

        {/* Credential strip */}
        <motion.dl
          variants={rise}
          className="mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t border-paper/15 pt-6"
        >
          {[
            { k: "Established", v: String(site.established) },
            { k: "Divisions", v: "09" },
            { k: "Headquarters", v: "Accra" },
            { k: "Reg. No.", v: site.registrationNo },
          ].map((item) => (
            <div key={item.k}>
              <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-paper/50">
                {item.k}
              </dt>
              <dd className="mt-1 font-display text-xl font-medium text-paper">
                {item.v}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
