# QuizCraft AI — AI Quiz Generator

Upload study notes (`.pdf`, `.docx`, `.txt`, `.md`, `.csv`) or enter any topic to automatically generate multiple-choice questions (MCQs), answers, and detailed explanations.

## Features

- **Dual Input Modes**
  - **Enter a Topic:** Type any topic or pick a quick-start subject.
  - **Upload or Paste Notes:** Drag-and-drop `.pdf`, `.docx`, `.txt`, `.md`, or `.csv` files (parsed server-side via `pdf-parse` and `mammoth`) or paste notes directly.
- **Flexible AI Engine (BYOK + Offline Demo Mode)**
  - **Offline / Demo Mode:** Works out of the box with zero API keys—extracts definition/cloze MCQs directly from uploaded notes and provides built-in question banks for popular subjects.
  - **Google Gemini (`gemini-2.5-flash`, `gemini-2.5-pro`):** Use a key in the UI or via `.env`.
  - **OpenAI (`gpt-4o-mini`, `gpt-4.1-mini`, `gpt-4o`):** Use a key in the UI or via `.env`.
- **Interactive Quiz Experience**
  - **Instant Feedback** mode (reveals answer & explanation per question) or **Exam Mode** (review all answers at the end).
  - Keyboard shortcuts (`1`–`4` or `A`–`D` to select, `Enter` / `→` for next, `←` for previous).
  - Question navigator dots, elapsed timer, and difficulty levels (`Mixed`, `Easy`, `Medium`, `Hard`).
- **Results & Export**
  - Score breakdown, filterable answer review (`All`, `Missed`, `Correct`), and one-click export to **Markdown study sheet (`.md`)** or **JSON (`.json`)**.

## Project Structure

```text
ai-quiz-generator/
├── package.json              # Root scripts (setup, dev, build, start)
├── .env.example              # Optional server-side API keys & port
├── server/
│   ├── index.js              # Express API (/api/health, /api/extract-text, /api/generate-quiz)
│   ├── services/
│   │   ├── fileParser.js     # PDF, DOCX, and plain-text extraction
│   │   ├── llmService.js     # Gemini, OpenAI, and Demo orchestration
│   │   └── demoGenerator.js  # Notes-based cloze/definition extractor & topic banks
│   └── utils/
│       └── quizSchema.js     # JSON parsing & MCQ schema normalization
└── client/
    ├── vite.config.js        # Proxies /api to http://localhost:5000
    └── src/
        ├── App.jsx
        ├── api/quizApi.js
        └── components/
            ├── Header.jsx
            ├── InputPanel.jsx
            ├── SettingsPanel.jsx
            ├── QuizPlayer.jsx
            └── ResultsReview.jsx
```

## Quick Start

1. **Install dependencies** (requires Node.js 18+):
   ```bash
   cd ai-quiz-generator
   npm run setup
   ```
2. *(Optional)* Configure server-side API keys by copying `.env.example` to `server/.env`:
   ```bash
   cp .env.example server/.env
   ```
   *(Or simply paste your Gemini/OpenAI API key directly in the web UI's AI Provider panel, or use Demo Mode with no key.)*
3. **Run in development mode** (starts Express on `:5000` and Vite on `:5173`):
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

## Production Build

```bash
npm run build
npm start
```

## API Endpoints

- `GET /api/health` — Returns server status and whether `GEMINI_API_KEY` / `OPENAI_API_KEY` are configured in the environment.
- `POST /api/extract-text` — Accepts `multipart/form-data` with field `file` (`.pdf`, `.docx`, `.txt`, `.md`, `.csv`) and returns extracted text metadata.
- `POST /api/generate-quiz` — Accepts `{ topic, notes, numQuestions, difficulty, provider, model, apiKey }` and returns `{ title, summary, provider, model, questions }`.
