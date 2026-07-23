import { useFavorites } from '../hooks/useFavorites'
import { WordCard } from '../components/dictionary/WordCard'
import { PhraseCard } from '../components/dictionary/PhraseCard'
import { TbHeartOff } from 'react-icons/tb'

export function Favorites() {
  const { favorites } = useFavorites()

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-text mb-3">Your Favorites</h1>
        <p className="text-text-muted">
          Words and phrases you have saved for quick access. Stored locally on this device.
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-text-muted">
          <div className="bg-surface p-4 rounded-full mb-4 shadow-sm">
            <TbHeartOff className="w-10 h-10 opacity-50" />
          </div>
          <p className="text-xl font-medium">No favorites yet</p>
          <p className="mt-2 opacity-75">Click the heart icon on any word or phrase to save it here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {favorites.map((item) => (
            item.type === 'phrase' ? (
              <PhraseCard key={`fav-phrase-${item.id}`} phrase={item} />
            ) : (
              <WordCard key={`fav-word-${item.id}`} word={item} />
            )
          ))}
        </div>
      )}
    </div>
  )
}
