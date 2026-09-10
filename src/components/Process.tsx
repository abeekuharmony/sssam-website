import Reveal from "@/components/Reveal";

/**
 * HOW WE WORK (process band)
 * --------------------------
 * A simple four-step process that explains the "one accountable partner"
 * value. Real, generic-accurate content (not a fabricated claim). Light
 * section, numbered steps with a crimson→green connecting rule.
 */
const steps = [
  {
    num: "01",
    title: "Enquiry",
    body: "Tell us what you're planning. We listen, advise, and agree what success looks like.",
  },
  {
    num: "02",
    title: "Survey & scope",
    body: "We assess the requirement and set out a clear plan, programme and quotation.",
  },
  {
    num: "03",
    title: "Delivery",
    body: "One coordinated team executes to specification — the same standard across every discipline.",
  },
  {
    num: "04",
    title: "Handover",
    body: "We finish on programme, hand over cleanly, and stay available for what comes next.",
  },
];

export default function Process() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24">
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-crimson">
            <span className="sssam-diamond" aria-hidden />
            How we work
          </p>
          <h2 className="mt-5 text-balance text-3xl font-semibold text-ink sm:text-4xl">
            One clear process, from first call to final handover.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={(i % 4) * 0.06}>
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span className="font-display text-4xl font-medium tabular-nums text-crimson">
                    {s.num}
                  </span>
                  {/* connecting rule (hidden on the last item) */}
                  {i < steps.length - 1 && (
                    <span className="h-0.5 flex-1 rounded-full brand-rule opacity-70" aria-hidden />
                  )}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
