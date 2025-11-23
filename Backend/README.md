# Gemini Voice Agent Backend

This is a minimal Node/Express backend that provides three endpoints used by the frontend voice agent:

- `POST /stt` — accept base64 audio (data URL) and return recognized text (uses Google Speech API)
- `POST /chat` — send text to a generative model (Gemini/Generative API) and return a reply
- `POST /tts` — convert text to audio (MP3, base64) using Google Text-to-Speech

Quick start

1. Copy `.env.example` to `.env` and fill `GOOGLE_API_KEY` (and optionally `GENERATIVE_API_URL`).
2. Install dependencies:

```bash
cd Backend
npm install
```

3. Run the server:

```bash
node server.js
```

Notes

- The `generateText` function will fallback to a simple echo if no `GOOGLE_API_KEY` or `GENERATIVE_API_URL` is provided — this helps local UI development without credentials.
- For production use, provide a valid Google Cloud API key or set up service-account-based authentication as appropriate.
- The REST shapes used are basic; you may need to adapt request/response parsing to match the exact Generative API surface you are targeting.
