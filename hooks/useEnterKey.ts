"use client";
import { useEffect, useRef } from "react";

export function useEnterKey(callback: () => void) {
  const stateRef = useRef(callback);

  useEffect(() => {
    stateRef.current = callback;
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        stateRef.current();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);
}
