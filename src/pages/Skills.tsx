import { useI18n } from '../i18n/I18nProvider';
import { skillGroups } from '../data/skills';
import { H2, PageTitle } from '../components/ui';

export default function Skills() {
  const { t, l, num } = useI18n();
  return (
    <>
      <PageTitle>{t('nav.skills')}</PageTitle>
      {skillGroups.map((g, gi) => (
        <section key={gi}>
          <H2>{l(g.title)}</H2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {g.items.map((s) => (
              <li key={s.name} className="card flex items-center justify-between gap-3 px-4 py-3">
                <span dir="ltr">{s.name}</span>
                <span className="flex items-center gap-1" role="img" aria-label={`${num(s.level)} / ${num(5)}`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className={`h-2 w-2 rounded-full ${n <= s.level ? 'bg-accent' : 'bg-line'}`} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
