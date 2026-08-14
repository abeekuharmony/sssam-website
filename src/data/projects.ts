/**
 * SSSAM LIMITED — projects
 * ------------------------
 * Feeds the homepage "Selected work" slider AND the /projects gallery filter.
 *
 * ⚠️ IMPORTANT: these are PLACEHOLDER projects. The titles are generic,
 * category-level descriptions (not real named contracts) so nothing false is
 * published. Replace each `title`, `location`, `year` and `image` with a REAL
 * SSSAM project when you have the details. `division` must match a slug in
 * divisions.ts so the gallery filter works.
 */

export type Project = {
  slug: string;
  title: string;
  division: string; // must match a Division.slug
  category: string; // human-readable division name (shown as a tag)
  location: string;
  year: string;
  image: string; // ⚠️ PLACEHOLDER image path
  featured: boolean; // show in the homepage slider?
};

export const projects: Project[] = [
  {
    slug: "highway-access-road",
    title: "Access Road & Drainage Works",
    division: "roads-building",
    category: "Roads & Building",
    location: "Greater Accra — placeholder",
    year: "2023",
    image: "/images/projects/roads-1.jpg",
    featured: true,
  },
  {
    slug: "commercial-complex",
    title: "Commercial Complex Construction",
    division: "roads-building",
    category: "Roads & Building",
    location: "Accra — placeholder",
    year: "2022",
    image: "/images/projects/building-1.jpg",
    featured: true,
  },
  {
    slug: "power-distribution",
    title: "Industrial Power Distribution",
    division: "electrical-engineering",
    category: "Electrical & Engineering",
    location: "Tema — placeholder",
    year: "2023",
    image: "/images/projects/electrical-1.jpg",
    featured: true,
  },
  {
    slug: "mixed-crop-farm",
    title: "Mixed-Crop Farm Development",
    division: "farming",
    category: "General Farming",
    location: "Eastern Region — placeholder",
    year: "2021",
    image: "/images/projects/farming-1.jpg",
    featured: true,
  },
  {
    slug: "institutional-supply",
    title: "Institutional Materials Supply",
    division: "general-merchants-suppliers",
    category: "General Merchants and Suppliers",
    location: "Multi-site — placeholder",
    year: "2024",
    image: "/images/projects/suppliers-1.jpg",
    featured: false,
  },
  {
    slug: "wholesale-distribution",
    title: "Wholesale Distribution Programme",
    division: "general-merchants-suppliers",
    category: "General Merchants and Suppliers",
    location: "Accra — placeholder",
    year: "2022",
    image: "/images/projects/merchants-1.jpg",
    featured: false,
  },
  {
    slug: "water-sanitation",
    title: "Water & Sanitation Systems",
    division: "plumbing",
    category: "Plumbing Works",
    location: "Greater Accra — placeholder",
    year: "2023",
    image: "/images/projects/plumbing-1.jpg",
    featured: true,
  },
  {
    slug: "cross-border-freight",
    title: "Cross-Border Freight Operation",
    division: "import-export",
    category: "Import & Export",
    location: "Tema Port — placeholder",
    year: "2024",
    image: "/images/projects/trade-1.jpg",
    featured: true,
  },
  {
    slug: "aircraft-maintenance",
    title: "Aircraft Maintenance Programme",
    division: "flight-operations",
    category: "Aviation Services",
    location: "Kotoka — placeholder",
    year: "2023",
    image: "/images/projects/aviation-1.jpg",
    featured: true,
  },
  {
    slug: "corporate-travel",
    title: "Corporate Travel Programme",
    division: "travel-agency",
    category: "Travel Agency",
    location: "Accra — placeholder",
    year: "2024",
    image: "/images/projects/travel-1.jpg",
    featured: false,
  },
];
