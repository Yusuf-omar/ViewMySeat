import { setLang, useLang, useT } from '../i18n/useT';

export function LangToggle() {
  const lang = useLang();
  const t = useT();
  return (
    <button
      className="lang-toggle"
      onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
      aria-label="Toggle language"
    >
      {t('lang.toggle')}
    </button>
  );
}
