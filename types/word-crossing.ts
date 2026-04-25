export type RoundNumber = 1 | 2 | 3;

export type GameStatus = "start" | "playing" | "round-complete" | "final";

export type FrogState = "idle" | "jumping" | "falling" | "returning";

export interface VocabItem {
  id: string;
  word: string;
  chinese: string;
  partial: string;
}

export interface PadDef {
  id: string;
  row: 0 | 1 | 2;
  wordId: string;
}

export interface BoardDef {
  pads: PadDef[];
  targets: VocabItem[];
}
