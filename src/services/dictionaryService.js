import { supabase } from '../lib/supabaseClient'

export const dictionaryService = {
  /**
   * Search for words in both english and tangkhul columns
   */
  async searchDictionary(query) {
    if (!query) return []
    
    const wordsPromise = supabase
      .from('words')
      .select('*')
      .or(`english.ilike.%${query}%,tangkhul.ilike.%${query}%`)
      .order('english', { ascending: true })
      .limit(25)

    const phrasesPromise = supabase
      .from('phrases')
      .select('*')
      .or(`english.ilike.%${query}%,tangkhul.ilike.%${query}%`)
      .order('english', { ascending: true })
      .limit(25)

    const [wordsResult, phrasesResult] = await Promise.all([wordsPromise, phrasesPromise])

    if (wordsResult.error) {
      console.error('Error searching words:', wordsResult.error)
      throw wordsResult.error
    }
    if (phrasesResult.error) {
      console.error('Error searching phrases:', phrasesResult.error)
      throw phrasesResult.error
    }

    const words = wordsResult.data.map(w => ({ ...w, type: 'word' }))
    const phrases = phrasesResult.data.map(p => ({ ...p, type: 'phrase' }))

    return [...words, ...phrases]
  },

  /**
   * Get all words (useful for client-side matching in sentence builder)
   */
  async getAllWords() {
    const { data, error } = await supabase
      .from('words')
      .select('*')

    if (error) {
      console.error('Error fetching all words:', error)
      throw error
    }
    return data
  },

  /**
   * Add a new word
   */
  async addWord(wordData) {
    const { data, error } = await supabase
      .from('words')
      .insert([wordData])
      .select()
      .single()

    if (error) {
      console.error('Error adding word:', error)
      throw error
    }
    return data
  },

  /**
   * Check if a word already exists (case-insensitive exact match for english or tangkhul)
   */
  async checkWordExists(english, tangkhul) {
    if (!english && !tangkhul) return false;
    
    if (english) {
      const { data: engData } = await supabase
        .from('words')
        .select('id')
        .ilike('english', english)
        .limit(1)
        
      if (engData && engData.length > 0) return true;
    }

    if (tangkhul) {
      const { data: tanData } = await supabase
        .from('words')
        .select('id')
        .ilike('tangkhul', tangkhul)
        .limit(1)

      if (tanData && tanData.length > 0) return true;
    }

    return false;
  }
}
