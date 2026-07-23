import { FiAlertCircle } from 'react-icons/fi'

export function SentenceResult({ results }) {
  if (!results || results.length === 0) return null

  const hasUnknown = results.some(r => !r.isFound)

  return (
    <div className="w-full mt-6 space-y-4">
      <label className="block text-sm font-semibold text-text-muted uppercase tracking-wider">
        Tangkhul Translation
      </label>
      <div className="card bg-primary/5 border-primary/20 min-h-[120px]">
        <div className="flex flex-wrap gap-2 text-xl font-medium leading-relaxed">
          {results.map((token, index) => {
            if (token.isFound) {
              return (
                <span key={index} className="text-primary font-bold">
                  {token.translated}
                </span>
              )
            }
            return (
              <span key={index} className="text-secondary inline-flex items-center gap-1 border-b-2 border-secondary/30 pb-0.5" title="Word not in dictionary">
                ...[{token.original}]
              </span>
            )
          })}
        </div>
      </div>
      
      {hasUnknown && (
        <div className="flex items-start gap-2 text-sm text-secondary bg-secondary/10 p-3 rounded-lg border border-secondary/20">
          <FiAlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p>
            Some words were not found in the dictionary and are marked in red. You can add them in the <strong>Add Word</strong> section.
          </p>
        </div>
      )}
    </div>
  )
}
