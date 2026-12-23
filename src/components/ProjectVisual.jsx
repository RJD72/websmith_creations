const ProjectVisual = ({ project, loading = "lazy", className = "" }) => {
  const previewUrl = project.links?.live?.url ?? project.links?.demo?.url;

  const displayUrl = previewUrl
    ? previewUrl.replace(/^https?:\/\/(www\.)?/, "")
    : project.name;

  return (
    <div className={`browser-frame ${className}`.trim()}>
      <div className="browser-frame__bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <div>{displayUrl}</div>
      </div>

      <img
        src={project.image}
        alt={project.imageAlt}
        width={project.imageWidth}
        height={project.imageHeight}
        loading={loading}
      />
    </div>
  );
};

export default ProjectVisual;
