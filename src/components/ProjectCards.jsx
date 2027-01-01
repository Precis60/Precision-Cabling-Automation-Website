import { imageSrc } from "../images";

export default function ProjectCards({ projects, as = "h3" }) {
  const Heading = as;

  return (
    <div className="grid-3">
      {projects.map((project) => (
        <article className="study" key={project.slug}>
          {project.image && (
            <img
              className="study-image"
              src={imageSrc(project.image.file)}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              loading="lazy"
              decoding="async"
            />
          )}
          <div className="study-body">
            <Heading>{project.title}</Heading>
            <p><strong>The brief.</strong> {project.brief}</p>
            <p><strong>What we did.</strong> {project.solution}</p>
            <p><strong>The result.</strong> {project.result}</p>
            <span className="tag">{project.systems.join(" · ")}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
