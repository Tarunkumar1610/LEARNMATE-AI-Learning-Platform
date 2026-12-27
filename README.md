# LEARNMATE

A personal learning companion that pairs an interactive quiz engine with a conversational AI tutor in one cohesive, editorial-inspired workspace.

## Features

- **Personalised Onboarding & Study Desk**: Select your subjects, skill level, primary focus, and optional daily quiz target.
- **Interactive Quiz Engine**: Filter by subject, topic, difficulty, and length, with optional 45-second timed challenges, instant feedback, detailed explanations, and direct handoff to the AI tutor on missed questions.
- **AI Tutor with Secure Backend Proxy**: Supports **Google Gemini** or **OpenAI** via `server/index.js` so API keys never reach the browser. If no API credentials are configured, the tutor clearly runs in **Demo Mode**.
- **Personal Learning Analytics & Milestones**: Real subject-wise accuracy bars, revision recommendations for weaker subjects, streaks, and activity-based achievements.
- **Saved Notes & Local Persistence**: Bookmark quiz explanations and tutor takeaways, filter your personal library, and preserve history in `localStorage`.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Enabling Live AI Tutoring

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Set `AI_PROVIDER` (`gemini` or `openai`) and add your corresponding key (`GEMINI_API_KEY` or `OPENAI_API_KEY`).
3. Start the backend proxy in a second terminal:
   ```bash
   npm run server
   ```
   The frontend automatically proxies `/api` requests to `http://localhost:3001` during development and switches from **Demo Mode** to **Live AI connected**.

## Production & GitHub Pages Build

```bash
npm run build
```

`vite.config.js` uses `base: './'`, so the generated `dist/` folder works cleanly on GitHub Pages or any static host (with the AI tutor automatically falling back to clearly labelled **Demo Mode** when no backend is attached).
