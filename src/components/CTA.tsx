import Link from "next/link";
import Reveal from "@/components/Reveal";

/**
 * CLOSING CALL-TO-ACTION
 * ----------------------
 * A compact crimson band. Text sits on the left, the buttons on the right, so
 * the band fills its width and stays short — no large empty space. Used on the
 * Home, Services and About pages. Server component (entrance via <Reveal>).
 */
export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-crimson text-paper">
      {/* Faint diamond motif, kept subtle */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-1/2 h-64 w-64 -translate-y-1/2 rotate-45 rounded-[28px] border border-paper/10"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 py-14 sm:py-16">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            {/* Copy */}
            <div className="max-w-xl">
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-paper">
                <span
                  className="inline-block h-2.5 w-2.5 rotate-45 rounded-[1px] bg-paper"
                  aria-hidden
                />
                Let&rsquo;s build together
              </p>
              <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-[1.08] sm:text-4xl">
                Start your next project with a group that delivers.
              </h2>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 lg:shrink-0">
              <Link
                href="/contact/"
                className="rounded-sm bg-paper px-7 py-3.5 text-sm font-semibold text-crimson transition-colors hover:bg-white"
              >
                Start a conversation
              </Link>
              <Link
                href="/services/"
                className="rounded-sm border border-paper/50 px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-paper hover:text-crimson"
              >
                Explore our services
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
