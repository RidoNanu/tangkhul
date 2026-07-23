import { supabase } from '../lib/supabaseClient'

export const phraseService = {
  /**
   * Get all phrases (useful for phrase matching in sentence builder)
   */
  async getAllPhrases() {
    const { data, error } = await supabase
      .from('phrases')
      .select('*')

    if (error) {
      console.error('Error fetching all phrases:', error)
      throw error
    }
    return data
  },

  /**
   * Add a new phrase
   */
  async addPhrase(phraseData) {
    const { data, error } = await supabase
      .from('phrases')
      .insert([phraseData])
      .select()
      .single()

    if (error) {
      console.error('Error adding phrase:', error)
      throw error
    }
    return data
  },

  /**
   * Check if a phrase already exists (case-insensitive exact match for english or tangkhul)
   */
  async checkPhraseExists(english, tangkhul) {
    if (!english && !tangkhul) return false;
    
    const { data, error } = await supabase
      .from('phrases')
      .select('id')
      .or(`english.ilike.${english},tangkhul.ilike.${tangkhul}`)
      .limit(1)

    if (error) {
      console.error('Error checking if phrase exists:', error)
      return false
    }

    return data && data.length > 0
  }
}
