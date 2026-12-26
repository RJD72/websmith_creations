import { projects } from "./publishedProjects.js";

export { projects };
export { testimonials } from "./publishedProjects.js";

export const caseStudies = Object.fromEntries(
  projects.map((project) => [
    project.slug,
    {
      ...project,
      ...project.caseStudy,
    },
  ]),
);
