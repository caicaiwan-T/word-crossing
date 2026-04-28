import type { Language, VocabItem } from "@/types/word-crossing";

export const LANGUAGES: Language[] = ["chinese", "german", "french"];

export const LANGUAGE_LABEL: Record<
  Language,
  { name: string; nativeName: string; flag: string; promptToken: string }
> = {
  chinese: { name: "Chinese", nativeName: "中文", flag: "🇨🇳", promptToken: "中文" },
  german: { name: "German", nativeName: "Deutsch", flag: "🇩🇪", promptToken: "German" },
  french: { name: "French", nativeName: "Français", flag: "🇫🇷", promptToken: "French" },
};

export function meaningOf(word: VocabItem, language: Language): string {
  return word.translations[language];
}
