import { Link } from 'react-router'
import { ArrowUpRight } from '@phosphor-icons/react'
import TechList from './TechList.jsx'

// One project as a wide image-and-text row. The whole image and the title
// link to the project page. The image loads lazily because rows sit below
// the hero.
export default function ProjectRow({ project, headingLevel = 'h3' }) {
  const Heading = headingLevel
  const href = `/projects/${project.slug}`

  return (
    <article className="project-row">
      <Link to={href} className="project-media" tabIndex={-1} aria-hidden="true">
        <img
          src={project.image}
          alt=""
          width="1200"
          height="800"
          loading="lazy"
          decoding="async"
        />
      </Link>
      <div className="project-body">
        <p className="project-meta">
          {project.year}, {project.role}
        </p>
        <Heading className="project-title">
          <Link to={href}>{project.title}</Link>
        </Heading>
        <p className="project-summary">{project.summary}</p>
        <TechList items={project.tech} />
        <Link to={href} className="text-link">
          Read about {project.title}
          <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
