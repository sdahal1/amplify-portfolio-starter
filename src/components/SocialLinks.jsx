import { EnvelopeSimple, GithubLogo, LinkedinLogo, Globe } from '@phosphor-icons/react'

// Maps the "icon" value in profile.json to an icon. Unknown values get a globe.
const icons = {
  github: GithubLogo,
  linkedin: LinkedinLogo,
}

export default function SocialLinks({ links = [], email }) {
  if (links.length === 0 && !email) return null

  return (
    <ul className="social-links">
      {links.map((link) => {
        const Icon = icons[link.icon] ?? Globe
        return (
          <li key={link.url}>
            <a href={link.url} target="_blank" rel="noreferrer" aria-label={`${link.label} (opens in a new tab)`}>
              <Icon size={20} weight="regular" aria-hidden="true" />
            </a>
          </li>
        )
      })}
      {email && (
        <li>
          <a href={`mailto:${email}`} aria-label={`Email ${email}`}>
            <EnvelopeSimple size={20} weight="regular" aria-hidden="true" />
          </a>
        </li>
      )}
    </ul>
  )
}
