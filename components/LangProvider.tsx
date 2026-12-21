"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { dictionaries, type Dict, type Lang } from "@/lib/i18n";

type Ctx = { lang: Lang; t: Dict; toggle: () => void };

const LangContext = createContext<Ctx>({
  lang: "en",
  t: dictionaries.en,
  toggle: () => {},
});

export const useLang = () => useContext(LangContext);

export default function LangProvider({ children }: { children: React.ReactNode }) {
  // English is the default; a saved choice or ?lang=si overrides it after mount.
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("lang");
      const saved = localStorage.getItem("lang");
      const pick = fromUrl ?? saved;
      if (pick === "si" || pick === "en") setLang(pick);
    } catch {
      // storage unavailable; stay on English
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === "en" ? "si" : "en";
      try {
        localStorage.setItem("lang", next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return (
    <LangContext.Provider value={{ lang, t: dictionaries[lang], toggle }}>
      {children}
    </LangContext.Provider>
  );
}
