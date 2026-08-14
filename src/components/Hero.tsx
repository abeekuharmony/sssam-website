"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { LogoEmblem } from "@/components/Logo";
import { site } from "@/data/site";

// ⚠️ PLACEHOLDER hero photos — add these four images to /public/images/.
// The hero cross-fades between them automatically.
const heroImages = [
  "/images/hero-1.jpg",
  "/images/hero-2.jpg",
  "/images/hero-3.jpg",
  "/images/hero-4.jpg",
];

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
      {/* Shape-pattern placeholder background (shown until a real hero photo is
          added). A faint blueprint grid + large brand-coloured diamonds,
          clustered on the right so they never sit behind the left copy. */}
      <div aria-hidden className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <span className="absolute -right-16 top-[6%] h-80 w-80 rotate-45 rounded-[22%] bg-crimson/30" />
        <span className="absolute right-[16%] top-[32%] h-44 w-44 rotate-45 rounded-[22%] border-2 border-vibrant/40" />
        <span className="absolute right-[4%] bottom-[4%] h-64 w-64 rotate-45 rounded-[22%] bg-forest/30" />
        <span className="absolute right-[30%] bottom-[14%] h-24 w-24 rotate-45 rounded-[22%] bg-vibrant/25" />
      </div>

      {/* Background photo carousel — cross-fades between the hero images and
          sits above the pattern (which shows through until the photos exist).
          pointer-events-none so it never blocks the buttons. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Swiper
          modules={[EffectFade, Autoplay]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop
          allowTouchMove={false}
          // Hold each photo ~7s, and cross-fade slowly (1.6s) so it feels calm.
          speed={1600}
          autoplay={
            reduce ? false : { delay: 7000, disableOnInteraction: false }
          }
          className="h-full w-full"
        >
          {heroImages.map((src) => (
            <SwiperSlide key={src}>
              <div
                className="h-full w-full bg-cover bg-center"
                style={{ backgroundImage: `url('${src}')` }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* Darkening layers so the photos never overpower the text.
          NOTE: Swiper sets z-index:1 on its container, so these MUST sit at
          z-[2] to render ABOVE the photos (content is z-10, above these).
          1) an even scrim over the whole image, then
          2) a strong left-to-right gradient over the copy, and
          3) a bottom gradient for the credential strip. */}
      <div aria-hidden className="absolute inset-0 z-[2] bg-premium/30" />
      <div
        aria-hidden
        className="absolute inset-0 z-[2] bg-gradient-to-r from-premium/70 via-premium/25 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 z-[2] bg-gradient-to-t from-premium/70 via-transparent to-transparent"
      />

      {/* Content */}
      <motion.div
        variants={group}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-20 pt-32 [text-shadow:0_1px_18px_rgba(0,0,0,0.55)]"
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
          Across eight divisions — from construction and engineering to aviation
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
            className="rounded-sm bg-forest px-7 py-3.5 text-sm font-semibold text-paper transition-[filter] hover:brightness-110"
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
            { k: "Divisions", v: "08" },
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
