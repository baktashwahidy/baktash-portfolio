import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { MotionPreview } from "./MotionPreview";

export function ProjectIndex({ projects, featured = false }: { projects: Project[]; featured?: boolean }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-item" key={project.slug}>
          <div className="project-visual">
            <Link
              href={"/work/" + project.slug}
              aria-label={"View " + project.title + ", " + project.category}
            >
              <Image
                src={project.coverImage.src}
                alt={project.coverImage.alt}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1400px) 45vw, 602px"
              />
            </Link>
            {project.video && (
              <MotionPreview
                src={featured ? project.video.loopPreview ?? project.video.preview : project.video.preview}
                title={project.title}
                autoPlayInView={featured}
              />
            )}
          </div>
          <Link href={"/work/" + project.slug} className="project-caption">
            <div>
              <h2>{project.title}</h2>
              <p>
                {project.video
                  ? "Concept film · " + project.details.scope
                  : project.details.scope}
              </p>
            </div>
            <ArrowUpRight size={21} aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  );
}
