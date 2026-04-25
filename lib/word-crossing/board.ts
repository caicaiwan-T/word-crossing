import type { BoardDef, PadDef, RoundNumber } from "@/types/word-crossing";
import { wordGroups, mockVocabulary } from "@/data/mock-vocabulary";

// Map each group index to a river row. Row 2 is closest to the Goal shore (top),
// row 0 is closest to the Start shore (bottom). Group 0 → bottom row, etc.
const GROUP_TO_ROW: Array<0 | 1 | 2> = [0, 1, 2];

export function buildBoard(_round: RoundNumber): BoardDef {
  const pads: PadDef[] = wordGroups.flatMap((group, groupIdx) =>
    group.map((word) => ({
      id: `pad-${word.id}`,
      row: GROUP_TO_ROW[groupIdx],
      wordId: word.id,
    })),
  );
  return { pads, targets: mockVocabulary };
}
