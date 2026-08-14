import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import { site } from "@/data/site";

/**
 * CREDENTIALS / STATS BAND (Home section 4)
 * -----------------------------------------
 * A compact green band stating the facts a serious buyer wants: how long
 * SSSAM has delivered, its breadth, its base, and its registration. The two
 * numeric facts count up as the band scrolls into view.
 *
 * This is a server component; the interactive bits (CountUp, Reveal) are
 * client components nested inside.
 */

// Computed at build time — rebuild yearly and it stays current.
const yearsOfDelivery = new Date().getFullYear() - site.established;

const stats = [
  {
    label: "Years of delivery",
    // Numeric → counts up. Suffix "+" reads as "and counting".
    node: <CountUp end={yearsOfDelivery} suffix="+" />,
  },
  {
    label: "Operating divisions",
    node: <CountUp end={8} pad2 />,
  },
  {
    label: "Headquarters",
    node: <>Accra</>,
  },
  {
    label: "Registration",
    node: <span className="text-lg sm:text-xl">{site.registrationNo}</span>,
  },
];

export default function Stats() {
  return (
    <section className="bg-forest text-paper">
      <div className="mx-auto max-w-[1200px] px-6 py-14 sm:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Heading */}
          <Reveal className="max-w-xs">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-paper/90">
              <span className="sssam-diamond" aria-hidden />
              A track record since {site.established}
            </p>
            <h2 className="mt-3 text-balance text-2xl font-semibold sm:text-3xl">
              Substance behind every division.
            </h2>
          </Reveal>

          {/* Stats in a compact row */}
          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 lg:gap-x-10">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-3xl font-semibold leading-none sm:text-4xl">
                    {s.node}
                  </dd>
                  <dt className="mt-2 text-xs uppercase tracking-[0.18em] text-paper/70">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
