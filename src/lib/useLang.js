import { useMemo } from "react";
import { translations, detectLang } from "./i18n";

export function useLang() {
  const lang = useMemo(() => detectLang(), []);
  const t = translations[lang];
  return { t, lang };
}