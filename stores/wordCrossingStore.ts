import { create } from "zustand";
import type {
  BoardDef,
  FrogState,
  GameStatus,
  Language,
  RoundNumber,
} from "@/types/word-crossing";
import { buildBoard } from "@/lib/word-crossing/board";
import { goalWord, wordGroups } from "@/data/mock-vocabulary";

export const START_ID = "start";
export const GOAL_ID = "goal";

export type Speed = "silent" | "slow" | "normal" | "fast";

// Multiplier applied to the base scroll duration. Larger = slower scroll.
// "silent" pauses the animation entirely (multiplier is unused).
export const SPEED_MULTIPLIER: Record<Speed, number> = {
  silent: 1,
  slow: 2.0,
  normal: 1.0,
  fast: 0.5,
};

export const SPEED_LABEL: Record<Speed, { short: string; name: string }> = {
  silent: { short: "L0", name: "Silent" },
  slow: { short: "L1", name: "Tadpole" },
  normal: { short: "L2", name: "Hopper" },
  fast: { short: "L3", name: "Ninja Frog" },
};

// Each group corresponds to a row index. Index in this array is the step (0..2);
// the value is the row the frog should land in for that step.
const STEP_TO_ROW: Array<0 | 1 | 2> = [0, 1, 2];

interface State {
  status: GameStatus;
  round: RoundNumber;
  board: BoardDef | null;
  step: number; // 0..2 = expected group step, 3 = goal step
  donePadIds: string[];
  lastCheckpointId: string;
  frogPadId: string;
  frogState: FrogState;
  input: string;
  attempts: number;
  feedback: "correct" | "wrong" | null;
  speed: Speed;
  language: Language;
  peeking: boolean;
  gameStartTime: number | null;
  lastElapsedMs: number | null;
}

interface Actions {
  startGame: () => void;
  startRound: (round: RoundNumber) => void;
  setInput: (v: string) => void;
  setSpeed: (s: Speed) => void;
  setLanguage: (l: Language) => void;
  submit: () => void;
  padDriftedOff: () => void;
  nextRound: () => void;
  restart: () => void;
  peek: () => void;
}

const initial: State = {
  status: "start",
  round: 1,
  board: null,
  step: 0,
  donePadIds: [],
  lastCheckpointId: START_ID,
  frogPadId: START_ID,
  frogState: "idle",
  input: "",
  attempts: 0,
  feedback: null,
  speed: "normal",
  language: "german",
  peeking: false,
  gameStartTime: null,
  lastElapsedMs: null,
};

