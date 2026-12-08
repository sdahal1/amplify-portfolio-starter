import { Link } from 'react-router'

export default function ProjectCard({ project }) {
  return (
    <article className="card">
      <h3>
        <Link to={`/projects/${project.slug}`}>{project.title}</Link>
      </h3>
      <p>{project.summary}</p>
      <ul className="tags" aria-label="Technologies">
        {project.tech.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  )
}
