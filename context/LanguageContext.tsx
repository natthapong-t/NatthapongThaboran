"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { Language } from "@/lib/types";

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
    if (language !== readLanguage()) return;

    // Restoring Thai changes line breaks above an anchor that the browser
    // originally positioned against the server-rendered English page.
    const hash = window.location.hash;
    const section = document.getElementById(hash.slice(1));
    if (!section?.matches("section")) return;

    let active = true;
    const frame = requestAnimationFrame(async () => {
      await document.fonts.ready;
      if (!active || window.location.hash !== hash) return;
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      const distance = section.getBoundingClientRect().top - offset;
      // Leave the scroll position alone if the reader has moved on.
      if (Math.abs(distance) <= 2 * offset) section.scrollIntoView({ behavior: "instant" });
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  return { language: useContext(LanguageContext), setLanguage };
}
