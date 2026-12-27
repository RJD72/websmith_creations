import { projects, testimonials } from "./publishedProjects.js";

export { projects, testimonials };

export const caseStudies = Object.fromEntries(
  projects.map((project) => [
    project.slug,
    {
      ...project,
      ...project.caseStudy,
      testimonials: testimonials.filter(
        (testimonial) => testimonial.projectId === project.id,
      ),
    },
  ]),
);
