import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects, getPublishedProjects } from "@/lib/projects";
import { ProjectIndex } from "@/components/work/ProjectIndex";
import { ProjectRow } from "./ProjectRow";

export function WorkSection() {
  const featured = getFeaturedProjects();
  const remaining = getPublishedProjects().filter(project => !featured.includes(project));
  const middle = Math.ceil(remaining.length / 2);
  return (
    <section
      className="page-shell work-section"
      id="work"
      aria-label="Portfolio projects"
    >
      <ProjectIndex projects={featured} featured />
      <div className="portfolio-rows">
        <ProjectRow projects={remaining.slice(0, middle)} direction="left" />
        <ProjectRow projects={remaining.slice(middle)} direction="right" />
      </div>
      <div className="archive-link">
        <Link className="quiet-action" href="/work">
          View project archive <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
