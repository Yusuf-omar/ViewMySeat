import { useSyncExternalStore } from 'react';
import en from './en.json';
import tr from './tr.json';

type Lang = 'en' | 'tr';
type Dict = typeof en;

const dicts: Record<Lang, Dict> = { en, tr };

const listeners = new Set<() => void>();
let current: Lang = detectInitial();

function detectInitial(): Lang {
  const url = new URL(window.location.href);
  const fromUrl = url.searchParams.get('lang');
  if (fromUrl === 'tr' || fromUrl === 'en') return fromUrl;
  const nav = navigator.language.toLowerCase();
  return nav.startsWith('tr') ? 'tr' : 'en';
}

export function setLang(next: Lang) {
  current = next;
  const url = new URL(window.location.href);
  url.searchParams.set('lang', next);
  window.history.replaceState({}, '', url);
  document.documentElement.lang = next;
  listeners.forEach((l) => l());
}

export function useLang(): Lang {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
    () => current,
  );
}

export function useT() {
  const lang = useLang();
  return (key: keyof Dict) => dicts[lang][key] ?? String(key);
}
