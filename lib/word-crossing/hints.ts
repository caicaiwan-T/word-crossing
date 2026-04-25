import type { RoundNumber } from "@/types/word-crossing";

export interface HintView {
  round: RoundNumber;
  pattern: string;
  ghost?: string;
  revealFull: boolean;
}

function missingIndices(partial: string): number[] {
  const idx: number[] = [];
  for (let i = 0; i < partial.length; i++) {
    if (partial[i] === "_") idx.push(i);
  }
  return idx;
}

export function round2Hint(
  word: string,
  partial: string,
  mistakes: number,
  revealFull: boolean,
): HintView {
  const missing = missingIndices(partial);
  if (mistakes <= 1) return { round: 2, pattern: partial, revealFull };
  if (mistakes === 2) {
    const ghost = missing[0] != null ? word[missing[0]] : "";
    return { round: 2, pattern: partial, ghost, revealFull };
  }
  if (mistakes === 3) {
    const ghost = missing.slice(0, 2).map((i) => word[i]).join("");
    return { round: 2, pattern: partial, ghost, revealFull };
  }
  return { round: 2, pattern: partial, revealFull: true };
}

export function round3Hint(word: string, mistakes: number, revealFull: boolean): HintView {
  const n = word.length;
  const blanks = () => Array(n).fill("_").join(" ");
  if (mistakes <= 0) return { round: 3, pattern: blanks(), revealFull };
  if (mistakes === 1) return { round: 3, pattern: blanks(), revealFull };
  if (mistakes === 2) {
    const chars = [word[0], ...Array(Math.max(0, n - 1)).fill("_")];
    return { round: 3, pattern: chars.join(" "), revealFull };
  }
  if (mistakes === 3) {
    if (n <= 2) return { round: 3, pattern: word.split("").join(" "), revealFull };
    const chars = [word[0], ...Array(n - 2).fill("_"), word[n - 1]];
    return { round: 3, pattern: chars.join(" "), revealFull };
  }
  return { round: 3, pattern: word.split("").join(" "), revealFull: true };
}
