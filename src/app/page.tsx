import Hero from "@/components/Hero";
import Divisions from "@/components/Divisions";
import FeaturedProjects from "@/components/FeaturedProjects";
import Process from "@/components/Process";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

/**
 * HOME PAGE
 *   1. Hero
 *   2. Our Divisions
 *   3. Featured projects
 *   4. How we work (process)
 *   5. Credentials/stats
 *   6. Testimonials + client logos
 *   7. Closing CTA
 */
export default function HomePage() {
  return (
    <main>
      <Hero />
      <Divisions />
      <FeaturedProjects />
      <Process />
      <Stats />
      <Testimonials />
      <CTA />
    </main>
  );
}
