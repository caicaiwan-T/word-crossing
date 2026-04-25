"use client";
import type { FrogState } from "@/types/word-crossing";
import styles from "./Frog.module.css";

export function Frog({
  state,
  variant,
}: {
  state: FrogState;
  variant?: "shore";
}) {
  return (
    <div
      className={`${styles.frog} ${styles[state] ?? ""} ${variant === "shore" ? styles.onShore : ""}`}
    >
      <svg
        className={styles.svg}
        viewBox="0 0 48 48"
        aria-label="frog"
        role="img"
      >
        {/* ground shadow */}
        <ellipse cx="24" cy="43" rx="13" ry="2" fill="rgba(0,0,0,0.22)" />

        {/* back legs */}
        <ellipse cx="9" cy="33" rx="6" ry="4.5" fill="#9fe04b" />
        <ellipse cx="39" cy="33" rx="6" ry="4.5" fill="#9fe04b" />

        {/* body */}
        <ellipse cx="24" cy="28" rx="15" ry="13" fill="#6bc73a" />

        {/* belly */}
        <ellipse cx="24" cy="33" rx="8.5" ry="5.5" fill="#e9f3c9" />

        {/* eye bumps */}
        <circle cx="16" cy="14.5" r="6.5" fill="#6bc73a" />
        <circle cx="32" cy="14.5" r="6.5" fill="#6bc73a" />

        {/* eye whites */}
        <circle cx="16" cy="14" r="4.5" fill="#ffffff" />
        <circle cx="32" cy="14" r="4.5" fill="#ffffff" />

        {/* pupils */}
        <circle cx="16" cy="14.5" r="2.2" fill="#1f2a1a" />
        <circle cx="32" cy="14.5" r="2.2" fill="#1f2a1a" />

        {/* mouth */}
        <path
          d="M 20 27 Q 24 30 28 27"
          stroke="#2e5c1a"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
