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
      className="container case-study-navigation"
      aria-label="Previous and next case studies"
    >
      {previous && (
        <a
          className="case-study-navigation__link"
          href={previous.internalUrl}
          rel="prev"
          data-analytics-event="case_study_click"
          data-analytics-label={previous.name}
          data-analytics-location="case study navigation"
          data-analytics-client={previous.name}
          data-analytics-project-slug={previous.slug}
        >
          <FaArrowLeft aria-hidden="true" />

          <span>
            <small>Previous project</small>
            <strong>{previous.name}</strong>
          </span>
        </a>
      )}

      {next && (
        <a
          className="case-study-navigation__link case-study-navigation__link--next"
          href={next.internalUrl}
          rel="next"
          data-analytics-event="case_study_click"
          data-analytics-label={next.name}
          data-analytics-location="case study navigation"
          data-analytics-client={next.name}
          data-analytics-project-slug={next.slug}
        >
          <span>
            <small>Next project</small>
            <strong>{next.name}</strong>
          </span>

          <FaArrowRight aria-hidden="true" />
        </a>
      )}
    </nav>
  );
};

export default ProjectNavigation;
