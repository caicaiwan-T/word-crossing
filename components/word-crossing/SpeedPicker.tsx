"use client";
import { SPEED_LABEL, type Speed } from "@/stores/wordCrossingStore";
import styles from "./SpeedPicker.module.css";

interface Props {
  value: Speed;
  onChange: (s: Speed) => void;
}

const ORDER: Speed[] = ["silent", "slow", "normal", "fast"];

export function SpeedPicker({ value, onChange }: Props) {
  return (
    <div className={styles.root} role="radiogroup" aria-label="River speed">
      {ORDER.map((s) => {
        const { short, name } = SPEED_LABEL[s];
        const selected = s === value;
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={name}
            className={`${styles.option} ${selected ? styles.selected : ""}`}
            onClick={() => onChange(s)}
            title={name}
          >
            {short}
          </button>
        );
      })}
    </div>
  );
}
