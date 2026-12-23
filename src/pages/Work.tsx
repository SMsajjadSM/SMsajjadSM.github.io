import { useI18n } from '../i18n/I18nProvider';
import { experience } from '../data/experience';
import { projects } from '../data/projects';
import { H2, PageTitle, Tags } from '../components/ui';

export default function Work() {
  const { t, l, num } = useI18n();
  const yr = (y: string) => y.replace(/\d/g, (d) => num(Number(d)));
  return (
    <>
      <PageTitle>{t('nav.work')}</PageTitle>
      <H2>{t('work.experience')}</H2>
      <ol className="border-s border-line">
        {experience.map((e, i) => (
          <li key={i} className="relative mb-8 ps-6">
            <span className="absolute -start-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">{l(e.role)} <span className="font-normal text-muted" dir="ltr">— {e.company}</span></h3>
              <span className="text-sm tabular-nums text-muted">{yr(e.start)} – {e.end ? yr(e.end) : t('work.present')}</span>
            </div>
            <p className="mt-1 text-muted">{l(e.summary)}</p>
            <ul className="mt-2 list-disc space-y-1 ps-5 text-sm">
              {e.outcomes.map((o, j) => <li key={j}>{l(o)}</li>)}
            </ul>
          </li>
        ))}
      </ol>

      <H2>{t('work.projects')}</H2>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <article key={p.id} className="card flex flex-col p-4">
            <h3 className="font-semibold">{l(p.title)}</h3>
            <p className="mt-1 text-sm text-muted">{l(p.summary)}</p>
            <ul className="my-3 list-disc space-y-1 ps-5 text-sm">
              {p.outcomes.map((o, j) => <li key={j}>{l(o)}</li>)}
            </ul>
            <div className="mt-auto space-y-3">
              <Tags tags={p.tags} />
              <div className="flex gap-3 text-sm">
                {p.links.map((x) => (
                  <a key={x.url} href={x.url} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4" dir="ltr">{x.label}</a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
