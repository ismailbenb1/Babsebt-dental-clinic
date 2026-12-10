import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { content, type Content, type Lang } from "@/data/content";

interface LangContextValue {
  lang: Lang;
  dir: "rtl" | "ltr";
  t: Content;
  toggle: () => void;
  /** Tailwind classes for display headings in the current language. */
  heading: string;
}

const STORAGE_KEY = "babsebt-lang";

const fallback: LangContextValue = {
  lang: "ar",
  dir: "rtl",
  t: content.ar,
  toggle: () => {},
  heading: "font-sans font-bold",
};

const LangContext = createContext<LangContextValue>(fallback);

function getInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "ar" || stored === "fr") return stored;
  } catch {
    /* storage unavailable */
  }
  return "ar";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const dir: "rtl" | "ltr" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    document.title = content[lang].meta.title;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang, dir]);

  const toggle = useCallback(() => setLang((l) => (l === "ar" ? "fr" : "ar")), []);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      dir,
      t: content[lang],
      toggle,
      heading: lang === "fr" ? "font-sans font-semibold tracking-tight" : "font-sans font-bold",
    }),
    [lang, dir, toggle],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  return useContext(LangContext);
}
