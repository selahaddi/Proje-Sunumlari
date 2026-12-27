import { useState } from 'react';
import { writeStored } from './storage';

/** Başlangıç sınıfını index.html içindeki betik ayarlar; `theme` anahtarı ai-bulten.html ile ortaktır. */
export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    writeStored('theme', next ? 'dark' : 'light');
    setDark(next);
  };

  return { dark, toggle };
}
