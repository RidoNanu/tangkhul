import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { phraseService } from '../services/phraseService'
import { FiSave } from 'react-icons/fi'

export function AddPhrase() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    english: '',
    tangkhul: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.english.trim() || !formData.tangkhul.trim()) {
      setError('Both fields are required.')
      return
    }

    setLoading(true)
    setError(null)
    
    try {
      const englishClean = formData.english.trim().toLowerCase()
      const tangkhulClean = formData.tangkhul.trim()
      
      const exists = await phraseService.checkPhraseExists(englishClean, tangkhulClean)
      if (exists) {
        setError('This phrase or translation already exists in the dictionary.')
        setLoading(false)
        return
      }

      await phraseService.addPhrase({
        english: englishClean,
        tangkhul: tangkhulClean
      })
      navigate('/sentence')
    } catch (err) {
      setError('Failed to add phrase. Make sure Supabase is configured correctly.')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 md:py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-text mb-2">Add New Phrase</h1>
        <p className="text-text-muted">Phrases are prioritized during sentence translation.</p>
      </div>

      <div className="card">
        {error && (
          <div className="mb-6 p-4 bg-secondary/10 text-secondary rounded-lg border border-secondary/20">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="english" className="block text-sm font-semibold text-text-muted mb-2 uppercase tracking-wider">
              English Phrase *
            </label>
            <textarea
              id="english"
              name="english"
              value={formData.english}
              onChange={handleChange}
              className="input-field min-h-[100px]"
              placeholder="e.g. how are you"
              required
            />
          </div>

          <div>
            <label htmlFor="tangkhul" className="block text-sm font-semibold text-text-muted mb-2 uppercase tracking-wider">
              Tangkhul Translation *
            </label>
            <textarea
              id="tangkhul"
              name="tangkhul"
              value={formData.tangkhul}
              onChange={handleChange}
              className="input-field min-h-[100px]"
              placeholder="Tangkhul translation here..."
              required
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-4 border-t border-border mt-8">
            <button
              type="button"
              onClick={() => navigate('/sentence')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary flex items-center gap-2"
            >
              {loading ? (
                <span>Saving...</span>
              ) : (
                <>
                  <FiSave className="w-5 h-5" /> <span>Save Phrase</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
