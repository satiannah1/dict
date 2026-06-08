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
 * Derive a human-readable label from an audio URL (e.g. hello-uk.mp3 → UK).
 * @param {string} url
 * @param {number} index
 */
function inferAudioLabel(url, index) {
  const regionMatch = url.match(/-([a-z]{2})\.mp3/i);
  if (regionMatch) {
    return regionMatch[1].toUpperCase();
  }
  return `Pronunciation ${index + 1}`;
}

/**
 * @param {import('../types/dictionary').DictionaryEntry} entry
 * @returns {{
 *   phoneticTexts: string[],
 *   phoneticItems: { text: string | null, audioUrl: string, label: string }[],
 *   hasAudio: boolean,
 * }}
 */
export function extractPhonetics(entry) {
  const phoneticTexts = [
    ...new Set(
      (entry.phonetics || [])
        .map((p) => p.text?.trim())
        .filter((text) => text && text.length > 0)
    ),
  ];

  const seenUrls = new Set();
  const phoneticItems = [];

  for (const phonetic of entry.phonetics || []) {
    const audioUrl = phonetic.audio?.trim();
    if (!audioUrl || seenUrls.has(audioUrl)) {
      continue;
    }
    seenUrls.add(audioUrl);
    phoneticItems.push({
      text: phonetic.text?.trim() || null,
      audioUrl,
      label: inferAudioLabel(audioUrl, phoneticItems.length),
    });
  }

  return {
    phoneticTexts,
    phoneticItems,
    hasAudio: phoneticItems.length > 0,
  };
}
