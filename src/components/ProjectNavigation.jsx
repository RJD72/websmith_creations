import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

import { projects } from "../data/portfolio/projects";
import { getAdjacentProjects } from "../data/portfolio/projectSelectors";

const ProjectNavigation = ({ currentSlug }) => {
  const { previous, next } = getAdjacentProjects(projects, currentSlug);

  if (!previous && !next) {
    return null;
  }
  return (
    <nav
      className="container flex flex-wrap items-center gap-4 py-8"
      aria-label="Previous and next case studies"
    >
      {previous && (
        <a
          className="button button--secondary"
          href={previous.internalUrl}
          rel="prev"
          data-analytics-event="case_study_click"
          data-analytics-label={previous.name}
          data-analytics-location="cse study navigation"
        >
          <FaArrowLeft aria-hidden="true" />
          Previous: {previous.name}
        </a>
      )}

      {next && (
        <a
          className="button button--secondary ml-auto"
          href={next.internalUrl}
          rel="next"
          data-analytics-event="case_study_click"
          data-analytics-label={next.name}
          data-analytics-location="case study navigation"
        >
          Next: {next.name}
          <FaArrowRight aria-hidden="true" />
        </a>
      )}
    </nav>
  );
};

export default ProjectNavigation;
