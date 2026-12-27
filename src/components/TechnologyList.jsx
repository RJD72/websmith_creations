const TechnologyList = ({ project, className = "tag-list" }) => {
  if (!project.technologies?.length) {
    return null;
  }

  return (
    <div className={className} aria-label={`${project.name} technologies`}>
      {project.technologies.map((technology) => (
        <span key={technology}>{technology}</span>
      ))}
    </div>
  );
};

export default TechnologyList;
