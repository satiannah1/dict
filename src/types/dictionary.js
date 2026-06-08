/**
 * @typedef {Object} License
 * @property {string} name
 * @property {string} url
 */

/**
 * @typedef {Object} Phonetic
 * @property {string} [text]
 * @property {string} [audio]
 * @property {string} [sourceUrl]
 * @property {License} [license]
 */

/**
 * @typedef {Object} Definition
 * @property {string} definition
 * @property {string} [example]
 * @property {string[]} synonyms
 * @property {string[]} antonyms
 */

/**
 * @typedef {Object} Meaning
 * @property {string} partOfSpeech
 * @property {Definition[]} definitions
 * @property {string[]} synonyms
 * @property {string[]} antonyms
 */

/**
 * @typedef {Object} DictionaryEntry
 * @property {string} word
 * @property {Phonetic[]} phonetics
 * @property {Meaning[]} meanings
 * @property {License} [license]
 * @property {string[]} [sourceUrls]
 */

/**
 * @typedef {'idle' | 'loading' | 'success' | 'not_found' | 'network_error' | 'parse_error' | 'unknown_error'} SearchStatus
 */

export {};
