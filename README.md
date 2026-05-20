# Text Summarizer

An AI-powered text summarizer that takes long paragraphs and returns concise, meaningful summaries. Built with React, Express, and Groq's fast Llama inference API.

## Features

- Paste any long text and get an instant AI summary
- Choose summary length: short (1-2 sentences), medium (3-5 sentences), or detailed (full paragraph)
- See word count comparison and reduction percentage
- Copy summary to clipboard with one click
- Input validation (min 50 chars, max 50,000 chars)

## Tech Stack

**Frontend**
- React 18 + Vite
- Tailwind CSS

**Backend**
- Node.js + Express
- Zod for request validation
- Groq API (Llama 3.1 8B Instant model) via OpenAI-compatible SDK
- Jest for unit and integration tests

**Architecture**
- Clean Architecture (Domain → Application → Infrastructure → Presentation)
- SOLID principles throughout
- Dependency injection via composition root

## Project Structure

```
text-summarizer/
├── server/
│   ├── src/
│   │   ├── domain/              # Entities and interfaces
│   │   ├── application/         # Use cases and validators
│   │   ├── infrastructure/      # External services (Groq client)
│   │   ├── presentation/        # Controllers, routes, middleware
│   │   ├── config/              # DI container
│   │   ├── app.js               # Express app factory
│   │   └── index.js             # Entry point
│   └── tests/
│       ├── unit/                # Unit tests
│       └── integration/         # Integration tests
└── client/
    └── src/
        ├── App.jsx
        └── main.jsx
```

## Prerequisites

- Node.js 18+
- A Groq API key from [console.groq.com](https://console.groq.com/keys)

## Setup

1. Clone the repo and navigate to the project folder.

2. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```

3. Create a `.env` file in `server/` (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

   Then edit `.env` and add your Groq API key:
   ```
   GROQ_API_KEY=gsk_your_actual_key_here
   PORT=3001
   ```

4. Install frontend dependencies:
   ```bash
   cd ../client
   npm install
   ```

## Running the App

Start the backend (from `server/`):
```bash
npm start
```
The API will run at `http://localhost:3001`.

In a separate terminal, start the frontend (from `client/`):
```bash
npm run dev
```
The app will open at `http://localhost:5173`.

## Running Tests

From `server/`:
```bash
npm test
```

This runs all unit and integration tests with coverage. 17 tests across 5 suites.

## API

### `POST /api/summarize`

**Request body:**
```json
{
  "text": "Your long paragraph here (min 50 chars)...",
  "length": "medium"
}
```

`length` is optional. Valid values: `short`, `medium`, `detailed`.

**Response:**
```json
{
  "success": true,
  "data": {
    "summary": "Concise summary text...",
    "originalWordCount": 150,
    "summaryWordCount": 25,
    "reductionPercentage": 83
  }
}
```

### `GET /health`

Returns `{ "status": "ok" }`.

## Switching AI Providers

The service is built around the `ISummarizerService` interface, so swapping providers is straightforward. To use OpenAI, OpenRouter, or any OpenAI-compatible API, create a new class implementing `ISummarizerService` and wire it up in `src/config/container.js`.
# text-summarizer
