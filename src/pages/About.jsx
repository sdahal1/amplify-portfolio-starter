import profile from '../data/profile.json'

export default function About() {
  return (
    <section className="detail">
      <h1>About me</h1>
      {profile.about.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <h2>Skills</h2>
      <ul className="tags" aria-label="Skills">
        {profile.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <h2>Find me online</h2>
      <ul className="link-list">
        {profile.links.map((link) => (
          <li key={link.label}>
            <a href={link.url} target="_blank" rel="noreferrer">{link.label}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
