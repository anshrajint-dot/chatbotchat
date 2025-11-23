const axios = require('axios');

const API_KEY = process.env.GOOGLE_API_KEY;
const GENERATIVE_API_URL = process.env.GENERATIVE_API_URL || '';

async function speechToText(base64Audio) {
  if (!API_KEY) throw new Error('GOOGLE_API_KEY not set');

  const url = `https://speech.googleapis.com/v2/speech:recognize?key=${API_KEY}`;

  const body = {
    config: {
      encoding: 'WEBM_OPUS',
      sampleRateHertz: 16000,
      languageCode: process.env.LANGUAGE_CODE || 'en-US'
    },
    audio: { content: base64Audio }
  };

  const resp = await axios.post(url, body, { timeout: 120000 });
  // Response structure: results -> alternatives -> transcript
  const result = resp.data?.results?.[0]?.alternatives?.[0]?.transcript;
  return result || '';
}

async function generateText(prompt) {
  // If no generative API URL or key provided, fallback to echo so UX works locally.
  if (!API_KEY || !GENERATIVE_API_URL) {
    return `Echo: ${prompt}`;
  }

  // POST to user-provided generative endpoint (include API key as query param)
  const url = `${GENERATIVE_API_URL}?key=${API_KEY}`;
  try {
    const body = { prompt };
    const resp = await axios.post(url, body, { timeout: 120000 });
    // Try a couple of common response shapes
    const candidates = resp.data?.candidates || resp.data?.outputs || resp.data?.choices;
    if (Array.isArray(candidates) && candidates.length) {
      // different APIs use different keys
      return candidates[0]?.content || candidates[0]?.output || candidates[0]?.text || JSON.stringify(candidates[0]);
    }
    // fallback to raw text fields
    return resp.data?.text || resp.data?.output || JSON.stringify(resp.data);
  } catch (err) {
    console.error('Generative API error', err?.response?.data || err.message || err);
    throw err;
  }
}

async function textToSpeech(text) {
  if (!API_KEY) throw new Error('GOOGLE_API_KEY not set');

  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`;
  const body = {
    input: { text },
    voice: { languageCode: 'en-US', name: 'en-US-Wavenet-D' },
    audioConfig: { audioEncoding: 'MP3' }
  };

  const resp = await axios.post(url, body, { timeout: 120000 });
  const audioContent = resp.data?.audioContent;
  if (!audioContent) throw new Error('No audioContent returned from TTS');
  return audioContent;
}

module.exports = { speechToText, generateText, textToSpeech };
