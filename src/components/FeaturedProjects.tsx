"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard, A11y } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper/types";
import "swiper/css";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";

/**
 * FEATURED PROJECTS (Home section 3)
 * ----------------------------------
 * A horizontal "strip" of selected work built with Swiper. Design notes:
 *  - Slides "peek" (next card partially visible) so it reads as an editorial
 *    strip, not a boxed carousel.
 *  - Keyboard + A11y Swiper modules make it fully keyboard-navigable.
 *  - Each card's photo is a background layer over a dark base, so missing
 *    placeholder images show a tasteful dark card (never a broken icon).
 */

const featured = projects.filter((p) => p.featured);

export default function FeaturedProjects() {
  const swiperRef = useRef<SwiperClass | null>(null);
  // Track position so we can disable the arrows at the ends.
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = (s: SwiperClass) => {
    setAtStart(s.isBeginning);
    setAtEnd(s.isEnd);
  };

  return (
    <section className="bg-paper-2">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28">
        {/* Header: heading left, controls + link right */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-crimson">
              <span className="sssam-diamond" aria-hidden />
              Selected work
            </p>
            <h2 className="mt-5 max-w-2xl text-balance text-4xl font-semibold text-ink sm:text-5xl">
              Projects that show the range.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="flex items-center gap-3">
            {/* Custom navigation arrows */}
            <button
              type="button"
              aria-label="Previous projects"
              onClick={() => swiperRef.current?.slidePrev()}
              disabled={atStart}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-crimson hover:text-crimson disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line disabled:hover:text-ink"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              aria-label="Next projects"
              onClick={() => swiperRef.current?.slideNext()}
              disabled={atEnd}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-crimson hover:text-crimson disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line disabled:hover:text-ink"
            >
              <Arrow dir="right" />
            </button>
          </Reveal>
        </div>

        {/* Slider */}
        <div className="mt-12">
          <Swiper
            modules={[Keyboard, A11y]}
            onSwiper={(s) => {
              swiperRef.current = s;
              sync(s);
            }}
            onSlideChange={sync}
            keyboard={{ enabled: true }}
            grabCursor
            spaceBetween={16}
            slidesPerView={1.15}
            breakpoints={{
              640: { slidesPerView: 2.1, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            a11y={{
              enabled: true,
              prevSlideMessage: "Previous project",
              nextSlideMessage: "Next project",
            }}
          >
            {featured.map((p) => (
              <SwiperSlide key={p.slug} className="h-auto">
                <ProjectCard project={p} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Link to full gallery */}
        <Reveal className="mt-12">
          <Link
            href="/projects/"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-ink"
          >
            View all projects
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <Arrow dir="right" small />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/** A single project card. */
function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="group relative overflow-hidden rounded-md bg-premium">
      {/* Photo layer (background so a missing image fails gracefully).
          ⚠️ PLACEHOLDER: drop a real photo at project.image. */}
      <div className="relative aspect-[4/5]">
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center opacity-70 transition-transform duration-500 ease-out group-hover:scale-105"
          style={{ backgroundImage: `url('${project.image}')` }}
        />
        {/* Dark gradient so the text stays readable over any photo */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-premium via-premium/40 to-transparent"
        />

        {/* Category tag */}
        <div className="absolute left-4 top-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-paper/90">
          <span className="sssam-diamond scale-75" aria-hidden />
          {project.category}
        </div>

        {/* Title + meta */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-display text-xl font-semibold text-paper">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-paper/70">
            {project.location} · {project.year}
          </p>
        </div>

        {/* Full-card link (covers the whole card, accessible label) */}
        <Link
          href="/projects/"
          className="absolute inset-0"
          aria-label={`${project.title} — view projects`}
        />
      </div>
    </article>
  );
}

/** Small inline arrow icon. */
function Arrow({ dir, small }: { dir: "left" | "right"; small?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={small ? "h-4 w-4" : "h-5 w-5"}
      aria-hidden
    >
      <path
        d={dir === "right" ? "M5 12h14M13 6l6 6-6 6" : "M19 12H5M11 6l-6 6 6 6"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
