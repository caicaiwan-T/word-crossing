# Word Crossing

A short, repeatable K12 vocabulary practice experience — 3 rounds of increasing difficulty, themed around crossing a river. Built with Next.js 15, TypeScript, Zustand, Framer Motion, and CSS Modules. Styled with the K12 Planner design system tokens.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to play. The game lives at `/word-crossing`; the root `/` redirects to it.

## Structure

```
app/word-crossing/page.tsx        # Entry point for the game
app/globals.css                   # Design tokens + base typography
components/word-crossing/         # Screens + shared UI primitives
stores/wordCrossingStore.ts       # Zustand session state
lib/word-crossing/
  session-generator.ts            # Rules-based session generator
  difficulty-rules.ts             # Round difficulty config (timer, scoring)
data/mock-vocabulary.ts           # Mock word bank
data/mock-progress.ts             # Mock learner history
types/word-crossing.ts            # Shared types
```

## Rounds

1. **Round 1** — Type the full English word from a prompt.
2. **Round 2** — Fill in the missing letter.
3. **Round 3** — Translate from Chinese to English.

Each round uses the same 5–7 word set. Mistakes are flagged for retry; the summary shows what improved and what needs another pass.

## Design system

All visual decisions (color, radii, shadows, type, motion) follow the **K12 Planner Design System**. See `app/globals.css` for the token set.

## TODOs for real integration

- `data/mock-vocabulary.ts` → replace with API/CMS call.
- `data/mock-progress.ts` → replace with per-learner backend.
- `lib/word-crossing/session-generator.ts` → swap mock generator for server-side rules + spaced repetition.
- Persist per-session results to a learner profile.
