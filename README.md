# AI Study Buddy

A modern, responsive SaaS-style AI learning companion built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**. Students can enter any subject/topic or paste class notes to generate clear explanations, highlighted keywords, real-life examples, and an interactive 5-question multiple-choice quiz—with full `localStorage` persistence for study history and scores.

## Features

- **Study Input**: Enter a topic/subject, paste study notes, or combine both—with one-click sample topics and sample notes, word/character count, and input validation.
- **Structured AI Explanations**: Student-friendly plain-language overview, highlighted keywords, key concepts, real-life examples, and a quick summary card.
- **Interactive 5-Question Quiz**: 4 options per question, instant correct/incorrect feedback with explanations, final score out of 5, and a working **Retake Quiz** button.
- **Study History (`localStorage`)**: Saves studied topics, notes, and quiz scores across page refreshes, with search, filter (`All` / `Quizzed` / `Unquizzed`), revisit, and delete controls.
- **Dual Engine Mode**:
  - **Smart Demo Engine (Zero Setup)**: Works out of the box with curated guides for popular topics plus an intelligent note-parsing synthesizer for custom pasted notes.
  - **Live AI Mode (Optional)**: Connect a Google Gemini or OpenAI API key via `.env` (`VITE_GEMINI_API_KEY` or `VITE_OPENAI_API_KEY`) or directly in the **Configure AI Mode** modal, with automatic graceful fallback if offline.

## Quick Start

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
