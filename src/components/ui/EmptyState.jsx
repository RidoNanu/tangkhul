import { FiSearch } from 'react-icons/fi'

export function EmptyState({ message = "No results found" }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-text-muted">
      <div className="bg-surface p-4 rounded-full mb-4 shadow-sm">
        <FiSearch className="w-8 h-8 opacity-50" />
      </div>
      <p className="text-lg font-medium">{message}</p>
    </div>
  )
}
