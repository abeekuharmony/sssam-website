import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import { site } from "@/data/site";

/**
 * CREDENTIALS / STATS BAND (Home section 4)
 * -----------------------------------------
 * A rich dark band that states the facts a serious buyer wants: how long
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
    node: <span className="text-3xl sm:text-4xl">{site.registrationNo}</span>,
  },
];

export default function Stats() {
  return (
    <section className="bg-premium text-paper">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24">
        <Reveal>
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-vibrant">
            <span className="sssam-diamond" aria-hidden />
            A track record since {site.established}
          </p>
          <h2 className="mt-5 max-w-2xl text-balance text-4xl font-semibold sm:text-5xl">
            Substance behind every division.
          </h2>
        </Reveal>

        {/* Stat grid — 2 columns on mobile, 4 across on desktop, with
            hairline dividers between them for an editorial ledger feel. */}
        <Reveal delay={0.1}>
          <dl className="mt-14 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={[
                  "px-0 sm:px-6",
                  // Left divider on all but the first item in each row.
                  i % 2 !== 0 ? "border-l border-paper/15 pl-6" : "",
                  "lg:border-l lg:border-paper/15 lg:pl-6",
                  i === 0 ? "lg:border-l-0 lg:pl-0" : "",
                ].join(" ")}
              >
                <dd className="font-display text-5xl font-semibold leading-none sm:text-6xl">
                  {s.node}
                </dd>
                <dt className="mt-3 text-xs uppercase tracking-[0.18em] text-paper/60">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
