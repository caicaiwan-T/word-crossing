"use client";
import { useEffect, useRef } from "react";
import type {
  BoardDef,
  FrogState,
  Language,
  RoundNumber,
  VocabItem,
} from "@/types/word-crossing";
import { Frog } from "./Frog";
import { LilyPad } from "./LilyPad";
import { GOAL_ID, START_ID } from "@/stores/wordCrossingStore";
import { goalWord } from "@/data/mock-vocabulary";
import { meaningOf } from "@/lib/word-crossing/language";
import styles from "./River.module.css";

interface Props {
  board: BoardDef;
  round: RoundNumber;
  language: Language;
  donePadIds: string[];
  frogPadId: string;
  frogState: FrogState;
  goalActive: boolean;
  scrollMultiplier: number;
  scrollPaused: boolean;
  peeking: boolean;
  input: string;
  step: number;
  onPadOffscreen: () => void;
}

function padDisplay(round: RoundNumber, word: VocabItem, language: Language): string {
  if (round === 1) return word.word;
  if (round === 2) return word.partial;
  return meaningOf(word, language);
}

// Direction per row, top-to-bottom: top row → left, middle → right, bottom → left.
const DIRECTION: Record<number, "ltr" | "rtl"> = { 0: "rtl", 1: "ltr", 2: "rtl" };

export function River({
  board,
  round,
  language,
  donePadIds,
  frogPadId,
  frogState,
  goalActive,
  scrollMultiplier,
  scrollPaused,
  peeking,
  input,
  step,
  onPadOffscreen,
}: Props) {
  const wordsById = Object.fromEntries(board.targets.map((t) => [t.id, t]));
  const activeRow: number | null = step < 3 ? step : null;
  const typedLower = input.trim().toLowerCase();
  const rowsTopToBottom: Array<0 | 1 | 2> = [2, 1, 0];
  const doneSet = new Set(donePadIds);

  const riverRef = useRef<HTMLDivElement>(null);
  // Two refs because each pad is rendered twice (one per stream copy) for the
  // infinite scroll. The frog stays "alive" as long as at least one copy is on-screen.
  const frogPadRefA = useRef<HTMLDivElement>(null);
  const frogPadRefB = useRef<HTMLDivElement>(null);

  const isOnPad =
    frogPadId !== START_ID && frogPadId !== GOAL_ID && frogState === "idle";
  useEffect(() => {
    if (!isOnPad) return;
    if (scrollPaused) return;
    let raf = 0;
    const tick = () => {
      const riverEl = riverRef.current;
      if (riverEl) {
        const riverRect = riverEl.getBoundingClientRect();
        const padEls = [frogPadRefA.current, frogPadRefB.current].filter(
          (el): el is HTMLDivElement => el !== null,
        );
        const anyVisible = padEls.some((el) => {
          const r = el.getBoundingClientRect();
          const center = r.left + r.width / 2;
          return center >= riverRect.left && center <= riverRect.right;
        });
        if (padEls.length > 0 && !anyVisible) {
          onPadOffscreen();
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isOnPad, frogPadId, scrollPaused, onPadOffscreen]);

  return (
    <div
      className={`${styles.river} ${scrollPaused ? styles.paused : ""} ${peeking ? styles.peeking : ""}`}
      ref={riverRef}
      style={{ ["--scroll-mult" as string]: scrollMultiplier }}
    >
      <div className={styles.water} aria-hidden />

      <div className={`${styles.shoreGoal} ${goalActive ? styles.shoreActive : ""}`}>
        <div className={styles.shoreLabel}>Goal</div>
        <div className={styles.goalWord}>{padDisplay(round, goalWord, language)}</div>
        {frogPadId === GOAL_ID && <Frog state={frogState} variant="shore" />}
      </div>

      <div className={styles.rows}>
        {rowsTopToBottom.map((row) => {
          const rowPads = board.pads.filter((p) => p.row === row);
          const direction = DIRECTION[row];
          const isActiveRow = activeRow === row;
          return (
            <div
              key={row}
              className={`${styles.row} ${isActiveRow ? styles.rowActive : ""}`}
            >
              <div
                className={`${styles.stream} ${
                  direction === "ltr" ? styles.ltr : styles.rtl
                }`}
              >
                {[0, 1].map((copy) => (
                  <div key={copy} className={styles.streamGroup} aria-hidden={copy === 1}>
                    {rowPads.map((p) => {
                      const word = wordsById[p.wordId]!;
                      const isDone = doneSet.has(p.id);
                      const hasFrog = frogPadId === p.id;
                      const ref = hasFrog
                        ? copy === 0
                          ? frogPadRefA
                          : frogPadRefB
                        : undefined;

                      // Compute main + sub display text
                      const meaning = meaningOf(word, language);
                      let padText: string;
                      let subText: string | undefined;
                      if (isDone) {
                        // After landing: show English on top, native-language meaning below
                        padText = word.word;
                        subText = meaning;
                      } else if (peeking && round !== 1) {
                        // Peek: round 2 shows English+meaning, round 3 keeps meaning+English
                        if (round === 2) {
                          padText = word.word;
                          subText = meaning;
                        } else {
                          padText = meaning;
                          subText = word.word;
                        }
                      } else {
                        padText = padDisplay(round, word, language);
                        subText = undefined;
                      }

                      // Prefix highlights only on undone pads
                      const inActiveRow = activeRow !== null && p.row === activeRow;
                      const prefixMatch =
                        !isDone &&
                        inActiveRow &&
                        typedLower.length > 0 &&
                        word.word.toLowerCase().startsWith(typedLower);
                      const highlightLen = prefixMatch && round !== 3 ? typedLower.length : 0;
                      const isActive = prefixMatch && round === 3;

                      return (
                        <LilyPad
                          key={`${copy}-${p.id}`}
                          display={padText}
                          subDisplay={subText}
                          isDone={isDone}
                          padRef={ref}
                          highlightLen={highlightLen}
                          isActive={isActive}
                          isFrogHere={hasFrog && frogState === "idle"}
                        >
                          {hasFrog && <Frog state={frogState} />}
                        </LilyPad>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.shoreStart}>
        <div className={styles.shoreLabel}>Start</div>
        {frogPadId === START_ID && <Frog state={frogState} />}
      </div>
    </div>
  );
}
