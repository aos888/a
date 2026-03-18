# Industry DX Solutions App

Simple Next.js + Tailwind web app that lets users:

- choose an industry (**Food** or **Automotive**),
- describe a business/problem statement,
- call OpenAI on the server,
- view a concise, formatted DX solution.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create an environment file:

```bash
cp .env.example .env.local
```

3. Set your API key in `.env.local`:

```bash
OPENAI_API_KEY=your_key_here
# optional override
# OPENAI_MODEL=gpt-4.1-mini
```

4. Run the app:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## API endpoint

- `POST /api/dx-solutions`
  - body: `{ "industry": "Food" | "Automotive", "problem": "..." }`
  - response: `{ "solution": "..." }`
