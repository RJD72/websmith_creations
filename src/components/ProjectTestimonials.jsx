const ProjectTestimonials = ({ project }) => {
  const testimonials = project.testimonials ?? [];

  if (!testimonials.length) {
    return null;
  }
  return (
    <section
      className="section case-study-testimonial"
      aria-labelledby="client-feedback-title"
    >
      <div className="container">
        <h2 id="client-feedback-title">Client feedback</h2>
        <div className="case-study-testimonials__grid">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="testimonial-card testimonial-card--featured"
            >
              <blockquote>
                <p>{testimonial.quote}</p>
              </blockquote>

              <figcaption>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectTestimonials;
