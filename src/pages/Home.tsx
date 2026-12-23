import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { articles } from '../data/articles';
import { H2, Tags } from '../components/ui';

export default function Home() {
  const { t, l, num, lang } = useI18n();
  const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2);
  return (
    <>
      <p className="text-muted">{l(profile.role)}</p>
      <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{l(profile.headline)}</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">{l(profile.summary)}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/work" className="btn btn-primary">{t('home.cta.work')}</Link>
        <Link to="/articles" className="btn">{t('home.cta.articles')}</Link>
      </div>

      <H2>{t('home.highlights')}</H2>
      <dl className="grid gap-4 sm:grid-cols-3">
        {profile.highlights.map((h, i) => (
          <div key={i} className="card p-4">
            <dt className="text-3xl font-bold tabular-nums text-accent">{num(h.value)}</dt>
            <dd className="mt-1 text-sm text-muted">{l(h.label)}</dd>
          </div>
        ))}
      </dl>

      <H2>{t('home.featured')}</H2>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.filter((p) => p.featured).map((p) => (
          <Link key={p.id} to="/work" className="card block p-4 hover:border-accent">
            <h3 className="font-semibold">{l(p.title)}</h3>
            <p className="mb-3 mt-1 text-sm text-muted">{l(p.summary)}</p>
            <Tags tags={p.tags} />
          </Link>
        ))}
      </div>

      <H2>{t('home.latest')}</H2>
      <ul className="divide-y divide-line border-y border-line">
        {latest.map((a) => (
          <li key={a.slug}>
            <Link to={`/articles/${a.slug}`} className="flex items-baseline justify-between gap-4 py-3 hover:text-accent">
              <span>{l(a.title)}</span>
              <time className="shrink-0 text-sm tabular-nums text-muted" dateTime={a.date}>
                {new Date(a.date).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'short' })}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
