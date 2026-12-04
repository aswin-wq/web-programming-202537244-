function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <h2>{project.title}</h2>
      <p>{project.description}</p>

      <ul className="tech-list" aria-label="Technology stack">
        {project.tech.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>

      <div className="project-links">
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={project.demo} target="_blank" rel="noopener noreferrer">
          Demo
        </a>
      </div>
    </article>
  );
}

export default ProjectCard;
