/**
 * SSSAM LIMITED — global site data
 * --------------------------------
 * EDIT THIS FILE to change contact details, navigation, or company facts.
 * Everything here flows into the header, footer, contact page, and SEO tags,
 * so you never have to hunt through component code.
 *
 * Items marked  // ⚠️ PLACEHOLDER  are things you must replace with real
 * values before the site goes live.
 */

export const site = {
  name: "SSSAM LIMITED",
  shortName: "SSSAM",
  tagline: "Quality Services without borders since 2013",
  // A one-line description used for SEO and social sharing.
  description:
    "SSSAM Limited is a diversified international group established in 2013, " +
    "delivering construction, engineering, farming, supply, aviation and " +
    "airport services across borders from our headquarters in Accra.",

  established: 2013,
  registrationNo: "C0002786044",

  url: "https://www.sssamltd.com",
  email: "info@sssamltd.com",

  // ⚠️ PLACEHOLDER phone numbers — replace with SSSAM's real lines.
  phones: [
    { label: "Main line", value: "+233 302 123 456", href: "tel:+233302123456" },
    { label: "Mobile", value: "+233 244 678 901", href: "tel:+233244678901" },
  ],

  address: {
    // ⚠️ PLACEHOLDER street/postal address — replace with the real one.
    line1: "SSSAM House",
    line2: "Accra, Greater Accra Region",
    country: "Ghana",
    // Used for the map + LocalBusiness SEO. Accra city centre for now.
    // ⚠️ Replace lat/lng with SSSAM's real coordinates when known.
    lat: 5.6037,
    lng: -0.187,
  },

  // ⚠️ PLACEHOLDER — get a free key at https://web3forms.com and paste it here.
  web3formsKey: "WEB3FORMS_KEY",

  // Primary navigation, shared by header + footer.
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services/" },
    { label: "About", href: "/about/" },
    { label: "Projects", href: "/projects/" },
    { label: "Contact", href: "/contact/" },
  ],
} as const;

export type Site = typeof site;
