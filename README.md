# AI Pastor

A mobile-friendly prayer companion built with Next.js. It creates a personal prayer in Pidgin, English, Yoruba, Igbo, or Hausa using Gemini. The page also includes a daily scripture, topic selection, browser text-to-speech, and WhatsApp sharing.

## Run locally

1. Copy `.env.example` to `.env.local` and add your Gemini API key:

   ```env
   GEMINI_API_KEY=
   ```

2. Install dependencies and start the development server:

   ```bash
   npm install
   npm run dev
   ```

3. Visit [http://localhost:3000](http://localhost:3000).

The API key is read only by the server-side `/api/prayer` route; it is never sent to the browser. Prayer generation requires a valid `GEMINI_API_KEY`.
