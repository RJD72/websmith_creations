// This function preforms two operations:
// 1. Filters out projects that are not published
// 2. Sorts the remaining projects in ascending order
export function getPublishedProjects(projects) {
  return projects
    .filter((project) => project.publicationStatus === "published")
    .sort((a, b) => a.order - b.order);
}

// Finds a specific published project using it's slug. Returns null if the project is not found or is not published.
export function getProjectBySlug(projects, slug) {
  return (
    getPublishedProjects(projects).find((project) => project.slug === slug) ??
    null
  );
}

// Returns all published projects except the current viewed project.
export function getRelatedProjects(projects, slug) {
  return getPublishedProjects(projects).filter(
    (project) => project.slug !== slug,
  );
}

// Determines which project comes imediately before and after the current project
export function getAdjacentProjects(projects, slug) {
  const publishedProjects = getPublishedProjects(projects);

  const currentIndex = publishedProjects.findIndex(
    (project) => project.slug === slug,
  );

  if (currentIndex === -1) {
    return {
      previous: null,
      next: null,
    };
  }

  return {
    previous: publishedProjects[currentIndex - 1] ?? null,
    next: publishedProjects[currentIndex + 1] ?? null,
  };
}

export function getCaseStudyPath(project) {
  return `/case-studies/${project.slug}/`;
}
