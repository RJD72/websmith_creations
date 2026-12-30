const ProjectVisual = ({
  project,
  mediaType = "card",
  loading = "lazy",
  sizes = "100vw",
  fetchPriority,
  className = "",
}) => {
  const image = project.media?.[mediaType];

  if (!image?.src) {
    return null;
  }

  const isMobile = mediaType === "mobile";

  const srcSet = image.variants?.length
    ? [
        ...image.variants,
        {
          src: image.src,
          width: image.width,
        },
      ]
        .map((variant) => `${variant.src} ${variant.width}w`)
        .join(", ")
    : undefined;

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
        sizes={srcSet ? sizes : undefined}
        srcSet={srcSet}
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={loading}
        decoding={loading === "lazy" ? "async" : undefined}
        fetchPriority={fetchPriority}
      />
    </div>
  );
};

export default ProjectVisual;
