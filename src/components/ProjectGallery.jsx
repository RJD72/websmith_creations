const ProjectGallery = ({ project }) => {
  const images = project.media?.gallery?.filter((image) => image?.src) ?? [];

  if (!images.length) {
    return null;
  }

  return (
    <section
      className="section case-study-gallery"
      aria-labelledby="project-gallery-title"
    >
      <div className="container">
        <h2 id="project-gallery-title">A closer look</h2>

        <div className="case-study-gallery__grid">
          {images.map((image) => {
            const preview = image.thumbnail?.src ? image.thumbnail : image;

            return (
              <figure key={image.src} className="case-study-gallery__item">
                <a href={image.src} target="_blank" rel="noopener noreferrer">
                  <img
                    src={preview.src}
                    alt={image.alt}
                    width={preview.width}
                    height={preview.height}
                    loading="lazy"
                    decoding="async"
                  />

                  <span className="sr-only">
                    {" "}
                    (opens full-size image in a new tab)
                  </span>
                </a>

                {image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;
