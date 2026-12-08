import { Link } from 'react-router'
import profile from '../data/profile.json'
import projects from '../data/projects.json'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Home() {
  const featured = projects.filter((project) => project.featured)

  return (
    <>
      <section className="hero">
        <p className="eyebrow">{profile.role}</p>
        <h1>Hi, I'm {profile.name}.</h1>
        <p className="lead">{profile.tagline}</p>
        <div className="actions">
          <Link to="/projects" className="button">See my projects</Link>
          <Link to="/about" className="button button-secondary">About me</Link>
        </div>
      </section>

      <section>
        <h2>Featured projects</h2>
        <div className="grid">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </>
  )
}
