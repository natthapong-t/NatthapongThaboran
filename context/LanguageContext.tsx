"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Language = "en" | "th";

const preferenceKey = "preferred_language";
const changeEvent = "portfolio:language";
let sessionLanguage: Language | undefined;

function readLanguage(): Language {
  if (sessionLanguage) return sessionLanguage;
  try {
    return localStorage.getItem(preferenceKey) === "th" ? "th" : "en";
  } catch {
    return "en";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

function setLanguage(language: Language) {
  try {
    localStorage.setItem(preferenceKey, language);
    sessionLanguage = undefined;
  } catch {
    // Switching languages still works when browser storage is unavailable.
    sessionLanguage = language;
  }
  window.dispatchEvent(new Event(changeEvent));
}

const LanguageContext = createContext<Language>("en");

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(subscribe, readLanguage, () => "en" as const);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  return { language: useContext(LanguageContext), setLanguage };
}
