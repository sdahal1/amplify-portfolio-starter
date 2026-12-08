import { Link } from 'react-router'
import { ArrowRight, MapPin } from '@phosphor-icons/react'
import profile from '../data/profile.json'
import projects from '../data/projects.json'
import ProjectRow from '../components/ProjectRow.jsx'
import SocialLinks from '../components/SocialLinks.jsx'

export default function Home() {
  const featured = projects.filter((project) => project.featured)

  return (
    <>
      <section className="hero" aria-labelledby="hero-name">
        <div className="container hero-inner">
          <div className="hero-text">
            {profile.status && (
              <p className="status">
                <span className="status-dot" aria-hidden="true" />
                {profile.status}
              </p>
            )}
            <h1 id="hero-name" className="hero-name">{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-headline">{profile.headline}</p>
            <div className="hero-actions">
              <Link to="/projects" className="button">
                See My Projects
                <ArrowRight size={18} weight="bold" aria-hidden="true" />
              </Link>
              <a href={`mailto:${profile.email}`} className="button button-quiet">
                Email Me
              </a>
            </div>
          </div>

          <figure className="hero-portrait">
            <img
              src={profile.avatar}
              alt={`Portrait of ${profile.name}`}
              width="480"
              height="480"
              fetchPriority="high"
            />
            <figcaption>
              <MapPin size={16} weight="fill" aria-hidden="true" />
              {profile.location}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-head">
            <h2 id="featured-heading">Selected work</h2>
            <Link to="/projects" className="text-link">
              All projects
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </Link>
          </div>
          {featured.length > 0 ? (
            <div className="project-list">
              {featured.map((project) => (
                <ProjectRow key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <p className="empty">
              Set <code>"featured": true</code> on a project in <code>src/data/projects.json</code> to show it here.
            </p>
          )}
        </div>
      </section>

      <section className="section section-contact" aria-labelledby="contact-heading">
        <div className="container contact-inner">
          <h2 id="contact-heading">Want to work together?</h2>
          <p>I'm looking for a summer internship where I can ship real features for real users.</p>
          <a href={`mailto:${profile.email}`} className="contact-email">{profile.email}</a>
          <SocialLinks links={profile.links} />
        </div>
      </section>
    </>
  )
}
