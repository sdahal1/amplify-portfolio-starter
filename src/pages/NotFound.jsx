import { Link } from 'react-router'
import { ArrowLeft } from '@phosphor-icons/react'

// The app's own "page not found" screen. React Router shows it for a
// path that matches no route. If you see a plain-text "Not Found" page
// instead, the request never reached the app: check spa_fallback in
// amplify.jsonc.
export default function NotFound() {
  return (
    <section className="section page-top not-found" aria-labelledby="not-found-heading">
      <div className="container">
        <p className="not-found-code" aria-hidden="true">404</p>
        <h1 id="not-found-heading">This page doesn't exist</h1>
        <p className="lead">Check the address, or go back to the home page.</p>
        <Link to="/" className="button">
          <ArrowLeft size={18} weight="bold" aria-hidden="true" />
          Go to Home Page
        </Link>
      </div>
    </section>
  )
}
