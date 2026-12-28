const ProjectVisual = ({
  project,
  mediaType = "card",
  loading = "lazy",
  className = "",
}) => {
  const image = project.media?.[mediaType];

  if (!image?.src) {
    return null;
  }

  const isMobile = mediaType === "mobile";

  const frameClasses = [
    "browser-frame",
    isMobile && "browser-frame--mobile",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const previewUrl = project.links?.live?.url ?? project.links?.demo?.url;

  const displayUrl = previewUrl
    ? previewUrl.replace(/^https?:\/\/(www\.)?/, "")
    : project.name;

  return (
    <div className={frameClasses}>
      {!isMobile && (
        <div className="browser-frame__bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <div>{displayUrl}</div>
        </div>
      )}

      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={loading}
      />
    </div>
  );
};

export default ProjectVisual;
