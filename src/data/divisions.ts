/**
 * SSSAM LIMITED — the nine divisions
 * ----------------------------------
 * This is the "spine" of the whole website. The homepage showcase, the
 * Services write-ups, the Projects filter, and the Contact form dropdown
 * all read from this single array. Edit a division once here and it updates
 * everywhere.
 *
 * For each division:
 *  - `num`      the big display number 01–09 used in the design
 *  - `slug`     used in links + as an image name prefix (keep it url-safe)
 *  - `name`     the official division name
 *  - `tagline`  one confident line for cards/hero
 *  - `summary`  a short paragraph for the homepage showcase
 *  - `body`     the fuller Services write-up (2–3 sentences, specific)
 *  - `capabilities`  3–5 concrete things this division actually does
 *  - `images`   ⚠️ PLACEHOLDER paths — drop real photos at these names in
 *               /public/images/ and everything wires up automatically.
 */

export type Division = {
  num: string;
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  body: string;
  capabilities: string[];
  images: string[];
};

export const divisions: Division[] = [
  {
    num: "01",
    slug: "flight-operations",
    name: "Flight Operations & Aviation Services",
    tagline: "Aviation expertise, from hangar to horizon.",
    summary:
      "Flight operations, aircraft maintenance, repair and overhaul, ground handling, and aviation training and consulting under one roof.",
    body:
      "Our aviation division covers flight operations, maintenance, repair and overhaul (MRO), ground handling, and training and consulting. Working to strict aviation standards, we support aircraft and operators with the technical depth and discipline the sector demands.",
    capabilities: [
      "Flight operations",
      "Maintenance, repair & overhaul (MRO)",
      "Ground handling",
      "Aviation training & consulting",
    ],
    images: [
      "/images/aviation-1.jpg",
      "/images/aviation-2.jpg",
      "/images/aviation-3.jpg",
    ],
  },
  {
    num: "02",
    slug: "roads-building",
    name: "Roads & Building Construction",
    tagline: "Roads, foundations and structures built to last.",
    summary:
      "From access roads to commercial buildings, we deliver civil and structural works engineered to endure demanding climates and heavy use for decades.",
    body:
      "Our construction division handles road formation, drainage, reinforced-concrete structures and turnkey building projects across the residential, commercial and public sectors. We manage each site from ground survey and earthworks through to finishing, holding to programme and to specification on every pour.",
    capabilities: [
      "Road formation, surfacing & drainage",
      "Reinforced-concrete & structural works",
      "Commercial & residential buildings",
      "Site survey, earthworks & foundations",
    ],
    images: [
      "/images/construction-1.jpg",
      "/images/construction-2.jpg",
      "/images/construction-3.jpg",
    ],
  },
  {
    num: "03",
    slug: "electrical-engineering",
    name: "Electrical & Engineering Works",
    tagline: "Power and systems, engineered for reliability.",
    summary:
      "Electrical installation, distribution and maintenance for buildings and industrial sites — designed for safety, uptime and inspection compliance.",
    body:
      "We design, install and maintain electrical systems for commercial buildings, plants and infrastructure: LV/MV distribution, standby power, controls and industrial wiring. Our engineers work to international standards, delivering installations that pass inspection and keep running.",
    capabilities: [
      "LV/MV distribution & wiring",
      "Standby & backup power systems",
      "Industrial controls & panels",
      "Testing, inspection & maintenance",
    ],
    images: [
      "/images/electrical-1.jpg",
      "/images/electrical-2.jpg",
      "/images/electrical-3.jpg",
    ],
  },
  {
    num: "04",
    slug: "farming",
    name: "General Farming",
    tagline: "Cultivating food security at scale.",
    summary:
      "Crop and mixed farming operations that supply markets and our own merchant network with consistent, quality produce.",
    body:
      "Our farming division runs crop and mixed-farming operations geared to seasonal demand and reliable yields. We invest in land preparation, quality inputs and post-harvest handling so that produce reaches markets — including our own supply and merchant divisions — reliably and at scale.",
    capabilities: [
      "Crop & mixed farming",
      "Land preparation & inputs",
      "Post-harvest handling & storage",
      "Supply to markets & merchants",
    ],
    images: [
      "/images/farming-1.jpg",
      "/images/farming-2.jpg",
      "/images/farming-3.jpg",
    ],
  },
  {
    num: "05",
    slug: "general-suppliers",
    name: "General Suppliers",
    tagline: "The right materials, delivered on schedule.",
    summary:
      "Procurement and supply of construction materials, equipment and industrial goods to projects and institutions across multiple markets.",
    body:
      "We source and supply construction materials, plant, equipment and industrial consumables to contractors, institutions and government projects. With established supplier relationships and our own logistics, we keep sites stocked and schedules on track.",
    capabilities: [
      "Construction materials & consumables",
      "Plant & equipment supply",
      "Institutional & government procurement",
      "Logistics & scheduled delivery",
    ],
    images: [
      "/images/suppliers-1.jpg",
      "/images/suppliers-2.jpg",
      "/images/suppliers-3.jpg",
    ],
  },
  {
    num: "06",
    slug: "general-merchants",
    name: "General Merchants",
    tagline: "Trading goods that keep commerce moving.",
    summary:
      "A merchant operation dealing in consumer and commercial goods, connecting quality products with markets at home and abroad.",
    body:
      "Our merchant division trades in a broad range of consumer and commercial goods, moving products from source to market efficiently. We combine sharp sourcing with a distribution reach that extends across regional and international markets.",
    capabilities: [
      "Consumer & commercial goods trading",
      "Wholesale & distribution",
      "Sourcing & vendor management",
      "Nationwide market reach",
    ],
    images: [
      "/images/merchants-1.jpg",
      "/images/merchants-2.jpg",
      "/images/merchants-3.jpg",
    ],
  },
  {
    num: "07",
    slug: "plumbing",
    name: "Plumbing Works",
    tagline: "Water and waste systems done properly.",
    summary:
      "Complete plumbing installation and maintenance for buildings and developments — clean water in, waste water out, no shortcuts.",
    body:
      "We install and maintain water supply, drainage and sanitary systems for residential, commercial and institutional buildings. From pipework and fixtures to pumps and treatment connections, our plumbing teams deliver systems that are leak-free and built to code.",
    capabilities: [
      "Water supply & distribution",
      "Drainage & sanitary systems",
      "Pumps, tanks & fixtures",
      "Maintenance & repairs",
    ],
    images: [
      "/images/plumbing-1.jpg",
      "/images/plumbing-2.jpg",
      "/images/plumbing-3.jpg",
    ],
  },
  {
    num: "08",
    slug: "import-export",
    name: "Import & Export of General Goods",
    tagline: "Connecting markets to global trade.",
    summary:
      "Import and export of general goods, handling sourcing, freight, customs and delivery so clients trade across borders with confidence.",
    body:
      "Our trade division manages the import and export of general goods end to end: international sourcing, freight forwarding, customs clearance and inland delivery. We navigate the paperwork and logistics so our clients can move goods across borders reliably.",
    capabilities: [
      "International sourcing",
      "Freight forwarding (sea & air)",
      "Customs clearance & compliance",
      "Inland delivery & distribution",
    ],
    images: [
      "/images/trade-1.jpg",
      "/images/trade-2.jpg",
      "/images/trade-3.jpg",
    ],
  },
  {
    num: "09",
    slug: "travel-agency",
    name: "Travel Agency",
    tagline: "Travel, arranged and managed end to end.",
    summary:
      "A full-service travel agency handling flights, tours, visas and corporate travel — the natural complement to our aviation division.",
    body:
      "Our travel agency arranges flights, holidays, corporate travel, visa support and tailored itineraries. Backed by the group's aviation expertise, we take the effort out of booking and managing travel for individuals and organisations alike.",
    capabilities: [
      "Flight booking & ticketing",
      "Corporate & group travel",
      "Tours & holiday packages",
      "Visa & travel support",
    ],
    images: [
      "/images/travel-1.jpg",
      "/images/travel-2.jpg",
      "/images/travel-3.jpg",
    ],
  },
];
