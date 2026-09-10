/**
 * SSSAM LIMITED — testimonials & client logos
 * -------------------------------------------
 * ⚠️ PLACEHOLDER content. These MUST be replaced with REAL client quotes and
 * real partner/client names before launch — fake testimonials on a live site
 * are misleading (and illegal in many places). Ask SSSAM for 2–4 genuine
 * quotes and the names/logos of clients or partners they can showcase.
 *
 * To add a real quote: replace `quote`, `name`, and `org`.
 * To add a real logo later: drop an image in /public/images/clients/ and swap
 * the `name` string for an <img> in the Testimonials component.
 */

export type Testimonial = {
  quote: string;
  name: string;
  org: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Add a real client testimonial here — a sentence or two on what SSSAM delivered and how it went.",
    name: "Client name",
    org: "Organisation / project",
  },
  {
    quote:
      "Add a second genuine quote — ideally from a different division (e.g. construction, aviation, or supply).",
    name: "Client name",
    org: "Organisation / project",
  },
  {
    quote:
      "Add a third quote that speaks to reliability, quality, or delivering across multiple disciplines.",
    name: "Client name",
    org: "Organisation / project",
  },
];

// ⚠️ PLACEHOLDER — replace with the names (or later, logos) of real clients
// or partners SSSAM is permitted to showcase.
export const clientLogos: string[] = [
  "Client / Partner",
  "Client / Partner",
  "Client / Partner",
  "Client / Partner",
  "Client / Partner",
];
