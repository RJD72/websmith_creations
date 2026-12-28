import ProjectVisual from "./ProjectVisual";

const ProjectShowcase = ({ project }) => {
  const primaryMediaType = project.media?.desktop?.src
    ? "desktop"
    : project.media?.card?.src
      ? "card"
      : null;

  const hasMobile = Boolean(project.media?.mobile?.src);

  if (!primaryMediaType && !hasMobile) {
    return null;
  }

  const showcaseClassName =
    primaryMediaType && hasMobile
      ? "case-study-showcase case-study-showcase--paired"
      : "case-study-showcase";

  return (
    <div className="container case-study-visual">
      <div className={showcaseClassName}>
        {primaryMediaType && (
          <ProjectVisual
            project={project}
            mediaType={primaryMediaType}
            loading="eager"
            className="browser-frame--large"
          />
        )}

        {hasMobile && <ProjectVisual project={project} mediaType="mobile" />}
      </div>
    </div>
  );
};

export default ProjectShowcase;
