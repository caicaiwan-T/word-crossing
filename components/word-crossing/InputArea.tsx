"use client";
import { useEffect, useMemo, useRef } from "react";
import type { Language, RoundNumber, VocabItem } from "@/types/word-crossing";
import { LANGUAGE_LABEL, meaningOf } from "@/lib/word-crossing/language";
import styles from "./InputArea.module.css";

interface Props {
  round: RoundNumber;
  language: Language;
  step: number;
  input: string;
  feedback: "correct" | "wrong" | null;
  attempts: number;
  rowWords: VocabItem[];
  onInput: (v: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  peeking: boolean;
  onPeek: () => void;
}

function buildPrompts(language: Language): Record<RoundNumber, { step: string; goal: string }> {
  const token = LANGUAGE_LABEL[language].promptToken;
  return {
    1: {
      step: "Spell any word on the highlighted pads",
      goal: "Spell the goal word to reach land!",
    },
    2: {
      step: "Fill the missing letter on any highlighted pad",
      goal: "Fill the missing letter to reach land!",
    },
    3: {
      step: `Type the English for any ${token} word on the highlighted pads`,
      goal: `Type the English for the goal ${token} word to reach land!`,
    },
  };
}

type Hint = { kind: "encourage" | "target" | "peek"; text: React.ReactNode };

function buildHint(
  round: RoundNumber,
  language: Language,
  attempts: number,
  target: VocabItem | null,
  peekAvailable: boolean,
): Hint | null {
  if (attempts <= 0) return null;
  if (attempts === 1) {
    return { kind: "encourage", text: "Almost! Keep going — you've got this 🐸" };
  }
  if (attempts === 2 && target) {
    if (round === 1) {
      return {
        kind: "target",
        text: (
          <>
            Try typing <strong>{target.word}</strong>.
          </>
        ),
      };
    }
    if (round === 2) {
      return {
        kind: "target",
        text: (
          <>
            Try completing <strong>{target.partial}</strong>.
          </>
        ),
      };
    }
    return {
      kind: "target",
      text: (
        <>
          <strong>{meaningOf(target, language)}</strong> starts with &ldquo;
          {target.word[0]}&rdquo; — {target.word.length} letters.
        </>
      ),
    };
  }
  // attempts >= 3
  if (peekAvailable) {
    return {
      kind: "peek",
      text: (
        <>
          Stuck? Tap <strong>Peek</strong> to reveal the answer.
        </>
      ),
    };
  }
  // Round 1 has no Peek — keep showing the target word
  if (target) {
    return {
      kind: "target",
      text: (
        <>
          The word is <strong>{target.word}</strong>.
        </>
      ),
    };
  }
  return null;
}

export function InputArea({
  round,
  language,
  step,
  input,
  feedback,
  attempts,
  rowWords,
  onInput,
  onSubmit,
  disabled,
  peeking,
  onPeek,
}: Props) {
  const PROMPT = useMemo(() => buildPrompts(language), [language]);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!disabled) inputRef.current?.focus();
  }, [disabled]);

  // Pick one target from the current row, stable per (round, step) but re-rolled
  // when the player advances. Mistakes stay on the same target, so the hint is coherent.
  const hintTarget = useMemo<VocabItem | null>(() => {
    if (rowWords.length === 0) return null;
    return rowWords[Math.floor(Math.random() * rowWords.length)];
  }, [round, step, rowWords.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const hint = buildHint(round, language, attempts, hintTarget, round !== 1);
  const showHint = attempts > 0 && !peeking && hint !== null;

  return (
    <form
      className={styles.root}
      onSubmit={(e) => {
        e.preventDefault();
        if (!disabled) onSubmit();
      }}
    >
      <div className={styles.prompt}>
        <div className={styles.eyebrow}>
          {step >= 3 ? PROMPT[round].goal : PROMPT[round].step}
        </div>
        {showHint && hint && (
          <div className={`${styles.note} ${styles[`hint_${hint.kind}`] ?? ""}`}>
            {hint.text}
          </div>
        )}
      </div>

      <div className={styles.inputRow}>
        <input
          ref={inputRef}
          type="text"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className={`${styles.input} ${
            feedback === "wrong" ? styles.wrong : ""
          } ${feedback === "correct" ? styles.correct : ""}`}
          value={input}
          onChange={(e) => onInput(e.target.value)}
          placeholder="Type a word…"
          disabled={disabled}
          aria-label="Type a word"
        />
        <button
          className={styles.submit}
          type="submit"
          disabled={disabled || !input.trim()}
        >
          Jump!
        </button>
      </div>

      {(round === 2 || round === 3) && (
        <div className={styles.peekRow}>
          <button
            type="button"
            className={`${styles.peekBtn} ${peeking ? styles.peekBtnActive : ""}`}
            onClick={onPeek}
            disabled={disabled || peeking}
            aria-label="Peek at answers"
          >
            {peeking ? "Answers shown on pads" : "Peek"}
          </button>
          {peeking && <div className={styles.peekBar} />}
        </div>
      )}
    </form>
  );
}
