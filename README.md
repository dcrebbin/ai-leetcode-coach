# AI Leetcode Coach (Up It Quest)

Up It Quest is an AI powered interview trainer for technical interviews and leetcode/DSA coaching!

### Technology:

- Framework: [TanStack Start](https://tanstack.com/start) (React 19, Vite 8, Tailwind CSS 4)

- Database: `window.localStorage` 🤡

### AI Services:

All OpenAI calls go through [TanStack AI](https://tanstack.com/ai) (`@tanstack/ai` + `@tanstack/ai-openai`). Model choices live in `src/server/ai.server.ts`.

- Text generation: `gpt-6-luna` with reasoning off and low verbosity, for fast replies
- Speech to text: `gpt-transcribe`
- Text to speech: `gpt-4o-mini-tts`

## Setup 

1) npm i

2) npm run dev (the app runs on http://localhost:3000)

To run a production build: `npm run build` then `npm start`.

3) Add your Open Ai API key to the settings

4) Load your leetcode question

5) Enjoy!
