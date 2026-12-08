import { NavLink, Outlet } from 'react-router'
import profile from '../data/profile.json'

export default function Layout() {
  return (
    <div className="site">
      <header className="site-header">
        <NavLink to="/" className="brand" end>
          {profile.name}
        </NavLink>
        <nav aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>Built with Vite and React. Deployed with AWS Amplify.</p>
      </footer>
    </div>
  )
}
