import { useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';

export default function CopyButton({ text }: { text: string }) {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  return (
    <button
      className="btn !px-3 !py-1"
      aria-live="polite"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500); } catch { /* ignore */ }
      }}
    >{done ? t('copied') : t('copy')}</button>
  );
}
