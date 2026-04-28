"use client";
import type { Language } from "@/types/word-crossing";
import { useEnterKey } from "@/hooks/useEnterKey";
import { formatTime, type RankEntry } from "@/lib/word-crossing/rankings";
import { mockVocabulary } from "@/data/mock-vocabulary";
import { WordStatusList } from "./WordStatusList";
import styles from "./FinalScreen.module.css";

const MOCK_HISTORY: RankEntry[] = [
  { ms: 312000, date: "2026-04-22" },
  { ms: 278000, date: "2026-04-20" },
  { ms: 253000, date: "2026-04-17" },
  { ms: 229000, date: "2026-04-14" },
];

interface Props {
  onRestart: () => void;
  elapsedMs: number | null;
  language: Language;
}

export function FinalScreen({ onRestart, elapsedMs, language }: Props) {
  useEnterKey(onRestart);

  const rankings: (RankEntry & { isCurrent?: boolean })[] = [
    ...(elapsedMs != null
      ? [{ ms: elapsedMs, date: "Today", isCurrent: true }]
      : []),
    ...MOCK_HISTORY,
  ].sort((a, b) => a.ms - b.ms);

  const currentRank =
    elapsedMs != null ? rankings.findIndex((r) => r.isCurrent) + 1 : 0;
  const isBest = currentRank === 1;

  return (
    <div className={styles.root}>
      {/* Result card */}
      <div className={styles.card}>
        <div className={styles.emoji} aria-hidden>
          🐸🌸
        </div>
        <div className={styles.badge}>Great job</div>
        <h1 className={styles.title}>You helped the frog cross the river!</h1>

        {elapsedMs != null && (
          <div className={styles.thisRun}>
            {isBest && <span className={styles.crown}>👑</span>}
            {formatTime(elapsedMs)}
            {isBest && (
              <span className={styles.bestLabel}>Personal best!</span>
            )}
          </div>
        )}

        <div className={styles.rankings}>
          <div className={styles.rankingsTitle}>Best times</div>
          <ol className={styles.rankList}>
            {rankings.map((r, i) => (
              <li
                key={r.date}
                className={`${styles.rankRow} ${r.isCurrent ? styles.rankRowCurrent : ""}`}
              >
                <span className={styles.rankPos}>{i + 1}</span>
                <span className={styles.rankTime}>{formatTime(r.ms)}</span>
                <span className={styles.rankDate}>{r.date}</span>
              </li>
            ))}
          </ol>
        </div>

        <button className={styles.button} onClick={onRestart}>
          Play again
        </button>
      </div>

      {/* Words + Notebook card */}
      <WordStatusList
        title="All words · Add to Notebook"
        hint="Review this session's progress, then tap the words you want to save to your notebook."
        words={mockVocabulary}
        language={language}
        selectable
      />
    </div>
  );
}
