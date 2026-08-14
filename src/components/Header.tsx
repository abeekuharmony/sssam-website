"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { site } from "@/data/site";

/**
 * SITE HEADER
 * -----------
 * Behaviour (explained for future edits):
 *  - On the HOME page it starts transparent and overlays the dark hero
 *    (white text). Once you scroll down — or on any inner page — it becomes
 *    a solid warm-paper bar with ink text and a hairline underneath.
 *  - It's `fixed`, so it floats over content. On inner pages we render a
 *    spacer of the same height so nothing hides behind it.
 *  - The mobile menu is keyboard-accessible: the button reports its state,
 *    Escape closes it, and the page can't scroll while it's open.
 */
export default function Header() {
  const pathname = usePathname();
  // Only the homepage has a dark hero to overlay transparently.
  const overlay = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Track scroll so the bar can switch from transparent to solid.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); // set correct state on first render
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape, and lock body scroll while it's open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close the menu whenever the route changes (link clicked).
  useEffect(() => setMenuOpen(false), [pathname]);

  // Solid bar when: scrolled, on an inner page, or the mobile menu is open.
  const solid = scrolled || !overlay || menuOpen;

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          solid
            ? "bg-paper/95 text-ink shadow-[0_1px_0_0_var(--color-line)] backdrop-blur-sm"
            : "bg-transparent text-paper",
        ].join(" ")}
      >
        <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-6">
          <Logo />

          {/* Desktop navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            {site.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "relative text-sm font-medium transition-opacity hover:opacity-100",
                    active ? "opacity-100" : "opacity-75",
                  ].join(" ")}
                >
                  {item.label}
                  {/* Crimson underline marks the active page */}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 h-0.5 w-full bg-crimson" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {/* Simple hamburger / close icon drawn with spans */}
            <span className="relative block h-4 w-6" aria-hidden>
              <span
                className={[
                  "absolute left-0 block h-0.5 w-6 bg-current transition-transform duration-300",
                  menuOpen ? "top-1.5 rotate-45" : "top-0",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute left-0 top-1.5 block h-0.5 w-6 bg-current transition-opacity duration-200",
                  menuOpen ? "opacity-0" : "opacity-100",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute left-0 block h-0.5 w-6 bg-current transition-transform duration-300",
                  menuOpen ? "top-1.5 -rotate-45" : "top-3",
                ].join(" ")}
              />
            </span>
          </button>
        </div>

        {/* Mobile menu panel */}
        <div
          id="mobile-menu"
          className={[
            "overflow-hidden border-t border-line bg-paper text-ink transition-[max-height] duration-300 ease-out md:hidden",
            menuOpen ? "max-h-96" : "max-h-0",
          ].join(" ")}
        >
          <nav
            aria-label="Mobile"
            className="flex flex-col gap-1 px-6 py-4"
          >
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 py-2.5 text-base font-medium"
              >
                <span className="sssam-diamond scale-75" aria-hidden />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Spacer so inner-page content clears the fixed header.
          The home hero handles its own spacing, so no spacer there. */}
      {!overlay && <div className="h-20" aria-hidden />}
    </>
  );
}
