"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Keyboard, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import type { Division } from "@/data/divisions";
import Reveal from "@/components/Reveal";

/**
 * DIVISION SECTION (Services page)
 * --------------------------------
 * One full write-up for a division + a Swiper carousel of its operation
 * photos. Layout alternates left/right down the page (zigzag) and the
 * background alternates paper / paper-2 for rhythm — so eight divisions never
 * read as eight identical rows.
 *
 * `index` drives the alternation. The section `id` is the division slug, so
 * links like /services/#aviation scroll here (scroll-mt clears the header).
 */
export default function DivisionSection({
  division,
  index,
}: {
  division: Division;
  index: number;
}) {
  const reversed = index % 2 === 1; // odd rows flip the columns
  const shade = reversed ? "bg-paper-2" : "bg-paper";

  return (
    <section id={division.slug} className={`scroll-mt-28 ${shade}`}>
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Carousel. `min-w-0` lets this grid item shrink to the column on
              mobile — without it the Swiper forces the column ~2900px wide and
              breaks the whole page layout. */}
          <Reveal className={`min-w-0 ${reversed ? "lg:order-2" : ""}`}>
            <DivisionCarousel division={division} />
          </Reveal>

          {/* Write-up */}
          <Reveal delay={0.1} className={`min-w-0 ${reversed ? "lg:order-1" : ""}`}>
            <div className="flex items-center gap-4">
              <span className="font-display text-5xl font-medium tabular-nums text-crimson">
                {division.num}
              </span>
              <span className="h-px flex-1 bg-line" />
            </div>

            <h2 className="mt-5 text-3xl font-semibold text-ink sm:text-4xl">
              {division.name}
            </h2>
            <p className="mt-2 text-lg text-muted">{division.tagline}</p>
            <p className="mt-5 leading-relaxed text-charcoal">{division.body}</p>

            {/* Capabilities — green check bullets */}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {division.capabilities.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-2.5 text-sm text-charcoal"
                >
                  <span className="mt-0.5 shrink-0 text-forest" aria-hidden>
                    <svg viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]">
                      <path
                        d="M4 10.5l3.5 3.5L16 6"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** The per-division photo carousel, set in a green offset frame. */
function DivisionCarousel({ division }: { division: Division }) {
  return (
    <div className="relative">
      {/* Green frame peeking out behind the image (the brand's second colour) */}
      <div
        aria-hidden
        className="absolute -bottom-3 -right-3 h-full w-full rounded-lg bg-forest"
      />
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-lg bg-premium shadow-sm"
        // Brand the Swiper pagination via its CSS variables.
        style={
          {
            "--swiper-pagination-color": "var(--color-crimson)",
            "--swiper-pagination-bullet-inactive-color": "#ffffff",
            "--swiper-pagination-bullet-inactive-opacity": "0.5",
            "--swiper-pagination-bottom": "12px",
          } as React.CSSProperties
        }
      >
        <Swiper
        modules={[Pagination, Keyboard, A11y]}
        className="h-full w-full"
        pagination={{ clickable: true }}
        keyboard={{ enabled: true }}
        loop
        grabCursor
        a11y={{ enabled: true }}
      >
        {division.images.map((src, i) => (
          <SwiperSlide key={src}>
            <div className="relative h-full w-full">
              {/* ⚠️ PLACEHOLDER photo — drop a real image at this path.
                  Background layer so a missing file fails gracefully. */}
              <div
                aria-hidden
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${src}')` }}
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-premium/75 via-premium/10 to-transparent"
              />
              <span className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-paper">
                <span className="sssam-diamond scale-75" aria-hidden />
                {division.name} — operations {i + 1}
              </span>
            </div>
          </SwiperSlide>
        ))}
        </Swiper>
      </div>
    </div>
  );
}
