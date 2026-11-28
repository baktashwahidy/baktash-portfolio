import { getProjectBySlug as findProject, projects } from "@/data/projects";

export function getPublishedProjects() {
  return projects;
}
export function getFeaturedProjects() {
  return projects.filter(({ slug }) => slug === "phase-shift" || slug === "signal-radio");
}
export const getProjectBySlug = findProject;
export function getNextProject(slug: string) {
  return projects[
    (projects.findIndex((project) => project.slug === slug) + 1) %
      projects.length
  ];
}
