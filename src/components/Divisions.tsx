"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { divisions } from "@/data/divisions";
import Reveal from "@/components/Reveal";

/**
 * OUR DIVISIONS (Home section 2)
 * ------------------------------
 * An EDITORIAL INDEX of the nine divisions — deliberately not a grid of
 * identical cards. Each division is a full-width row with a large 01–09
 * number; hovering lifts the row and slides an arrow. Rows stagger in on
 * scroll. A slow, subtle marquee sits at the top as a divider.
 */

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Divisions() {
  const reduce = useReducedMotion();

  // Container staggers its row children as the list scrolls into view.
  const list: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.06 } },
  };
  const row: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
  };

  return (
    <section id="divisions" className="bg-paper">
      {/* Slow marquee divider — the list of divisions, scrolling. */}
      <div className="marquee border-y border-line py-3">
        <div className="marquee-track">
          {/* Rendered twice so the -50% translate loops seamlessly */}
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className="flex items-center gap-8 pr-8"
              aria-hidden={copy === 1}
            >
              {divisions.map((d) => (
                <li
                  key={`${copy}-${d.slug}`}
                  className="flex items-center gap-8 text-sm font-medium uppercase tracking-[0.18em] text-muted"
                >
                  <span>{d.name}</span>
                  <span className="sssam-diamond scale-75" aria-hidden />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28">
        {/* Asymmetric section header */}
        <div className="grid gap-8 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-7">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-crimson">
              <span className="sssam-diamond" aria-hidden />
              What we do
            </p>
            <h2 className="mt-5 text-balance text-4xl font-semibold text-ink sm:text-5xl">
              Nine divisions, one standard of delivery.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="self-end md:col-span-4 md:col-start-9">
            <p className="text-base leading-relaxed text-charcoal">
              From roads and power to farming, trade and aviation, each division
              runs to the same discipline — so clients get a single, accountable
              partner across every project.
            </p>
          </Reveal>
        </div>

        {/* Editorial index of the nine divisions */}
        <motion.ul
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="mt-14 border-t border-line"
        >
          {divisions.map((d) => (
            <motion.li key={d.slug} variants={row}>
              <Link
                href={`/services/#${d.slug}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-line py-6 transition-colors hover:bg-paper-2 sm:gap-8 sm:py-7"
              >
                {/* Large index number */}
                <span className="font-display text-4xl font-medium tabular-nums text-muted transition-colors group-hover:text-crimson sm:text-5xl">
                  {d.num}
                </span>

                {/* Name + tagline */}
                <span className="min-w-0">
                  <span className="block font-display text-xl font-semibold text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                    {d.name}
                  </span>
                  <span className="mt-1 block truncate text-sm text-muted sm:text-base">
                    {d.tagline}
                  </span>
                </span>

                {/* Arrow that slides on hover */}
                <span
                  aria-hidden
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 group-hover:border-crimson group-hover:bg-crimson group-hover:text-paper"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
