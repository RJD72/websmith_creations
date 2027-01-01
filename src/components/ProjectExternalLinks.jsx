import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const ProjectExternalLinks = ({
  project,
  className = "text-link",
  analyticsLocation = "project",
  liveLabel = "View live site",
}) => {
  const links = [
    {
      id: "live",
      url: project.links?.live?.url,
      label: liveLabel,
    },
    {
      id: "demo",
      url: project.links?.demo?.url,
      label: "View demonstration",
    },
  ];

  return (
    <>
      {links
        .filter((link) => link.url)
        .map((link) => (
          <a
            key={link.id}
            className={className}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-event="outbound_click"
            data-analytics-client={project.name}
            data-analytics-label={link.label}
            data-analytics-location={analyticsLocation}
            data-analytics-project-slug={project.slug}
            data-analytics-link-type={link.id}
          >
            {link.label}
            <FaArrowUpRightFromSquare aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
    </>
  );
};

export default ProjectExternalLinks;
