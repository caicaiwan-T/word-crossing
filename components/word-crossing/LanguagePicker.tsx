"use client";
import type { Language } from "@/types/word-crossing";
import { LANGUAGES, LANGUAGE_LABEL } from "@/lib/word-crossing/language";
import styles from "./LanguagePicker.module.css";

interface Props {
  value: Language;
  onChange: (l: Language) => void;
  label?: string;
}

export function LanguagePicker({ value, onChange, label }: Props) {
  return (
    <div className={styles.root}>
      {label && <div className={styles.label}>{label}</div>}
      <div
        className={styles.options}
        role="radiogroup"
        aria-label="Native language"
      >
        {LANGUAGES.map((l) => {
          const { name, nativeName, flag } = LANGUAGE_LABEL[l];
          const selected = l === value;
          return (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={name}
              className={`${styles.option} ${selected ? styles.selected : ""}`}
              onClick={() => onChange(l)}
              title={name}
            >
              <span className={styles.flag} aria-hidden>
                {flag}
              </span>
              <span className={styles.name}>{nativeName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
