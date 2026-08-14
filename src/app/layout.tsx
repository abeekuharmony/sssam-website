import type { Metadata } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/**
 * FONTS (Pairing A — "Editorial Authority")
 * -----------------------------------------
 * Loaded through next/font, which self-hosts the files and reserves space
 * so text never shifts on load (zero layout shift / good CLS).
 *
 *  - Fraunces    → display serif for headings. Signals an established,
 *                  trustworthy, letterhead feel.
 *  - Inter Tight → clean, legible body font.
 *
 * Each exposes a CSS variable that our tokens in globals.css point at
 * (--font-display / --font-body).
 */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  // Weights we actually use across headings.
  weight: ["400", "500", "600", "700"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

/**
 * SEO METADATA
 * ------------
 * Next.js turns this into <title>, <meta> and Open Graph tags. Individual
 * pages override `title`/`description` with their own metadata export.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Diversified International Group`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "SSSAM",
    "international construction group",
    "engineering contractors",
    "aviation services",
    "roads and building construction",
    "general merchants and suppliers",
    "import export",
  ],
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Diversified International Group`,
    description: site.description,
    images: [
      {
        // ⚠️ PLACEHOLDER — add a 1200×630 share image at this path.
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — quality services without borders`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Diversified International Group`,
    description: site.description,
  },
  alternates: { canonical: site.url },
};

/**
 * LocalBusiness structured data (JSON-LD) — helps Google understand SSSAM
 * as a real Accra-based organisation for local/rich search results.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  telephone: site.phones[0].value,
  foundingDate: String(site.established),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: "Accra",
    addressRegion: "Greater Accra",
    addressCountry: "GH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.address.lat,
    longitude: site.address.lng,
  },
  identifier: site.registrationNo,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${interTight.variable} h-full`}
    >
      <body className="flex min-h-dvh flex-col">
        {/* Structured data for SEO. Rendered as static JSON in the HTML. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        {/* `grow` pushes the footer to the bottom on short pages */}
        <div className="grow">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
