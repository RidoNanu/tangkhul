import { useState, useEffect } from 'react'

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const item = window.localStorage.getItem('tangkhul-favorites')
      return item ? JSON.parse(item) : []
    } catch (error) {
      console.warn('Error reading localStorage', error)
      return []
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('tangkhul-favorites', JSON.stringify(favorites))
    } catch (error) {
      console.warn('Error setting localStorage', error)
    }
  }, [favorites])

  const addFavorite = (word) => {
    setFavorites((prev) => {
      if (prev.find(f => f.id === word.id)) return prev
      return [...prev, word]
    })
  }

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter(f => f.id !== id))
  }

  const isFavorite = (id) => {
    return favorites.some(f => f.id === id)
  }

  return { favorites, addFavorite, removeFavorite, isFavorite }
}
