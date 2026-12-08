import projects from '../data/projects.json'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Projects() {
  return (
    <section>
      <h1>Projects</h1>
      <p className="lead">Things I've built while learning. Select one to read more.</p>
      <div className="grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  )
}
