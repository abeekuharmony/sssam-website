"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import { divisions } from "@/data/divisions";

/**
 * PROJECTS GALLERY (Projects page)
 * --------------------------------
 * A filterable grid. Notes:
 *  - Filter chips are buttons with aria-pressed; a polite live region
 *    announces the result count when the filter changes.
 *  - Cards reflow/fade with Framer Motion layout animation (reduced-motion
 *    safe).
 *  - Every card is rendered server-side, so with JavaScript off all projects
 *    still show — only the filtering goes inert. No blank page.
 */

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ProjectsGallery() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string>("all");

  // Filter chips: "All" + only divisions that actually have projects,
  // kept in divisions.ts order.
  const filters = useMemo(
    () => [
      { key: "all", label: "All work" },
      ...divisions
        .filter((d) => projects.some((p) => p.division === d.slug))
        .map((d) => ({ key: d.slug, label: d.name })),
    ],
    [],
  );

  const shown =
    active === "all"
      ? projects
      : projects.filter((p) => p.division === active);

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-2.5">
        {filters.map((f) => {
          const isActive = active === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(f.key)}
              className={[
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-ink text-paper"
                  : "border border-line text-charcoal hover:border-ink",
              ].join(" ")}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Result count (announced to screen readers on change) */}
      <p aria-live="polite" className="mt-5 text-sm text-muted">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>

      {/* Grid */}
      <motion.div
        layout={!reduce}
        className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.article
              key={p.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="group relative"
            >
              {/* Green frame peeking behind the card (matches the About look) */}
              <div
                aria-hidden
                className="absolute -bottom-2 -right-2 h-full w-full rounded-md bg-forest"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-premium">
                {/* ⚠️ PLACEHOLDER photo — background layer for graceful fallback */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-cover bg-center opacity-70 transition-transform duration-500 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url('${p.image}')` }}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-premium via-premium/40 to-transparent"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-paper">
                  <span className="sssam-diamond scale-75" aria-hidden />
                  {p.category}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h2 className="font-display text-xl font-semibold text-paper">
                    {p.title}
                  </h2>
                  <p className="mt-1 text-sm text-paper/80">
                    {p.location} · {p.year}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
