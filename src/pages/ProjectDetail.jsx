import { Link, useParams } from 'react-router'
import projects from '../data/projects.json'
import NotFound from './NotFound.jsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return <NotFound />
  }

  return (
    <article className="detail">
      <Link to="/projects" className="back-link">← All projects</Link>
      <h1>{project.title}</h1>
      <p className="lead">{project.summary}</p>
      <p>{project.description}</p>
      <h2>Built with</h2>
      <ul className="tags" aria-label="Technologies">
        {project.tech.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  )
}
