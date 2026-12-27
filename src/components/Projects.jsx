import { projects } from "../data/siteContent";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

const Projects = () => (
  <section className="section" id="work">
    <div className="container">
      <SectionHeading
        eyebrow="Selected client work"
        title="Real websites for real Ontario businesses."
        description="Each project starts with the same question: what does a potential customer need to see, understand or do next?"
      />

      <div className="projects-list">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            analyticsLocation="homepage project card"
          />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
