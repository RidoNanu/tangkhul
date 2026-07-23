import { useState, useEffect } from 'react'
import { SearchBar } from '../components/dictionary/SearchBar'
import { WordCard } from '../components/dictionary/WordCard'
import { PhraseCard } from '../components/dictionary/PhraseCard'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'
import { EmptyState } from '../components/ui/EmptyState'
import { useDebounce } from '../hooks/useDebounce'
import { dictionaryService } from '../services/dictionaryService'

export function Home() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 300)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function search() {
      if (!debouncedQuery.trim()) {
        setResults([])
        return
      }

      setLoading(true)
      setError(null)
      try {
        const data = await dictionaryService.searchDictionary(debouncedQuery)
        setResults(data)
      } catch (err) {
        setError('Failed to search dictionary. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    search()
  }, [debouncedQuery])

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-4">
          Tangkhul Dictionary
        </h1>
        <p className="text-lg text-text-muted max-w-xl mx-auto">
          Search for words in English or Tangkhul. Start typing below to find translations.
        </p>
      </div>

      <div className="mb-8">
        <SearchBar onSearch={setQuery} placeholder="e.g. friend, kashi..." />
      </div>

      <div className="min-h-[300px]">
        {loading && <LoadingSpinner size={32} />}
        
        {error && (
          <div className="p-4 bg-secondary/10 text-secondary rounded-lg border border-secondary/20 text-center">
            {error}
          </div>
        )}

        {!loading && !error && debouncedQuery && results.length === 0 && (
          <EmptyState message={`No results found for "${debouncedQuery}"`} />
        )}

        {!loading && !error && results.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map((item) => (
              item.type === 'phrase' ? (
                <PhraseCard key={`phrase-${item.id}`} phrase={item} />
              ) : (
                <WordCard key={`word-${item.id}`} word={item} />
              )
            ))}
          </div>
        )}

        {!debouncedQuery && results.length === 0 && (
          <div className="text-center py-16 text-text-muted opacity-50">
            <BookIcon className="w-16 h-16 mx-auto mb-4" />
            <p className="text-lg">Your dictionary is ready.</p>
          </div>
        )}
      </div>
    </div>
  )
}

function BookIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  )
}
