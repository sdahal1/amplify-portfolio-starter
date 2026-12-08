import projects from '../data/projects.json'
import ProjectRow from '../components/ProjectRow.jsx'

export default function Projects() {
  return (
    <section className="section page-top" aria-labelledby="projects-heading">
      <div className="container">
        <header className="page-header">
          <h1 id="projects-heading">Projects</h1>
          <p className="lead">
            Things I've built while learning. Each one started as a problem I had myself.
          </p>
        </header>
        {projects.length > 0 ? (
          <div className="project-list">
            {projects.map((project) => (
              <ProjectRow key={project.slug} project={project} headingLevel="h2" />
            ))}
          </div>
        ) : (
          <p className="empty">
            Add a project to <code>src/data/projects.json</code> and deploy again to see it here.
          </p>
        )}
      </div>
    </section>
  )
}
