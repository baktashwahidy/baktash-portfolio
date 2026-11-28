import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { LoopingRow } from "./LoopingRow";

export function ProjectRow({ projects, direction }: { projects: Project[]; direction: "left" | "right" }) {
  if (!projects.length) return null;
  return (
    <LoopingRow direction={direction}>
      {projects.map(project => (
        <li key={project.slug}>
          <Link href={"/work/" + project.slug} aria-label={project.title + ", " + project.category} prefetch={false} draggable={false}>
            <span className="row-thumbnail">
              <Image src={project.coverImage.src} alt="" fill sizes="(max-width: 746px) 238px, (max-width: 1235px) 31.9vw, 394px" draggable={false} />
            </span>
            <span>{project.title}</span>
          </Link>
        </li>
      ))}
    </LoopingRow>
  );
}
