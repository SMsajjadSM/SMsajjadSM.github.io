import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import { articles } from '../data/articles';
import { readingMinutes } from '../lib/markdown';
import { PageTitle, Tags } from '../components/ui';

export default function Articles() {
  const { t, l, lang, num } = useI18n();
  const [q, setQ] = useState('');
  const [tag, setTag] = useState<string | null>(null);
  const allTags = useMemo(() => [...new Set(articles.flatMap((a) => a.tags))].sort(), []);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return [...articles]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((a) => (!tag || a.tags.includes(tag)))
      .filter((a) => !needle || [l(a.title), l(a.summary), a.tags.join(' ')].join(' ').toLowerCase().includes(needle));
  }, [q, tag, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <PageTitle>{t('nav.articles')}</PageTitle>
      <input
        type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('articles.search')}
        aria-label={t('articles.search')}
        className="w-full rounded-md border border-line bg-card px-4 py-2 outline-none focus:border-accent"
      />
      <div className="my-4 flex flex-wrap gap-2">
        {[null, ...allTags].map((x) => (
          <button key={x ?? 'all'} onClick={() => setTag(x)} aria-pressed={tag === x}
            className={`chip cursor-pointer ${tag === x ? '!border-accent !text-accent' : 'hover:text-fg'}`}>
            {x ?? t('articles.all')}
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="py-8 text-muted">{t('articles.empty')}</p>}
      <ul className="space-y-4">
        {list.map((a) => (
          <li key={a.slug}>
            <Link to={`/articles/${a.slug}`} className="card block p-5 hover:border-accent">
              <h2 className="text-lg font-semibold">{l(a.title)}</h2>
              <p className="mb-3 mt-1 text-muted">{l(a.summary)}</p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Tags tags={a.tags} />
                <span className="text-sm tabular-nums text-muted">
                  {new Date(a.date).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', { dateStyle: 'medium' })}
                  {' · '}{num(readingMinutes(l(a.body)))} {t('articles.minRead')}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
