"use client";
import type { Language } from "@/types/word-crossing";
import { useEnterKey } from "@/hooks/useEnterKey";
import { LANGUAGE_LABEL } from "@/lib/word-crossing/language";
import { LanguagePicker } from "./LanguagePicker";
import styles from "./StartScreen.module.css";

interface Props {
  onStart: () => void;
  language: Language;
  onLanguageChange: (l: Language) => void;
}

export function StartScreen({ onStart, language, onLanguageChange }: Props) {
  useEnterKey(onStart);
  const langName = LANGUAGE_LABEL[language].name;
  return (
    <div className={styles.root}>
      <div className={styles.card}>
        <div className={styles.eyebrow}>Word Crossing</div>
        <h1 className={styles.title}>Help the frog cross the river!</h1>
        <p className={styles.subtitle}>
          Spell the words to hop from lily pad to lily pad. Three rounds, about
          4 minutes.
        </p>
        <LanguagePicker
          value={language}
          onChange={onLanguageChange}
          label="Your language (meanings shown in)"
        />
        <div className={styles.rounds}>
          <div className={styles.round}>
            <span className={styles.roundNum}>1</span>
            <span>
              <strong>Spell what you see.</strong> Full words on the pads.
            </span>
          </div>
          <div className={styles.round}>
            <span className={styles.roundNum}>2</span>
            <span>
              <strong>Fill missing letters.</strong> Type the full word.
            </span>
          </div>
          <div className={styles.round}>
            <span className={styles.roundNum}>3</span>
            <span>
              <strong>From {langName} meaning.</strong> No English hint.
            </span>
          </div>
        </div>
        <button className={styles.button} onClick={onStart}>
          Start
        </button>
      </div>
    </div>
  );
}
