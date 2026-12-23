import { Link, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { articles } from '../data/articles';
import { readingMinutes, renderMarkdown } from '../lib/markdown';
import { Tags } from '../components/ui';

export default function ArticlePage() {
  const { slug } = useParams();
  const { t, l, lang, num } = useI18n();
  const a = articles.find((x) => x.slug === slug);

  useEffect(() => {
    if (a) document.title = l(a.title);
    return () => { document.title = 'Portfolio'; };
  }, [a, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const back = (
    <Link to="/articles" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
      <span className="rtl:rotate-180" aria-hidden>←</span>{t('articles.back')}
    </Link>
  );
  if (!a) return <>{back}<p className="mt-6">{t('articles.notFound')}</p></>;

  return (
    <article className="mx-auto max-w-2xl text-lg leading-8">
      {back}
      <h1 className="mb-3 mt-6 text-3xl font-extrabold leading-tight sm:text-4xl">{l(a.title)}</h1>
      <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-muted">
        <span className="tabular-nums">
          {new Date(a.date).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', { dateStyle: 'long' })}
          {' · '}{num(readingMinutes(l(a.body)))} {t('articles.minRead')}
        </span>
        <Tags tags={a.tags} />
      </div>
      {renderMarkdown(l(a.body))}
    </article>
  );
}
