import RelatedCaseStudies from "./RelatedCaseStudies";
import SiteLayout from "./SiteLayout";
import ProjectExternalLinks from "./ProjectExternalLinks";
import TechnologyList from "./TechnologyList";
import ProjectNavigation from "./ProjectNavigation";
import ProjectShowcase from "./ProjectShowcase";
import ProjectGallery from "./ProjectGallery";
import ProjectTestimonials from "./ProjectTestimonials";

const CaseStudyPage = ({ caseStudy }) => (
  <SiteLayout>
    <article className="subpage" id="top">
      <header className="subpage-hero case-study-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumbs">
            <ol>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/#work">Case Studies</a>
              </li>
              <li aria-current="page">{caseStudy.name}</li>
            </ol>
          </nav>

          <p className="eyebrow">{caseStudy.type}</p>

          <h1>{caseStudy.name}</h1>

          <p className="subpage-hero__lead">{caseStudy.headline}</p>

          <div className="case-study-hero__actions">
            <a
              href="/#contact"
              className="button button--primary"
              data-analytics-event="cta_click"
              data-analytics-label="Discuss your project"
              data-analytics-location="case study hero"
              data-analytics-client={caseStudy.name}
              data-analytics-project-slug={caseStudy.slug}
            >
              Discuss your project
            </a>

            <ProjectExternalLinks
              project={caseStudy}
              className="button button--secondary"
              analyticsLocation="case study hero"
              liveLabel="View live website"
            />
          </div>
        </div>
      </header>

      <ProjectShowcase project={caseStudy} />

      <section
        className="section case-study-overview"
        aria-labelledby="project-overview-title"
      >
        <div className="container case-study-overview__grid">
          <div>
            <h2 id="project-overview-title">Project overview</h2>
          </div>

          <div>
            <p className="case-study-lead">{caseStudy.overview}</p>
          </div>
        </div>
      </section>

      <div className="section section--tinted case-study-story">
        <div className="container case-study-story__grid">
          <section
            className="case-study-story__panel"
            aria-labelledby="project-needs-title"
          >
            <h2 id="project-needs-title">The challenge</h2>

            <p>{caseStudy.needsIntro}</p>

            <ul className="case-study-checklist">
              {caseStudy.needs.map((need) => (
                <li key={need}>{need}</li>
              ))}
            </ul>
          </section>

          <section
            className="case-study-story__panel"
            aria-labelledby="project-approach-title"
          >
            <h2 id="project-approach-title">The solution</h2>

            {caseStudy.approach.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        </div>
      </div>

      <section
        className="section section--ink"
        aria-labelledby="project-features-title"
      >
        <div className="container case-study-deliverables">
          <h2 id="project-features-title">What the solution delivers</h2>

          {caseStudy.result && (
            <p className="case-study-deliverables__summary">
              {caseStudy.result}
            </p>
          )}

          <div className="case-study-deliverables__grid">
            {caseStudy.features?.length > 0 && (
              <div>
                <h3>Key features</h3>

                <ul className="case-study-deliverables__list">
                  {caseStudy.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            {caseStudy.benefits?.length > 0 && (
              <div>
                <h3>Business benefits</h3>

                <ul className="case-study-deliverables__list">
                  {caseStudy.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {caseStudy.technologies?.length > 0 && (
            <div className="case-study-deliverables__technologies">
              <h3>Technologies used</h3>

              <TechnologyList
                project={caseStudy}
                className="tag-list tag-list--dark"
              />
            </div>
          )}
        </div>
      </section>

      <ProjectGallery project={caseStudy} />

      <ProjectTestimonials project={caseStudy} />

      <section
        className="section case-study-cta"
        aria-labelledby="case-cta-title"
      >
        <div className="container case-study-cta__inner">
          <h2 id="case-cta-title">
            {caseStudy.ctaHeadline ??
              "Let's build a solution for your business."}
          </h2>

          <a
            className="button button--primary"
            href="/#contact"
            data-analytics-event="cta_click"
            data-analytics-label="Discuss your project"
            data-analytics-location="case study closing CTA"
            data-analytics-client={caseStudy.name}
            data-analytics-project-slug={caseStudy.slug}
          >
            Discuss your project
          </a>
        </div>
      </section>

      <ProjectNavigation currentSlug={caseStudy.slug} />

      <RelatedCaseStudies currentSlug={caseStudy.slug} />
    </article>
  </SiteLayout>
);

export default CaseStudyPage;
