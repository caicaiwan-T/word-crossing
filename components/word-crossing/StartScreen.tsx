"use client";
import { useEnterKey } from "@/hooks/useEnterKey";
import styles from "./StartScreen.module.css";

export function StartScreen({ onStart }: { onStart: () => void }) {
  useEnterKey(onStart);
  return (
    <div className={styles.root}>
      <div className={styles.card}>
        <div className={styles.eyebrow}>Word Crossing</div>
        <h1 className={styles.title}>Help the frog cross the river!</h1>
        <p className={styles.subtitle}>
          Spell the words to hop from lily pad to lily pad. Three rounds, about
          4 minutes.
        </p>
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
              <strong>From Chinese meaning.</strong> No English hint.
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
