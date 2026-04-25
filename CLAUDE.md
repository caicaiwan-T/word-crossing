# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` — Start the Next.js dev server on port 3000. Game runs at `/word-crossing`; root `/` redirects there.
- `npm run build` — Build for production.
- `npm run start` — Start the production server.
- `npm run lint` — Run ESLint (mostly used for import sorting and unused variable detection in this project).

There are currently no tests or pre-commit hooks configured.

## High-Level Architecture

Word-Crossing is a gamified vocabulary practice experience with three rounds of increasing difficulty, themed around a frog crossing a river. Each round presents 5–7 words from the same word set with different challenge types.

### Game Flow

1. **Start Screen** → User clicks "Play"
2. **Round (Rounds 1–3)** → River crossing gameplay (state: "playing")
3. **Round Complete Screen** → Summary + "Next" button
4. **Final Screen** → End of game

### Round Progression

- **Round 1**: Type the full English word (easy)
- **Round 2**: Fill in the missing letter (medium)
- **Round 3**: Translate from Chinese to English (hard)

All three rounds use the same vocabulary set.

## State Management (Zustand)

**File**: `stores/wordCrossingStore.ts`

The `useWordCrossing` store manages all session state:

- `status` — Game lifecycle ("start", "playing", "round-complete", "final")
- `round` — Current round (1, 2, or 3)
- `board` — Current board with pads (lily pads) and vocabulary targets
- `step` — Progress within a round (0–2 = group steps, 3 = goal step)
- `input` — Current user input text
- `feedback` — "correct" or "wrong" (clears after 650ms)
- `frogState` — Visual state of the frog ("idle", "jumping", "falling", "returning")
- `frogPadId` — Which pad the frog is on or was last on
- `donePadIds` — Pads the frog has successfully landed on
- `attempts` — Mistake count for the current step
- `speed` — Animation speed ("silent", "slow", "normal", "fast")

**Key actions**:
- `submit()` — Validate input against expected vocabulary. On correct match, jump frog to the pad; on wrong, frog falls and returns to last checkpoint.
- `padDriftedOff()` — Handle frog falling if it's on a pad that scrolls out of view.
- `nextRound()` — Advance to the next round or finish game.
- `startGame()` / `startRound()` — Initialize state for a new game/round.

**Timing**: Timers are used to orchestrate animations (feedback display, frog falling/returning). Each timer is cleared when a new round starts to prevent interference.

## Data & Vocabulary Structure

**File**: `data/mock-vocabulary.ts`

- `wordGroups` — Three arrays, one per round. Each group has 10 `VocabItem` objects.
- Each `VocabItem` has: `id`, `word` (English), `chinese` (Chinese), `partial` (word with one letter missing for Round 2).
- Vocabulary is static mock data; real integration will swap this for an API or CMS call.

**File**: `lib/word-crossing/board.ts`

The `buildBoard(round)` function creates a `BoardDef`:
- Maps each vocabulary group to a river row (group 0 → row 0 / Start shore, group 2 → row 2 / Goal shore).
- Creates "pads" (lily pads) for each word, positioned at the correct row.
- Returns the board and vocabulary targets for UI rendering.

## River Crossing Metaphor

The game is rendered as a frog crossing a river with scrolling lily pads:

- **River** (`components/word-crossing/River.tsx`) — Renders rows of scrolling pads. Each pad represents a vocabulary word.
- **Lily Pad** (`components/word-crossing/LilyPad.tsx`) — A single pad. Shows the word (English, Chinese, or partial depending on round).
- **Frog** (`components/word-crossing/Frog.tsx`) — The animated frog. Jumps to pads, falls, and returns to the last safe pad on mistakes.

The river scrolls to create visual movement and urgency. The speed picker controls scroll speed (affects animation multiplier).

## UI Components

**Main Page**: `app/word-crossing/page.tsx`
- "Use client" (client component)
- Renders different screens based on `state.status`
- Wires up store actions to UI events

**Screen Components** (in `components/word-crossing/`):
- `StartScreen.tsx` — "Play" button
- `River.tsx` / `LilyPad.tsx` / `Frog.tsx` — Game play area
- `InputArea.tsx` — Text input + feedback display + attempt counter
- `RoundComplete.tsx` — Summary screen between rounds
- `FinalScreen.tsx` — End-of-game screen
- `SpeedPicker.tsx` — Speed controls (silent, slow, normal, fast)

Each component uses CSS Modules for scoped styling.

## Design System

**File**: `app/globals.css`

All colors, spacing, type scales, and shadows follow the K12 Planner Design System. CSS custom properties define tokens (e.g., `--color-primary`, `--spacing-md`). Framer Motion is used for animations (frog jump, fall, return) and river scroll.

## Key Dependencies

- **Next.js 15** — App Router, SSR/SSG
- **React 19** — Client components and hooks
- **Zustand 5** — Lightweight state management
- **Framer Motion 11** — Animations and transitions
- **CSS Modules** — Scoped styling
- **TypeScript** — Type safety throughout

## Common Development Tasks

### Adding New Vocabulary

Edit `data/mock-vocabulary.ts`. Keep three groups of words, each with `id`, `word`, `chinese`, and `partial` fields.

### Adjusting Round Difficulty

Edit timing and scoring in `stores/wordCrossingStore.ts` (currently no separate difficulty config; rules are inline). Animation durations are hardcoded in the store and component timing (e.g., 650ms feedback delay).

### Modifying River Behavior

River scroll speed is controlled by `SPEED_MULTIPLIER` in the store. Frog jump distance and animation are in `River.tsx` and animated via Framer Motion.

### Styling & Theming

Edit CSS custom properties in `app/globals.css` or adjust component-specific CSS Modules. All interactive feedback (correct/wrong colors, feedback text) is defined in component styles.

## TODOs for Real Integration

The README lists future work:
- Replace mock vocabulary with API/CMS
- Replace mock progress tracking with per-learner backend
- Move session generator logic to server-side (currently no spaced repetition)
- Persist per-session results to learner profile
