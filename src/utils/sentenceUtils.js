import { normalizeText, removePunctuation } from './textUtils'

/**
 * Splits a sentence into an array of words
 * @param {string} sentence
 * @returns {string[]}
 */
export const splitSentence = (sentence) => {
  if (!sentence) return []
  return removePunctuation(normalizeText(sentence)).split(' ').filter(Boolean)
}

/**
 * Translates a sentence word-by-word (or by phrase if exact match found)
 * @param {string} sentence The raw input sentence
 * @param {Array} wordsDb Array of word objects {english, tangkhul}
 * @param {Array} phrasesDb Array of phrase objects {english, tangkhul}
 * @returns {Array} Array of token objects: { original, translated, isFound, isPhrase }
 */
export const generateSentence = (sentence, wordsDb, phrasesDb) => {
  const normalizedInput = normalizeText(sentence)
  
  // 1. Try phrase match first
  const phraseMatch = phrasesDb.find(p => normalizeText(p.english) === normalizedInput)
  if (phraseMatch) {
    return [{
      original: sentence,
      translated: phraseMatch.tangkhul,
      isFound: true,
      isPhrase: true
    }]
  }

  // 2. Word by word translation
  const words = splitSentence(sentence)
  
  return words.map(word => {
    const wordMatch = wordsDb.find(w => normalizeText(w.english) === word)
    
    if (wordMatch) {
      return {
        original: word,
        translated: wordMatch.tangkhul,
        isFound: true,
        isPhrase: false
      }
    }
    
    return {
      original: word,
      translated: word,
      isFound: false,
      isPhrase: false
    }
  })
}
