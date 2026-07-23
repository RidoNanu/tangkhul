import { FiHeart } from 'react-icons/fi'
import { useFavorites } from '../../hooks/useFavorites'
import clsx from 'clsx'

export function WordCard({ word }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites()
  const favorite = isFavorite(word.id)

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(word.id)
    } else {
      addFavorite(word)
    }
  }

  return (
    <div className="card group relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
      <div className="flex justify-between items-start pl-2">
        <div className="space-y-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Tangkhul</span>
            <h3 className="text-2xl font-bold text-text mt-1">{word.tangkhul}</h3>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-secondary">English</span>
            <p className="text-lg text-text-muted mt-1">{word.english}</p>
          </div>
          {word.notes && (
            <div className="pt-2 mt-2 border-t border-border">
              <p className="text-sm text-text-muted/80 italic">{word.notes}</p>
            </div>
          )}
        </div>
        <button 
          onClick={toggleFavorite}
          className="p-2 rounded-full hover:bg-surface transition-colors"
          aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
        >
          <FiHeart 
            className={clsx(
              "w-6 h-6 transition-all",
              favorite ? "text-secondary" : "text-text-muted hover:text-secondary"
            )} 
            fill={favorite ? "currentColor" : "none"}
          />
        </button>
      </div>
    </div>
  )
}
