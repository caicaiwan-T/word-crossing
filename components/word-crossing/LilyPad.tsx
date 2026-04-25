"use client";
import type { ReactNode, RefObject } from "react";
import styles from "./LilyPad.module.css";

interface Props {
  display: string;
  isDone: boolean;
  padRef?: RefObject<HTMLDivElement | null>;
  children?: ReactNode;
  highlightLen?: number;
  isActive?: boolean;
  subDisplay?: string;
  isFrogHere?: boolean;
}

export function LilyPad({
  display,
  isDone,
  padRef,
  children,
  highlightLen = 0,
  isActive = false,
  subDisplay,
  isFrogHere = false,
}: Props) {
  const classes = [styles.pad];
  if (isDone) classes.push(styles.done);
  else classes.push(styles.dim);
  if (isActive) classes.push(styles.active);
  if (isFrogHere) classes.push(styles.frogHere);

  const n = Math.min(highlightLen, display.length);
  const textNode =
    n > 0 ? (
      <>
        <span className={styles.match}>{display.slice(0, n)}</span>
        {display.slice(n)}
      </>
    ) : (
      display
    );

  return (
    <div className={classes.join(" ")} ref={padRef}>
      <svg
        className={styles.shape}
        viewBox="0 0 120 74"
        preserveAspectRatio="none"
        aria-hidden
      >
        {/* Flat offset shadow (behind main pad) */}
        <path
          d="M 60 38 L 112 31 A 52 30 0 1 0 112 45 Z"
          fill="var(--pad-shadow)"
        />

        {/* Flat pad body with a notch on the right */}
        <path
          d="M 60 35 L 112 28 A 52 30 0 1 0 112 42 Z"
          fill="var(--pad-light)"
        />

        {/* Veins — subtle, so they don't compete with text */}
        <g
          stroke="var(--pad-vein)"
          strokeWidth="0.9"
          fill="none"
          strokeLinecap="round"
          opacity="0.35"
        >
          <path d="M60 35 L100 15" />
          <path d="M60 35 L74 8" />
          <path d="M60 35 L46 8" />
          <path d="M60 35 L18 15" />
          <path d="M60 35 L9 34" />
          <path d="M60 35 L18 55" />
          <path d="M60 35 L46 62" />
          <path d="M60 35 L74 62" />
          <path d="M60 35 L100 55" />
        </g>
      </svg>
      <div className={`${styles.text} ${subDisplay ? styles.twoLine : ""}`}>
        <span>{textNode}</span>
        {subDisplay && <span className={styles.sub}>{subDisplay}</span>}
      </div>
      {children}
    </div>
  );
}
