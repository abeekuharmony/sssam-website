import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

/**
 * CONTACT PAGE
 * ------------
 * Intro header, then a split: a rich dark info card (contact methods + map
 * placeholder) beside the Web3Forms form.
 */
export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with SSSAM Limited in Accra, Ghana. Call, email, or send us " +
    "your project enquiry and one accountable partner will see it through.",
};

export default function ContactPage() {
  return (
    <main className="bg-paper">
      <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-16 sm:pt-20">
        {/* Intro */}
        <Reveal className="max-w-3xl">
          <p className="text-sm text-muted">
            <Link href="/" className="transition-colors hover:text-crimson">
              Home
            </Link>{" "}
            / <span className="text-crimson">Contact</span>
          </p>
          <h1 className="mt-4 text-balance text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
            Let&rsquo;s build something.
          </h1>
          <span
            className="mt-6 block h-1 w-20 rounded-full brand-rule"
            aria-hidden
          />
          <p className="mt-6 text-lg leading-relaxed text-charcoal">
            Tell us about your project and we&rsquo;ll respond quickly. Whatever
            the discipline, one accountable partner will take it from here.
          </p>
        </Reveal>

        {/* Split: info card + form */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-14">
          {/* Left — dark info card */}
          <Reveal>
            <div className="space-y-6">
              <div className="rounded-lg bg-forest p-8 text-paper">
                <h2 className="text-xl font-semibold">Reach us directly</h2>

                <ul className="mt-6 space-y-6">
                  <li>
                    <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-paper/80">
                      <span className="sssam-diamond scale-75" aria-hidden />
                      Visit
                    </p>
                    <p className="mt-2 not-italic leading-relaxed text-paper/90">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                      <br />
                      {site.address.country}
                    </p>
                  </li>

                  <li>
                    <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-paper/80">
                      <span className="sssam-diamond scale-75" aria-hidden />
                      Call
                    </p>
                    <div className="mt-2 space-y-1">
                      {site.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="block text-paper/90 transition-colors hover:text-paper"
                        >
                          {phone.value}
                          <span className="ml-2 text-xs text-paper/50">
                            {phone.label}
                          </span>
                        </a>
                      ))}
                    </div>
                  </li>

                  <li>
                    <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-paper/80">
                      <span className="sssam-diamond scale-75" aria-hidden />
                      Email
                    </p>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-2 inline-block text-paper underline decoration-paper/40 underline-offset-4 transition-colors hover:decoration-paper"
                    >
                      {site.email}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Map placeholder.
                  ⚠️ REPLACE with a real embed: paste a Google Maps "Embed a map"
                  <iframe> here (Share → Embed a map → copy iframe). */}
              <div
                className="relative grid aspect-video place-items-center overflow-hidden rounded-lg border border-dashed border-line bg-paper-2 text-center"
                aria-label="Map location placeholder — Accra, Ghana"
              >
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="mx-auto h-8 w-8 text-crimson"
                    aria-hidden
                  >
                    <path
                      d="M12 21s7-5.686 7-11a7 7 0 10-14 0c0 5.314 7 11 7 11z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle cx="12" cy="10" r="2.5" fill="currentColor" />
                  </svg>
                  <p className="mt-2 font-display text-lg font-semibold text-ink">
                    Accra, Ghana
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Map embed placeholder — add a Google Maps iframe
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </main>
  );
}
