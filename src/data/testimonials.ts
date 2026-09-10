/**
 * SSSAM LIMITED — testimonials & client logos
 * -------------------------------------------
 * Add REAL quotes only. The Testimonials section auto-hides while these
 * arrays are empty, so nothing placeholder ever shows on the site.
 *
 * When you have them, add up to 2 like this (name + project, no company):
 *   { quote: "…what SSSAM delivered…", name: "Ama Mensah", project: "Tema access road" }
 */

export type Testimonial = {
  quote: string;
  name: string;
  project: string;
};

export const testimonials: Testimonial[] = [
  // ⬜ Add the first real quote here (name + project)
  // ⬜ Add the second real quote here (name + project)
];

// Real client/partner logos only (drop images in /public/images/clients/).
export const clientLogos: string[] = [];
