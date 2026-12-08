import profile from '../data/profile.json'
import SocialLinks from '../components/SocialLinks.jsx'

export default function About() {
  return (
    <section className="section page-top" aria-labelledby="about-heading">
      <div className="container about-grid">
        <div className="about-text">
          <h1 id="about-heading">About me</h1>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="about-paragraph">{paragraph}</p>
          ))}
          <SocialLinks links={profile.links} email={profile.email} />
        </div>

        <img
          className="about-portrait"
          src={profile.avatar}
          alt={`Portrait of ${profile.name}`}
          width="480"
          height="480"
        />
      </div>

      <div className="container about-details">
        <div>
          <h2>Skills</h2>
          <dl className="skills">
            {profile.skills.map((group) => (
              <div key={group.group}>
                <dt>{group.group}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>

        {profile.timeline?.length > 0 && (
          <div>
            <h2>Timeline</h2>
            <ol className="timeline">
              {profile.timeline.map((item) => (
                <li key={`${item.year}-${item.title}`}>
                  <span className="timeline-year">{item.year}</span>
                  <div>
                    <p className="timeline-title">{item.title}</p>
                    <p className="timeline-detail">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  )
}
