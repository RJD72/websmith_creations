import { FaArrowRight } from "react-icons/fa6";
import ProjectExternalLinks from "./ProjectExternalLinks";
import TechnologyList from "./TechnologyList";

import ProjectVisual from "./ProjectVisual";

const ProjectCard = ({ project, analyticsLocation = "project card" }) => (
  <article className="project-card">
    <ProjectVisual project={project} />

    <div className="project-card__content">
      <p className="project-card__type">{project.type}</p>

      <h3>{project.name}</h3>

      <p>{project.description}</p>

      <ul className="feature-list">
        {project.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <TechnologyList project={project} />

      <div className="project-card__actions">
        <a
          className="button button--primary"
          href={project.internalUrl}
          data-analytics-event="case_study_click"
          data-analytics-label={project.name}
          data-analytics-location={analyticsLocation}
          data-analytics-client={project.name}
          data-analytics-project-slug={project.slug}
        >
          Read case study
          <FaArrowRight aria-hidden="true" />
        </a>

        <ProjectExternalLinks
          project={project}
          analyticsLocation={analyticsLocation}
        />
      </div>
    </div>
  </article>
);

export default ProjectCard;
