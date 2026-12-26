import { writeFile } from "node:fs/promises";

import { projects, testimonials } from "./projectRecords.js";

const publishedProjectsIds = new Set(projects.map((project) => project.id));

const publishedTestimaonials = testimonials.filter((testimonial) =>
  publishedProjectsIds.has(testimonial.projectId),
);

const outputPath = new URL(
  "../../src/data/portfolio/publishedProjects.js",
  import.meta.url,
);

const content = `// Automatically generated. Do not edit manually.

export const projects = ${JSON.stringify(projects, null, 2)}

export const testimonials = ${JSON.stringify(publishedTestimaonials, null, 2)}
`;

await writeFile(outputPath, content, "utf8");

console.log(
  `Generated public data for ${projects.length} projects and ${publishedTestimaonials.length} testimonials`,
);
