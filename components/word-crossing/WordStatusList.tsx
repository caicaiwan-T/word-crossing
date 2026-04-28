"use client";
import { useState } from "react";
import type { Language, VocabItem } from "@/types/word-crossing";
import { mockProgressFor, STATUS_LABEL } from "@/lib/word-crossing/wordStatus";
import { meaningOf } from "@/lib/word-crossing/language";
import styles from "./WordStatusList.module.css";

interface Props {
  title: string;
  words: VocabItem[];
  language: Language;
  selectable?: boolean;
  hint?: string;
}

export function WordStatusList({ title, words, language, selectable, hint }: Props) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [added, setAdded] = useState(false);

  const rows = words.map((w) => ({ ...w, ...mockProgressFor(w.id) }));
  const strongCount = rows.filter((r) => r.status === "strong").length;
  const weakCount = rows.length - strongCount;

  function toggle(id: string) {
    if (added) return;
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function handleAdd() {
    if (selected.size === 0) return;
    setAdded(true);
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.summary}>
          <span className={`${styles.summaryPill} ${styles.strong}`}>
            {strongCount} Strong
          </span>
          <span className={`${styles.summaryPill} ${styles.weak}`}>
            {weakCount} Weak
          </span>
        </div>
      </div>
      {hint && <p className={styles.hint}>{hint}</p>}
      <ul className={styles.list}>
        {rows.map((r) => {
          const isSelected = selected.has(r.id);
          const rowCls = [
            styles.row,
            styles[r.status],
            selectable ? styles.selectable : "",
            isSelected ? styles.selected : "",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <li
              key={r.id}
              className={rowCls}
              onClick={selectable ? () => toggle(r.id) : undefined}
              role={selectable ? "button" : undefined}
              aria-pressed={selectable ? isSelected : undefined}
            >
              {selectable && (
                <span
                  className={`${styles.check} ${isSelected ? styles.checked : ""}`}
                  aria-hidden
                >
                  {isSelected ? "✓" : ""}
                </span>
              )}
              <span className={styles.dot} aria-hidden />
              <div className={styles.wordBlock}>
                <span className={styles.word}>{r.word}</span>
                <span className={styles.chinese}>{meaningOf(r, language)}</span>
              </div>
              <span className={styles.meta}>
                {r.attempts > 0 ? `typed ${r.attempts}×` : "not typed yet"}
              </span>
              <span className={`${styles.badge} ${styles[r.status]}`}>
                {STATUS_LABEL[r.status]}
              </span>
            </li>
          );
        })}
      </ul>
      {selectable && (
        <button
          className={styles.addButton}
          onClick={handleAdd}
          disabled={selected.size === 0 || added}
        >
          {added
            ? `Added ${selected.size} word${selected.size > 1 ? "s" : ""} ✓`
            : selected.size > 0
              ? `Add ${selected.size} word${selected.size > 1 ? "s" : ""} to Notebook`
              : "Tap words to add to Notebook"}
        </button>
      )}
    </div>
  );
}
