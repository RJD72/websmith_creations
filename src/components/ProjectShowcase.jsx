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

  const primaryImageSizes = hasMobile
    ? "(max-width: 700px) 100vw, (max-width: 1360px) calc(100vw - 280px), 1080px"
    : "(max-width: 1080px) 100vw, 1080px";

  return (
    <div className="container case-study-visual">
      <div className={showcaseClassName}>
        {primaryMediaType && (
          <ProjectVisual
            project={project}
            mediaType={primaryMediaType}
            loading="eager"
            sizes={primaryImageSizes}
            fetchPriority="high"
            className="browser-frame--large"
          />
        )}

        {hasMobile && <ProjectVisual project={project} mediaType="mobile" />}
      </div>
    </div>
  );
};

export default ProjectShowcase;
