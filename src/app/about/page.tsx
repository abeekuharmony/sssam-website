import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { divisions } from "@/data/divisions";
import { leadership } from "@/data/team";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import ImageCluster from "@/components/ImageCluster";
import CTA from "@/components/CTA";

/**
 * ABOUT PAGE — light, image-led, varied layouts.
 * ----------------------------------------------
 * Reworked to a corporate, editorial feel: overlapping image clusters,
 * green check-lists, a stats row on light, a single dark contrast band,
 * and leadership cards. Each section is laid out differently.
 */
export const metadata: Metadata = {
  title: "About",
  description:
    "SSSAM Limited is a diversified international group established in 2013, " +
    "delivering across eight divisions to one standard of excellence from its " +
    "headquarters in Accra.",
};

const yearsOfDelivery = new Date().getFullYear() - site.established;

const mission = [
  "One accountable partner, from first drawing to final handover",
  "The same exacting standard on every site and system",
  "Eight specialised divisions, coordinated as one",
  "Delivered without borders, since 2013",
];

const vision = [
  "The first call when a project spans more than one trade",
  "Trusted across borders and across decades",
  "Growth built on integrity and repeat relationships",
  "A lasting contribution to the built environment",
];

/** Green check-list item — matches the brand's second colour. */
function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-charcoal">
      <span className="mt-0.5 shrink-0 text-forest" aria-hidden>
        <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5">
          <path
            d="M4 10.5l3.5 3.5L16 6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>{children}</span>
    </li>
  );
}

export default function AboutPage() {
  return (
    <main>
      {/* 1 — Intro: text + overlapping image cluster */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-16 sm:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="text-sm text-muted">
                <Link href="/" className="transition-colors hover:text-crimson">
                  Home
                </Link>{" "}
                / <span className="text-crimson">About</span>
              </p>
              <h1 className="mt-4 text-balance text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
                Crafting excellence across eight divisions.
              </h1>
              <span
                className="mt-6 block h-1 w-20 rounded-full brand-rule"
                aria-hidden
              />
              <p className="mt-6 text-lg leading-relaxed text-charcoal">
                Since {site.established}, SSSAM Limited has grown from focused
                beginnings into a diversified international group. We bring
                construction, engineering, farming, supply, trade, plumbing and
                a full spread of aviation services under one accountable roof —
                so clients deal with a single group, not a chain of specialists.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ImageCluster
                main="/images/about-team-1.jpg"
                inset="/images/about-team-2.jpg"
                mainAlt="SSSAM engineers reviewing plans on site"
                insetAlt="SSSAM team member at work"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2 — Statement + stats row (on light) */}
      <section className="bg-paper-2">
        <div className="mx-auto max-w-[1000px] px-6 py-20 text-center sm:py-24">
          <Reveal>
            <p className="text-balance text-2xl font-medium leading-snug text-ink sm:text-3xl">
              We are committed to delivering exceptional work across every
              discipline —{" "}
              <span className="text-muted">
                combining depth of expertise, an accountable process, and a
                standard that never changes from one division to the next.
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">
              {[
                { v: <CountUp end={yearsOfDelivery} suffix="+" />, k: "Years of delivery" },
                { v: <CountUp end={8} pad2 />, k: "Divisions" },
                { v: <>Accra</>, k: "Headquarters" },
                { v: <>Global</>, k: "Reach" },
              ].map((s) => (
                <div key={s.k}>
                  <dd className="font-display text-4xl font-semibold text-ink sm:text-5xl">
                    {s.v}
                  </dd>
                  <dt className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">
                    {s.k}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 3 — Mission: image cluster left, check-list right */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <ImageCluster
                main="/images/about-blueprint.jpg"
                inset="/images/about-site.jpg"
                mainAlt="Architectural drawings and plans"
                insetAlt="SSSAM works in progress on site"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-crimson">
                <span className="sssam-diamond" aria-hidden />
                Our mission
              </p>
              <h2 className="mt-5 text-3xl font-semibold text-ink sm:text-4xl">
                One roof. One standard. Every discipline.
              </h2>
              <p className="mt-5 leading-relaxed text-charcoal">
                To provide exceptional services that exceed client expectations —
                bringing the disciplines of a major project together and holding
                every part to the same, exacting standard.
              </p>
              <ul className="mt-7 space-y-3.5">
                {mission.map((m) => (
                  <Check key={m}>{m}</Check>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4 — Vision: check-list left, image cluster right (flipped) */}
      <section className="bg-paper-2">
        <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="lg:order-2">
              <ImageCluster
                flip
                main="/images/about-vision.jpg"
                inset="/images/about-survey.jpg"
                mainAlt="SSSAM surveyor on a project site"
                insetAlt="SSSAM aviation operations"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:order-1">
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-crimson">
                <span className="sssam-diamond" aria-hidden />
                Our vision
              </p>
              <h2 className="mt-5 text-3xl font-semibold text-ink sm:text-4xl">
                The partner clients call first.
              </h2>
              <p className="mt-5 leading-relaxed text-charcoal">
                To be the group clients turn to when a project spans more than one
                trade — trusted to deliver value, quality and longevity, wherever
                the work takes us.
              </p>
              <ul className="mt-7 space-y-3.5">
                {vision.map((v) => (
                  <Check key={v}>{v}</Check>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5 — Dark contrast band (the one dark moment) */}
      <section className="bg-premium text-paper">
        <div className="mx-auto max-w-[1000px] px-6 py-20 text-center sm:py-24">
          <Reveal>
            <span
              className="mx-auto mb-8 block h-1 w-20 rounded-full brand-rule"
              aria-hidden
            />
            <p className="text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Whatever the discipline, the standard doesn&rsquo;t change.
            </p>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
              It is the discipline behind every division — the reason clients
              trust one group to carry a project from the ground up.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6 — Leadership team cards */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-crimson">
              <span className="sssam-diamond" aria-hidden />
              Leadership
            </p>
            <h2 className="mt-5 text-3xl font-semibold text-ink sm:text-4xl">
              The people accountable for the work.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((person, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-premium">
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${person.image}')` }}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 grid place-items-center bg-gradient-to-t from-premium/80 to-premium/20"
                    >
                      <span className="font-display text-5xl font-semibold text-paper/40">
                        {person.initials}
                      </span>
                    </div>
                  </div>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <span className="h-8 w-1 rounded-full brand-rule" aria-hidden />
                    <span>
                      <p className="font-display text-lg font-semibold text-ink">
                        {person.name}
                      </p>
                      <p className="text-sm text-muted">{person.role}</p>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            Leadership names and photographs are placeholders — to be supplied by
            SSSAM.
          </p>
        </div>
      </section>

      {/* 7 — Divisions at a glance */}
      <section className="bg-paper-2">
        <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">
              Divisions at a glance.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {divisions.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 3) * 0.05}>
                <Link
                  href={`/services/#${d.slug}`}
                  className="group block border-t border-line pt-4"
                >
                  <span className="font-display text-sm font-medium tabular-nums text-crimson">
                    {d.num}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink transition-colors group-hover:text-crimson">
                    {d.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {d.summary}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8 — Closing CTA */}
      <CTA />
    </main>
  );
}
