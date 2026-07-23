import { Link } from 'react-router-dom'
import { FiHome } from 'react-icons/fi'

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 animate-in fade-in zoom-in duration-500">
      <h1 className="text-9xl font-extrabold text-primary/20 mb-4">404</h1>
      <h2 className="text-3xl font-bold text-text mb-2">Page Not Found</h2>
      <p className="text-text-muted text-center max-w-md mb-8">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary flex items-center gap-2">
        <FiHome className="w-5 h-5" /> Return to Home
      </Link>
    </div>
  )
}
