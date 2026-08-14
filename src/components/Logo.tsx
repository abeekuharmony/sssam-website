import Link from "next/link";
import { site } from "@/data/site";

/**
 * SSSAM LOGO — the real brand mark
 * --------------------------------
 * The emblem is SSSAM's actual 4-piece geometric mark (from SSSAM.svg):
 *   • red        (#ed1c24) — top
 *   • crimson    (#ac1929) — left
 *   • green      (#0aa732) — right
 *   • dark green (#086f03) — bottom-left
 *
 * We inline the paths (rather than an <img>) so we can animate the pieces in
 * the hero. The full stacked logo (emblem + wordmark) also lives at
 * /public/sssam-logo.svg if you ever want the exact lock-up as an image.
 *
 * The small diamond MOTIF used for bullets/dividers across the site is the
 * separate `.sssam-diamond` CSS class (kept as a recurring accent).
 */

// The emblem's own coordinate box (cropped from the full 1500×1500 artwork).
export const EMBLEM_VIEWBOX = "434.921875 149.996094 608.578125 794.222656";

// The four coloured pieces, in a pleasant assemble order (top → left → right → bottom).
export const EMBLEM_PIECES = [
  {
    fill: "#ed1c24", // red — top
    d: "M 817.277344 332.59375 L 938.976562 454.292969 L 913.335938 479.941406 L 965.582031 532.191406 L 966.871094 530.910156 L 1043.5 454.285156 L 739.210938 149.996094 L 739.210938 254.527344 L 817.277344 332.59375",
  },
  {
    fill: "#ac1929", // crimson — left
    d: "M 539.429688 454.285156 L 739.195312 254.519531 L 739.210938 254.527344 L 739.210938 149.996094 L 434.921875 454.285156 L 511.550781 530.910156 L 739.210938 758.5625 L 739.210938 654.058594 L 539.429688 454.285156",
  },
  {
    fill: "#0aa732", // green — right
    d: "M 739.210938 335.652344 L 739.210938 440.15625 L 938.976562 639.921875 L 817.304688 761.601562 L 739.210938 839.710938 L 739.210938 944.21875 L 1043.5 639.929688 L 966.871094 563.3125 L 739.210938 335.652344",
  },
  {
    fill: "#086f03", // dark green — bottom-left
    d: "M 661.089844 761.601562 L 539.429688 639.929688 L 565.085938 614.273438 L 512.839844 562.023438 L 511.550781 563.304688 L 511.550781 563.3125 L 434.921875 639.929688 L 739.210938 944.21875 L 739.210938 839.710938 L 661.089844 761.601562",
  },
];

/**
 * The emblem on its own. Pass `animated` to make the four pieces assemble on
 * load (used in the hero); static everywhere else.
 */
export function LogoEmblem({
  className = "",
  animated = false,
  mono = false,
  decorative = false,
}: {
  className?: string;
  animated?: boolean;
  /** Fill every piece with currentColor — for faint single-tone watermarks. */
  mono?: boolean;
  /** Purely decorative (e.g. a background watermark): hide from a11y tree. */
  decorative?: boolean;
}) {
  return (
    <svg
      viewBox={EMBLEM_VIEWBOX}
      className={className}
      role={decorative ? "presentation" : "img"}
      aria-label={decorative ? undefined : `${site.name} emblem`}
      aria-hidden={decorative || undefined}
    >
      {EMBLEM_PIECES.map((piece, i) => (
        <path
          key={i}
          d={piece.d}
          fill={mono ? "currentColor" : piece.fill}
          className={animated ? "emblem-piece" : undefined}
          // Staggered start so the pieces converge one after another.
          style={
            animated ? { animationDelay: `${0.2 + i * 0.16}s` } : undefined
          }
        />
      ))}
    </svg>
  );
}

/**
 * Full logo: emblem + wordmark, linked to the homepage. The wordmark colour
 * comes from the parent (white over the dark hero, ink on light pages).
 */
export function Logo({
  className = "",
  emblemClass = "h-9 w-auto",
}: {
  className?: string;
  emblemClass?: string;
}) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label={`${site.name} — home`}
    >
      <LogoEmblem className={emblemClass} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-semibold tracking-tight">
          SSSAM
        </span>
        <span className="text-[0.6rem] font-medium uppercase tracking-[0.28em] opacity-70">
          Limited
        </span>
      </span>
    </Link>
  );
}
