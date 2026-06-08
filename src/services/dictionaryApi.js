import axios from 'axios';

const BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

/**
 * @param {string} word
 * @returns {Promise<import('../types/dictionary').DictionaryEntry[]>}
 */
export async function fetchWordDefinition(word) {
  const trimmed = word.trim().toLowerCase();

  if (!trimmed) {
    throw { type: 'validation', message: 'Please enter a word to search.' };
  }

  if (!/^[a-zA-Z'-]+$/.test(trimmed)) {
    throw {
      type: 'validation',
      message: 'Word can only contain letters, hyphens, and apostrophes.',
    };
  }

  try {
    const response = await axios.get(`${BASE_URL}/${encodeURIComponent(trimmed)}`, {
      timeout: 15000,
      headers: { Accept: 'application/json' },
    });

    if (!Array.isArray(response.data) || response.data.length === 0) {
      throw { type: 'parse_error', message: 'Received an unexpected response from the server.' };
    }

    return response.data;
  } catch (error) {
    if (error.type === 'validation') {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      if (!error.response) {
        throw {
          type: 'network_error',
          message: 'Unable to connect. Please check your internet connection and try again.',
        };
      }

      if (error.response.status === 404) {
        throw {
          type: 'not_found',
          message: `The word "${trimmed}" was not found in the dictionary.`,
        };
      }

      throw {
        type: 'unknown_error',
        message: 'Something went wrong while fetching the definition. Please try again.',
      };
    }

    if (error.type) {
      throw error;
    }

    throw {
      type: 'unknown_error',
      message: 'An unexpected error occurred. Please try again.',
    };
  }
}

/**
 * @param {import('../types/dictionary').DictionaryEntry} entry
 * @returns {{ text: string | null, audioUrls: string[] }}
 */
export function extractPhonetics(entry) {
  const texts = entry.phonetics
    .map((p) => p.text)
    .filter((text) => text && text.trim().length > 0);

  const audioUrls = entry.phonetics
    .map((p) => p.audio)
    .filter((url) => url && url.trim().length > 0);

  return {
    text: texts[0] || null,
    audioUrls: [...new Set(audioUrls)],
  };
}
