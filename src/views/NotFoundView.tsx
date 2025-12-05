import { Link } from 'react-router-dom'

/**
 * Catch-all for unknown routes.
 */
const NotFoundView = () => (
  <div className="space-y-4 text-center">
    <h1 className="font-display text-4xl text-brand">Looks like you took a wrong turn.</h1>
    <p className="text-brand-muted">The requested page does not exist.</p>
    <Link to="/" className="inline-flex rounded-full bg-brand px-5 py-3 text-white">
      Head home
    </Link>
  </div>
)

export default NotFoundView


