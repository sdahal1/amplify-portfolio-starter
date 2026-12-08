import { Link } from 'react-router'

// The app's own "page not found" screen. React Router shows it for a
// path that matches no route. If you see a plain-text "Not Found" page
// instead, the request never reached the app: check spa_fallback in
// amplify.jsonc.
export default function NotFound() {
  return (
    <section className="detail">
      <h1>Page not found</h1>
      <p>There's nothing at this address.</p>
      <Link to="/" className="button">Go to the home page</Link>
    </section>
  )
}
