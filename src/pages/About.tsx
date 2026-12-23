import { useI18n } from '../i18n/I18nProvider';
import { profile } from '../data/profile';
import { H2, PageTitle } from '../components/ui';

export default function About() {
  const { t, l } = useI18n();
  return (
    <>
      <PageTitle>{t('nav.about')}</PageTitle>
      <p className="max-w-2xl text-lg">{l(profile.background)}</p>

      <H2>{t('about.philosophy')}</H2>
      <ul className="list-disc space-y-2 ps-6 text-muted">
        {profile.philosophy.map((p, i) => <li key={i}>{l(p)}</li>)}
      </ul>

      <H2>{t('about.education')}</H2>
      <ul className="space-y-3">
        {profile.education.map((e, i) => (
          <li key={i} className="card flex flex-wrap items-baseline justify-between gap-2 p-4">
            <div>
              <div className="font-medium">{l(e.title)}</div>
              <div className="text-sm text-muted">{l(e.place)}</div>
            </div>
            <span className="text-sm tabular-nums text-muted" dir="ltr">{e.years}</span>
          </li>
        ))}
      </ul>

      <H2>{t('about.facts')}</H2>
      <dl className="card divide-y divide-line">
        {profile.facts.map((f, i) => (
          <div key={i} className="flex justify-between gap-4 px-4 py-3">
            <dt className="text-muted">{l(f.k)}</dt>
            <dd>{l(f.v)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
