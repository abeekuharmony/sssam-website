import type { Metadata } from "next";
import Link from "next/link";
import ProjectsGallery from "@/components/ProjectsGallery";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

/**
 * PROJECTS PAGE
 * -------------
 * Breadcrumb intro + a filterable gallery (see ProjectsGallery) + closing CTA,
 * styled to match the About page. Content comes from projects.ts.
 */
export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work from SSSAM Limited across construction, engineering, " +
    "farming, supply, trade, plumbing and aviation. Filter projects by division.",
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="bg-paper">
        <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-16 sm:pt-20">
          <Reveal className="max-w-3xl">
            <p className="text-sm text-muted">
              <Link href="/" className="transition-colors hover:text-crimson">
                Home
              </Link>{" "}
              / <span className="text-crimson">Projects</span>
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
              Projects across every division.
            </h1>
            <span
              className="mt-6 block h-1 w-20 rounded-full brand-rule"
              aria-hidden
            />
            <p className="mt-6 text-lg leading-relaxed text-charcoal">
              A selection of work from across the group. Filter by division to
              see how one accountable partner delivers, whatever the discipline.
            </p>
          </Reveal>

          <div className="mt-14">
            <ProjectsGallery />
          </div>
        </div>
      </section>

      {/* Closing CTA — consistent with About & Services */}
      <CTA />
    </main>
  );
}
