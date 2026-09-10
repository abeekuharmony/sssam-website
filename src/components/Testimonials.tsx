import Reveal from "@/components/Reveal";
import { testimonials, clientLogos } from "@/data/testimonials";

/**
 * TESTIMONIALS + CLIENT LOGOS
 * ---------------------------
 * Social-proof band. Content comes from data/testimonials.ts.
 * The whole section AUTO-HIDES while there are no real testimonials or logos,
 * so nothing placeholder is ever shown. Add real quotes in the data file.
 */
export default function Testimonials() {
  // Nothing real to show yet → render nothing.
  if (testimonials.length === 0 && clientLogos.length === 0) return null;

  return (
    <section className="bg-paper-2">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24">
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-crimson">
            <span className="sssam-diamond" aria-hidden />
            What clients say
          </p>
          <h2 className="mt-5 text-balance text-3xl font-semibold text-ink sm:text-4xl">
            Trusted across every discipline.
          </h2>
        </Reveal>

        {testimonials.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={(i % 2) * 0.06}>
                <figure className="flex h-full min-w-0 flex-col rounded-lg border border-line border-t-2 border-t-crimson bg-paper p-6 sm:p-8">
                  <span
                    className="font-display text-4xl leading-none text-crimson"
                    aria-hidden
                  >
                    &ldquo;
                  </span>
                  <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-charcoal">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                    <span className="h-8 w-1 rounded-full brand-rule" aria-hidden />
                    <span>
                      <span className="block font-display font-semibold text-ink">
                        {t.name}
                      </span>
                      <span className="block text-sm text-muted">{t.project}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}

        {clientLogos.length > 0 && (
          <Reveal delay={0.1}>
            <p className="mt-16 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Clients &amp; partners
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              {clientLogos.map((name, i) => (
                <div
                  key={i}
                  className="flex h-16 w-36 items-center justify-center rounded-md border border-line bg-paper text-center text-xs text-muted"
                >
                  {name}
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
