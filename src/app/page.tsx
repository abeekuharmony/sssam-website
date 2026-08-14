import Hero from "@/components/Hero";
import Divisions from "@/components/Divisions";
import FeaturedProjects from "@/components/FeaturedProjects";
import Stats from "@/components/Stats";
import CTA from "@/components/CTA";

/**
 * HOME PAGE — complete.
 *   1. Hero               ✓
 *   2. Our Divisions      ✓
 *   3. Featured projects  ✓
 *   4. Credentials/stats  ✓
 *   5. Closing CTA        ✓
 */
export default function HomePage() {
  return (
    <main>
      <Hero />
      <Divisions />
      <FeaturedProjects />
      <Stats />
      <CTA />
    </main>
  );
}
