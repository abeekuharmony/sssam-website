import Link from "next/link";
import { LogoEmblem } from "@/components/Logo";
import { site } from "@/data/site";
import { divisions } from "@/data/divisions";

/**
 * SITE FOOTER
 * -----------
 * A premium dark (#14110F) closing band. Pure server component — no client
 * JavaScript. All content comes from the data files, so editing a phone
 * number or division updates here automatically.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-premium text-paper">
      {/* Crimson→green brand rule echoing the logo's two colours */}
      <div className="brand-rule h-1 w-full" aria-hidden />
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        {/* Top: brand + link columns */}
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand block */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <LogoEmblem className="h-10 w-10" />
              <span className="font-display text-2xl font-semibold">
                SSSAM <span className="text-paper/60">Limited</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">
              {site.tagline}. A diversified international group delivering across
              nine disciplines from our headquarters in Accra.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-paper/50">
              Est. {site.established} · Reg. No. {site.registrationNo}
            </p>
          </div>

          {/* Divisions */}
          <div className="md:col-span-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-paper/90">
              <span className="sssam-diamond scale-75" aria-hidden />
              Divisions
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-y-2 sm:grid-cols-2">
              {divisions.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/services/#${d.slug}`}
                    className="group flex items-baseline gap-2 text-sm text-paper/70 transition-colors hover:text-vibrant"
                  >
                    <span className="font-display text-xs text-crimson">
                      {d.num}
                    </span>
                    <span className="group-hover:underline">{d.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-paper/90">
              <span className="sssam-diamond scale-75" aria-hidden />
              Get in touch
            </h3>
            <address className="mt-4 space-y-3 text-sm not-italic text-paper/70">
              <p>
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.country}
              </p>
              <p>
                {site.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="block transition-colors hover:text-paper"
                  >
                    {phone.value}
                  </a>
                ))}
              </p>
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="text-vibrant transition-opacity hover:opacity-80"
                >
                  {site.email}
                </a>
              </p>
            </address>
            <Link
              href="/contact/"
              className="mt-6 inline-flex rounded-sm border border-paper/25 px-4 py-2 text-sm font-medium transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              Start a conversation
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-paper"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
