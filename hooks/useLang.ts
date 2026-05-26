"use client";

import { useCallback, useEffect, useState } from "react";
import { content, type Content, type Lang } from "@/lib/content";
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  langCookieValue,
} from "@/lib/lang";

function persistLang(next: Lang) {
  localStorage.setItem(LANG_STORAGE_KEY, next);
  document.cookie = langCookieValue(next);
}

export function useLang(initialLang: Lang = DEFAULT_LANG) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  // Sync localStorage with cookie/SSR lang — external store only, no setState.
  useEffect(() => {
    if (localStorage.getItem(LANG_STORAGE_KEY) !== lang) {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    persistLang(next);
  }, []);

  const t: Content = content[lang];

  return { lang, setLang, t };
}
