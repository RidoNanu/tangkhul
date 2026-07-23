/**
 * Normalizes text by trimming whitespace and converting to lowercase
 * @param {string} text
 * @returns {string}
 */
export const normalizeText = (text) => {
  if (!text) return ''
  return text.trim().toLowerCase()
}

/**
 * Removes punctuation from a given string, keeping only alphanumeric characters and spaces
 * @param {string} text
 * @returns {string}
 */
export const removePunctuation = (text) => {
  if (!text) return ''
  return text.replace(/[^\w\s]|_/g, '').replace(/\s+/g, ' ')
}
