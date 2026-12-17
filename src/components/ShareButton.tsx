import { useState } from 'react';
import { useT } from '../i18n/useT';

export function ShareButton() {
  const t = useT();
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="share"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
        } catch {
          // ignore; still show feedback
        }
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1400);
      }}
    >
      {copied ? t('share.copied') : t('share.copy')}
    </button>
  );
}
