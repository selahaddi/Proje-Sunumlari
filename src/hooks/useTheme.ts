import { useSyncExternalStore } from 'react';
import { writeStored } from './storage';

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const isDark = () => document.documentElement.classList.contains('dark');

function toggle() {
  const next = !isDark();
  document.documentElement.classList.toggle('dark', next);
  writeStored('theme', next ? 'dark' : 'light');
  listeners.forEach((listener) => listener());
}

/** Başlangıç sınıfını index.html içindeki betik ayarlar; `theme` anahtarı ai-bulten.html ile ortaktır. */
export function useTheme() {
  return { dark: useSyncExternalStore(subscribe, isDark), toggle };
}
