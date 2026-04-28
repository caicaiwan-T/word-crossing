"use client";
import type { Language, RoundNumber } from "@/types/word-crossing";
import { useEnterKey } from "@/hooks/useEnterKey";
import { wordGroups } from "@/data/mock-vocabulary";
import { LANGUAGE_LABEL } from "@/lib/word-crossing/language";
import { WordStatusList } from "./WordStatusList";
import styles from "./RoundComplete.module.css";

interface Props {
  round: RoundNumber;
  language: Language;
  onNext: () => void;
}

function buildCopy(
  language: Language,
): Record<RoundNumber, { title: string; subtitle: string; cta: string }> {
  const langName = LANGUAGE_LABEL[language].name;
  return {
    1: {
      title: "Round 1 Complete",
      subtitle: "You spelled every word you saw. Ready for a trickier pond?",
      cta: "Continue",
    },
    2: {
      title: "Round 2 Complete",
      subtitle: "Filling in missing letters like a pro. One more pond to cross!",
      cta: "Continue",
    },
    3: {
      title: "Round 3 Complete",
      subtitle: `You translated ${langName} into English all the way across.`,
      cta: "See result",
    },
  };
}

export function RoundComplete({ round, language, onNext }: Props) {
  useEnterKey(onNext);
  const copy = buildCopy(language)[round];
  const roundWords = wordGroups[round - 1];
  return (
    <div className={styles.root}>
      <div className={styles.card}>
        <div className={styles.badge}>Nice hop!</div>
        <h2 className={styles.title}>{copy.title}</h2>
        <p className={styles.subtitle}>{copy.subtitle}</p>
        <button className={styles.button} onClick={onNext}>
          {copy.cta}
        </button>
      </div>
      <WordStatusList
        title={`Round ${round} words`}
        words={roundWords}
        language={language}
      />
    </div>
  );
}
