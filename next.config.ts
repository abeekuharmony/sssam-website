import type { NextConfig } from "next";

/**
 * SSSAM LIMITED — Next.js configuration
 * -------------------------------------
 * This site is deployed to cPanel SHARED HOSTING, which has no Node.js
 * server. So we export the whole site to plain HTML/CSS/JS files.
 *
 * Because of this, the site must NOT use any server-only features:
 * no server actions, no route handlers / API routes, no getServerSideProps.
 * (The contact form posts directly to Web3Forms from the browser instead.)
 */
const nextConfig: NextConfig = {
  // Produce a fully static site in the `out/` folder on `next build`.
  // The contents of `out/` are what you upload to cPanel `public_html`.
  output: "export",

  // cPanel serves files from folders, so every route becomes /route/index.html.
  // trailingSlash keeps links pointing at the folder form (/about/) so they
  // resolve correctly as static files.
  trailingSlash: true,

  images: {
    // Next's image optimizer needs a running server, which we don't have.
    // This makes <Image> emit the original file untouched — we hand-optimize
    // the source images ourselves before uploading.
    unoptimized: true,
  },
};

export default nextConfig;
