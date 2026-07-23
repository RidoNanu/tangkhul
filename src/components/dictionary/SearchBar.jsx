import { FiSearch, FiX } from 'react-icons/fi'
import { useState } from 'react'

export function SearchBar({ onSearch, placeholder = "Search English or Tangkhul..." }) {
  const [query, setQuery] = useState('')

  const handleChange = (e) => {
    setQuery(e.target.value)
    onSearch(e.target.value)
  }

  const handleClear = () => {
    setQuery('')
    onSearch('')
  }

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <FiSearch className="h-5 w-5 text-text-muted" />
      </div>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        className="input-field pl-12 pr-12 shadow-sm text-lg"
        placeholder={placeholder}
      />
      {query && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-0 pr-4 flex items-center text-text-muted hover:text-text transition-colors"
          aria-label="Clear search"
        >
          <FiX className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}
