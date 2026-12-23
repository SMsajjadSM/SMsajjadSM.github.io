import { useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';

export default function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setDone(true); setTimeout(() => setDone(false), 1500); } catch { /* ignore */ }
  };
  return (
    <div dir="ltr" className="card my-6 overflow-hidden text-left">
      <div className="flex items-center justify-between border-b border-line px-3 py-1.5 text-xs text-muted">
        <span className="font-mono">{lang || 'text'}</span>
        <button onClick={copy} className="rounded px-2 py-0.5 hover:text-accent" aria-live="polite">{done ? t('copied') : t('copy')}</button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed"><code>{code}</code></pre>
    </div>
  );
}