function playAudio(word: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const utter = new SpeechSynthesisUtterance(word);
  utter.lang = "en-US";
  utter.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

let feedbackTimer: ReturnType<typeof setTimeout> | null = null;
let fallTimer: ReturnType<typeof setTimeout> | null = null;
let returnTimer: ReturnType<typeof setTimeout> | null = null;
let peekTimer: ReturnType<typeof setTimeout> | null = null;

function clearTimers() {
  if (feedbackTimer) clearTimeout(feedbackTimer);
  if (fallTimer) clearTimeout(fallTimer);
  if (returnTimer) clearTimeout(returnTimer);
  if (peekTimer) clearTimeout(peekTimer);
  feedbackTimer = fallTimer = returnTimer = peekTimer = null;
}

export const useWordCrossing = create<State & Actions>((set, get) => ({
  ...initial,

  startGame: () => {
    clearTimers();
    const board = buildBoard(1);
    const { speed, language } = get();
    set({
      ...initial,
      speed,
      language,
      status: "playing",
      round: 1,
      board,
      gameStartTime: Date.now(),
    });
  },

  startRound: (round) => {
    clearTimers();
    const board = buildBoard(round);
    const { speed, language, gameStartTime } = get();
    set({
      ...initial,
      speed,
      language,
      status: "playing",
      round,
      board,
      gameStartTime,
    });
  },

  setSpeed: (s) => set({ speed: s }),

  setLanguage: (l) => set({ language: l }),

  setInput: (v) => set({ input: v }),

  submit: () => {
    const state = get();
    const { board, input, attempts, step, donePadIds } = state;
    if (!board) return;
    if (state.frogState !== "idle") return;
    const given = input.trim().toLowerCase();
    if (!given) return;

    // Goal step: must match the goal word.
    if (step >= 3) {
      if (given === goalWord.word.toLowerCase()) {
        playAudio(goalWord.word);
        set({
          frogPadId: GOAL_ID,
          frogState: "jumping",
          lastCheckpointId: GOAL_ID,
          feedback: "correct",
          input: "",
          attempts: 0,
        });
        if (feedbackTimer) clearTimeout(feedbackTimer);
        feedbackTimer = setTimeout(() => {
          set({
            frogState: "idle",
            feedback: null,
            status: "round-complete",
          });
        }, 650);
        return;
      }
      wrongAttempt(set, get);
      return;
    }

    // Group step: must match a word from the expected group's row.
    const expectedRow = STEP_TO_ROW[step];
    const expectedGroup = wordGroups[step];
    const matchedWord = expectedGroup.find(
      (w) => w.word.toLowerCase() === given,
    );
    if (matchedWord) {
      const matchedPad = board.pads.find(
        (p) => p.row === expectedRow && p.wordId === matchedWord.id,
      );
      if (matchedPad) {
        playAudio(matchedWord.word);
        set({
          frogPadId: matchedPad.id,
          frogState: "jumping",
          lastCheckpointId: matchedPad.id,
          feedback: "correct",
          input: "",
          attempts: 0,
          donePadIds: [...donePadIds, matchedPad.id],
          step: step + 1,
        });
        if (feedbackTimer) clearTimeout(feedbackTimer);
        feedbackTimer = setTimeout(() => {
          set({ frogState: "idle", feedback: null });
        }, 650);
        return;
      }
    }

    wrongAttempt(set, get);
    function wrongAttempt(
      _set: typeof set,
      _get: typeof get,
    ) {
      _set({
        frogState: "falling",
        feedback: "wrong",
        attempts: attempts + 1,
        input: "",
      });
      if (fallTimer) clearTimeout(fallTimer);
      fallTimer = setTimeout(() => {
        const cur = _get();
        _set({
          frogPadId: cur.lastCheckpointId,
          frogState: "returning",
        });
        if (returnTimer) clearTimeout(returnTimer);
        returnTimer = setTimeout(() => {
          _set({ frogState: "idle", feedback: null });
        }, 450);
      }, 500);
    }
  },

  padDriftedOff: () => {
    const state = get();
    if (state.frogState !== "idle") return;
    if (state.frogPadId === START_ID || state.frogPadId === GOAL_ID) return;
    clearTimers();
    set({
      frogState: "falling",
      feedback: "wrong",
      input: "",
    });
    fallTimer = setTimeout(() => {
      set({
        frogPadId: START_ID,
        lastCheckpointId: START_ID,
        frogState: "returning",
        step: 0,
        donePadIds: [],
      });
      returnTimer = setTimeout(() => {
        set({ frogState: "idle", feedback: null });
      }, 450);
    }, 500);
  },

  nextRound: () => {
    const { round, gameStartTime } = get();
    if (round >= 3) {
      const elapsedMs = gameStartTime ? Date.now() - gameStartTime : 0;
      set({ status: "final", lastElapsedMs: elapsedMs });
      return;
    }
    get().startRound((round + 1) as RoundNumber);
  },

  peek: () => {
    if (peekTimer) clearTimeout(peekTimer);
    set({ peeking: true });
    peekTimer = setTimeout(() => {
      set({ peeking: false });
      peekTimer = null;
    }, 4000);
  },

  restart: () => {
    clearTimers();
    const { language } = get();
    set({ ...initial, language });
  },
}));

