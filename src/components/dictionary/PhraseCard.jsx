import { FiHeart } from 'react-icons/fi'
import { useFavorites } from '../../hooks/useFavorites'
import clsx from 'clsx'

export function PhraseCard({ phrase }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites()
  const favorite = isFavorite(phrase.id)

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(phrase.id)
    } else {
      addFavorite({ ...phrase, type: 'phrase' })
    }
  }

  return (
    <div className="card group relative overflow-hidden bg-primary/5 border-primary/20">
      <div className="absolute top-0 left-0 w-1 h-full bg-primary/40 group-hover:bg-primary transition-colors" />
      <div className="flex justify-between items-start pl-2">
        <div className="space-y-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Tangkhul Phrase</span>
            <h3 className="text-xl font-bold text-text mt-1">{phrase.tangkhul}</h3>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-secondary">English Translation</span>
            <p className="text-md text-text-muted mt-1">{phrase.english}</p>
          </div>
        </div>
        
        <button 
          onClick={toggleFavorite}
          className="p-2 rounded-full hover:bg-surface transition-colors shrink-0"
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
