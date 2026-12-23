import { useI18n } from '../i18n/I18nProvider';
import { profile } from '../data/profile';
import CopyButton from '../components/CopyButton';
import { PageTitle } from '../components/ui';

export default function Contact() {
  const { t } = useI18n();
  const rows = [{ label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    ...profile.socials.map((s) => ({ label: s.label, value: s.url, href: s.url }))];
  return (
    <>
      <PageTitle>{t('nav.contact')}</PageTitle>
      <p className="mb-6 text-muted">{t('contact.intro')}</p>
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.label} className="card flex items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <div className="text-sm text-muted">{r.label}</div>
              <a href={r.href} target={r.label === 'Email' ? undefined : '_blank'} rel="noreferrer"
                className="block truncate text-accent underline underline-offset-4" dir="ltr">{r.value}</a>
            </div>
            <CopyButton text={r.value} />
          </li>
        ))}
      </ul>
    </>
  );
}
