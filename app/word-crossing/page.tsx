"use client";
import { SPEED_MULTIPLIER, useWordCrossing } from "@/stores/wordCrossingStore";
import { StartScreen } from "@/components/word-crossing/StartScreen";
import { River } from "@/components/word-crossing/River";
import { InputArea } from "@/components/word-crossing/InputArea";
import { RoundComplete } from "@/components/word-crossing/RoundComplete";
import { FinalScreen } from "@/components/word-crossing/FinalScreen";
import { SpeedPicker } from "@/components/word-crossing/SpeedPicker";
import { goalWord, mockVocabulary } from "@/data/mock-vocabulary";
import type { VocabItem } from "@/types/word-crossing";
import styles from "./page.module.css";

const wordsById = Object.fromEntries(mockVocabulary.map((w) => [w.id, w]));

export default function WordCrossingPage() {
  const state = useWordCrossing();

  let rowWords: VocabItem[] = [];
  if (state.status === "playing" && state.board) {
    if (state.step >= 3) {
      rowWords = [goalWord];
    } else {
      const doneSet = new Set(state.donePadIds);
      rowWords = state.board.pads
        .filter((p) => p.row === state.step && !doneSet.has(p.id))
        .map((p) => wordsById[p.wordId])
        .filter((w): w is VocabItem => !!w);
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <div className={styles.brandMark} aria-hidden />
          <div className={styles.brandLabel}>Word Crossing</div>
          <div className={styles.headerSpacer} />
          <SpeedPicker
            value={state.speed}
            onChange={(s) => state.setSpeed(s)}
          />
          {state.status === "playing" && state.board && (
            <div className={styles.roundBadge}>
              Round {state.round} · Step {Math.min(state.step, 3)}/3
            </div>
          )}
        </header>

        {state.status === "start" && (
          <StartScreen
            onStart={() => state.startGame()}
            language={state.language}
            onLanguageChange={(l) => state.setLanguage(l)}
          />
        )}

        {state.status === "playing" && state.board && (
          <div className={styles.playArea}>
            <River
              board={state.board}
              round={state.round}
              language={state.language}
              donePadIds={state.donePadIds}
              frogPadId={state.frogPadId}
              frogState={state.frogState}
              goalActive={state.step >= 3}
              scrollMultiplier={SPEED_MULTIPLIER[state.speed]}
              scrollPaused={state.speed === "silent"}
              peeking={state.peeking}
              input={state.input}
              step={state.step}
              onPadOffscreen={() => state.padDriftedOff()}
            />
            <InputArea
              round={state.round}
              language={state.language}
              step={state.step}
              input={state.input}
              feedback={state.feedback}
              attempts={state.attempts}
              rowWords={rowWords}
              onInput={(v) => state.setInput(v)}
              onSubmit={() => state.submit()}
              disabled={state.frogState !== "idle"}
              peeking={state.peeking}
              onPeek={() => state.peek()}
            />
          </div>
        )}

        {state.status === "round-complete" && (
          <RoundComplete
            round={state.round}
            language={state.language}
            onNext={() => state.nextRound()}
          />
        )}

        {state.status === "final" && (
          <FinalScreen
            onRestart={() => state.startGame()}
            elapsedMs={state.lastElapsedMs}
            language={state.language}
          />
        )}
      </div>
    </main>
  );
}
