export type WordStatus = "strong" | "weak";

export interface WordProgress {
  id: string;
  status: WordStatus;
  attempts: number;
}

// Deterministic mock progress keyed by word id so the same word
// always renders with the same status across re-renders.
export function mockProgressFor(id: string): WordProgress {
  const hash = id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const attempts = hash % 7; // 0..6
  return {
    id,
    attempts,
    status: attempts >= 3 ? "strong" : "weak",
  };
}

export const STATUS_LABEL: Record<WordStatus, string> = {
  strong: "Strong",
  weak: "Weak",
};
