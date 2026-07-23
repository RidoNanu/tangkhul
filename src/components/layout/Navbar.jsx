import { Link } from 'react-router-dom'
import { FiBook, FiMoon, FiSun, FiHeart, FiPlusCircle } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'

export function Navbar() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <nav className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors">
          <FiBook className="w-6 h-6" />
          <span className="font-bold text-xl tracking-tight hidden sm:block">Tangkhul Dict</span>
        </Link>
        
        <div className="flex items-center gap-1 sm:gap-4">
          <Link to="/sentence" className="text-sm font-medium hover:text-primary transition-colors px-2 py-1">
            Sentence
          </Link>
          <Link to="/add-word" className="text-sm font-medium hover:text-primary transition-colors px-2 py-1 flex items-center gap-1">
            <FiPlusCircle className="w-4 h-4" /> <span className="hidden sm:inline">Add</span>
          </Link>
          <Link to="/favorites" className="p-2 text-text-muted hover:text-secondary transition-colors rounded-full hover:bg-border/50">
            <FiHeart className="w-5 h-5" />
          </Link>
          <button 
            onClick={toggleTheme}
            className="p-2 text-text-muted hover:text-primary transition-colors rounded-full hover:bg-border/50"
            aria-label="Toggle Theme"
          >
            {isDark ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </nav>
  )
}
