/**
 * IMAGE CLUSTER
 * -------------
 * The "big photo with a smaller photo overlapping its corner" arrangement,
 * set in a green offset frame (the brand's second colour). Gives the pages
 * the layered, image-led feel of the reference design.
 *
 * Images are background layers so missing placeholder files fail gracefully
 * (a dark block, never a broken-image icon). `flip` mirrors the layout so
 * alternating sections don't look identical.
 *
 * ⚠️ PLACEHOLDER: drop real photos at the `main` / `inset` paths.
 */
export default function ImageCluster({
  main,
  inset,
  mainAlt,
  insetAlt = "",
  flip = false,
}: {
  main: string;
  inset?: string;
  mainAlt: string;
  insetAlt?: string;
  flip?: boolean;
}) {
  return (
    <div className={`relative ${inset ? "mb-12 sm:mb-8 lg:mb-0" : ""}`}>
      {/* Green frame peeking out behind the main image */}
      <div
        aria-hidden
        className={`absolute h-full w-full rounded-2xl bg-forest ${
          flip ? "-bottom-4 -left-4" : "-bottom-4 -right-4"
        }`}
      />

      {/* Main image */}
      <div
        className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-premium shadow-sm"
        role="img"
        aria-label={mainAlt}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${main}')` }}
        />
      </div>

      {/* Smaller overlapping image with a paper border to separate it */}
      {inset && (
        <div
          className={`absolute -bottom-10 w-2/5 sm:-bottom-8 ${
            flip ? "-left-4 sm:-left-6" : "-right-4 sm:-right-6"
          }`}
        >
          <div
            className="relative aspect-square overflow-hidden rounded-xl border-[6px] border-paper bg-premium shadow-lg"
            role="img"
            aria-label={insetAlt}
          >
            <div
              aria-hidden
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${inset}')` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
