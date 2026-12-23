import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { L, Lang } from '../types';
import { strings, type StrKey } from './strings';

type Ctx = {
  lang: Lang; dir: 'rtl' | 'ltr';
  setLang: (l: Lang) => void; toggleLang: () => void;
  t: (k: StrKey) => string; l: (v: L) => string;
  num: (n: number) => string;
};
const C = createContext<Ctx>(null!);

function initial(): Lang {
  try {
    const s = localStorage.getItem('lang');
    if (s === 'fa' || s === 'en') return s;
  } catch { /* ignore */ }
  return navigator.language?.toLowerCase().startsWith('fa') ? 'fa' : 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  const dir = lang === 'fa' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem('lang', l); } catch { /* ignore */ }
  }, []);

  const value = useMemo<Ctx>(() => ({
    lang, dir, setLang,
    toggleLang: () => setLang(lang === 'fa' ? 'en' : 'fa'),
    t: (k) => strings[k][lang],
    l: (v) => v[lang],
    num: (n) => n.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US', { useGrouping: false }),
  }), [lang, dir, setLang]);

  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useI18n = () => useContext(C);
