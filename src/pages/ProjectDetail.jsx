import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowUpRight, CheckCircle, GithubLogo } from '@phosphor-icons/react'
import projects from '../data/projects.json'
import TechList from '../components/TechList.jsx'
import NotFound from './NotFound.jsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((item) => item.slug === slug)
  const project = projects[index]

  if (!project) {
    return <NotFound />
  }

  const next = projects[(index + 1) % projects.length]

  return (
    <article className="section page-top" aria-labelledby="project-heading">
      <div className="container">
        <Link to="/projects" className="back-link">
          <ArrowLeft size={18} weight="bold" aria-hidden="true" />
          All projects
        </Link>

        <header className="detail-header">
          <h1 id="project-heading">{project.title}</h1>
          <p className="lead">{project.summary}</p>
        </header>

        <figure className="detail-media">
          <img src={project.image} alt={project.imageAlt} width="1200" height="800" fetchPriority="high" />
        </figure>

        <div className="detail-grid">
          <div className="detail-story">
            {project.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {project.highlights?.length > 0 && (
              <>
                <h2>What I built</h2>
                <ul className="highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle size={22} weight="fill" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="detail-facts" aria-label="Project details">
            <dl>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd><TechList items={project.tech} /></dd>
              </div>
            </dl>
            {(project.liveUrl || project.sourceUrl) && (
              <div className="detail-actions">
                {project.liveUrl && (
                  <a href={project.liveUrl} className="button" target="_blank" rel="noreferrer">
                    Open Live Site
                    <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                  </a>
                )}
                {project.sourceUrl && (
                  <a href={project.sourceUrl} className="button button-quiet" target="_blank" rel="noreferrer">
                    <GithubLogo size={18} weight="bold" aria-hidden="true" />
                    View Source
                  </a>
                )}
              </div>
            )}
          </aside>
        </div>

        {next && next.slug !== project.slug && (
          <nav className="next-project" aria-label="Next project">
            <span>Next project</span>
            <Link to={`/projects/${next.slug}`}>
              {next.title}
              <ArrowUpRight size={28} weight="bold" aria-hidden="true" />
            </Link>
          </nav>
        )}
      </div>
    </article>
  )
}
