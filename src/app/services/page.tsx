import type { Metadata } from "next";
import Link from "next/link";
import { divisions } from "@/data/divisions";
import DivisionSection from "@/components/DivisionSection";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

/**
 * SERVICES PAGE
 * -------------
 * Intro header + 01–09 quick-nav, then a full write-up with a photo carousel
 * for each of the eight divisions (see DivisionSection). All content comes
 * from divisions.ts.
 */
export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SSSAM Limited's eight divisions — roads and building, electrical " +
    "and engineering, farming, supply, trade, plumbing, aviation and travel " +
    "services — delivered to one standard of excellence.",
};

export default function ServicesPage() {
  return (
    <main>
      {/* Intro */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1200px] px-6 pb-12 pt-16 sm:pt-20">
          <Reveal className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-crimson">
              <span className="sssam-diamond" aria-hidden />
              What we do
            </p>
            <h1 className="mt-5 text-balance text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
              Eight divisions, one accountable partner.
            </h1>
            <span
              className="mt-6 block h-1 w-20 rounded-full brand-rule"
              aria-hidden
            />
            <p className="mt-6 text-lg leading-relaxed text-charcoal">
              Each division runs to the same discipline and standard — so
              whether your project spans one service or several, you deal with a
              single group that sees it through from first drawing to final
              handover.
            </p>
          </Reveal>

          {/* Quick navigation to each division */}
          <Reveal delay={0.1}>
            <ul className="mt-12 grid gap-x-8 gap-y-3 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {divisions.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`#${d.slug}`}
                    className="group flex items-baseline gap-3 text-sm text-charcoal transition-colors hover:text-crimson"
                  >
                    <span className="font-display text-sm font-medium tabular-nums text-crimson">
                      {d.num}
                    </span>
                    <span className="group-hover:underline">{d.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* One section per division */}
      {divisions.map((division, index) => (
        <DivisionSection
          key={division.slug}
          division={division}
          index={index}
        />
      ))}

      {/* One closing call-to-action for the whole page */}
      <CTA />
    </main>
  );
}
