import type { Metadata } from "next";
import ProjectsGallery from "@/components/ProjectsGallery";
import Reveal from "@/components/Reveal";

/**
 * PROJECTS PAGE
 * -------------
 * Intro header + a filterable gallery (see ProjectsGallery). Content comes
 * from projects.ts.
 */
export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work from SSSAM Limited across construction, engineering, " +
    "farming, supply, trade, plumbing and aviation. Filter projects by division.",
};

export default function ProjectsPage() {
  return (
    <main className="bg-paper">
      <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-16 sm:pt-20">
        <Reveal className="max-w-3xl">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-crimson">
            <span className="sssam-diamond" aria-hidden />
            Our work
          </p>
          <h1 className="mt-5 text-balance text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
            Projects across every division.
          </h1>
          <span
            className="mt-6 block h-1 w-20 rounded-full brand-rule"
            aria-hidden
          />
          <p className="mt-6 text-lg leading-relaxed text-charcoal">
            A selection of work from across the group. Filter by division to see
            how one accountable partner delivers, whatever the discipline.
          </p>
        </Reveal>

        <div className="mt-14">
          <ProjectsGallery />
        </div>
      </div>
    </main>
  );
}
