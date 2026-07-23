import { useState, useEffect } from 'react'
import { SentenceInput } from '../components/sentence/SentenceInput'
import { SentenceResult } from '../components/sentence/SentenceResult'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'
import { useDebounce } from '../hooks/useDebounce'
import { dictionaryService } from '../services/dictionaryService'
import { phraseService } from '../services/phraseService'
import { generateSentence } from '../utils/sentenceUtils'
import { FiRefreshCw } from 'react-icons/fi'

export function SentenceBuilder() {
  const [input, setInput] = useState('')
  const debouncedInput = useDebounce(input, 500)
  const [result, setResult] = useState([])
  const [loading, setLoading] = useState(true)
  
  // Local cache for DB
  const [wordsDb, setWordsDb] = useState([])
  const [phrasesDb, setPhrasesDb] = useState([])

  useEffect(() => {
    async function loadDb() {
      try {
        const [words, phrases] = await Promise.all([
          dictionaryService.getAllWords(),
          phraseService.getAllPhrases()
        ])
        setWordsDb(words || [])
        setPhrasesDb(phrases || [])
      } catch (error) {
        console.error("Failed to load dictionary into memory", error)
      } finally {
        setLoading(false)
      }
    }
    loadDb()
  }, [])

  useEffect(() => {
    if (!debouncedInput) {
      setResult([])
      return
    }

    const translatedArray = generateSentence(debouncedInput, wordsDb, phrasesDb)
    setResult(translatedArray)
  }, [debouncedInput, wordsDb, phrasesDb])

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 md:py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-text mb-3">Sentence Builder</h1>
        <p className="text-text-muted">
          Translate English sentences into Tangkhul using exact database matches.
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <LoadingSpinner size={40} />
          <p className="mt-4 text-text-muted animate-pulse">Loading dictionary into memory...</p>
        </div>
      ) : (
        <div className="space-y-8">
          <SentenceInput value={input} onChange={setInput} />
          
          <div className="relative">
            {input !== debouncedInput && (
              <div className="absolute top-2 right-2 flex items-center gap-2 text-xs font-semibold text-primary/70 uppercase">
                <FiRefreshCw className="w-4 h-4 animate-spin" /> Translating...
              </div>
            )}
            <SentenceResult results={result} />
          </div>
        </div>
      )}
    </div>
  )
}
