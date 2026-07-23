import { FiArrowRight } from 'react-icons/fi'

export function SentenceInput({ value, onChange }) {
  return (
    <div className="w-full">
      <label htmlFor="sentence-input" className="block text-sm font-semibold text-text-muted mb-2 uppercase tracking-wider">
        English Sentence
      </label>
      <div className="relative">
        <textarea
          id="sentence-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="input-field min-h-[120px] resize-y text-lg"
          placeholder="Type an English sentence to translate..."
        />
        <div className="absolute bottom-4 right-4 text-primary opacity-50">
          <FiArrowRight className="w-6 h-6" />
        </div>
      </div>
    </div>
  )
}
