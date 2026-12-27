import { createContext, use, useEffect, useState, type ReactNode } from 'react';
import { profile } from '../data/profile';
import type { L10n, Lang } from '../data/types';
import { readStored, writeStored } from '../hooks/storage';

const STORAGE_KEY = 'portfolio_lang';

interface LangContextValue {
  lang: Lang;
  t: (text: L10n) => string;
  toggle: () => void;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (readStored(STORAGE_KEY) === 'en' ? 'en' : 'tr'));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = profile.documentTitle[lang];
  }, [lang]);

  const toggle = () => {
    const next = lang === 'tr' ? 'en' : 'tr';
    writeStored(STORAGE_KEY, next);
    setLang(next);
  };

  return <LangContext value={{ lang, t: (text) => text[lang], toggle }}>{children}</LangContext>;
}

export function useLang() {
  const value = use(LangContext);
  if (!value) throw new Error('useLang, LangProvider içinde kullanılmalı');
  return value;
}
