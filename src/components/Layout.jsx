import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import profile from '../data/profile.json'
import SocialLinks from './SocialLinks.jsx'

// React Router changes pages without a full reload, so the browser keeps
// the old scroll position. Scroll to the top when the path changes.
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function Layout() {
  return (
    <div className="site">
      <ScrollToTop />
      <a href="#main" className="skip-link">Skip to content</a>

      <header className="site-header">
        <div className="container header-inner">
          <NavLink to="/" className="brand" end>
            {profile.name}
          </NavLink>
          <nav aria-label="Main">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
        </div>
      </header>

      <main id="main" className="site-main" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Vite and React, hosted on{' '}
            <span translate="no">AWS Amplify</span>.
          </p>
          <SocialLinks links={profile.links} email={profile.email} />
        </div>
      </footer>
    </div>
  )
}
