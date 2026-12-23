import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { useTheme } from '../theme/ThemeProvider';
import { profile } from '../data/profile';
import type { StrKey } from '../i18n/strings';

const links: { to: string; k: StrKey }[] = [
  { to: '/', k: 'nav.home' }, { to: '/about', k: 'nav.about' }, { to: '/skills', k: 'nav.skills' },
  { to: '/work', k: 'nav.work' }, { to: '/articles', k: 'nav.articles' }, { to: '/contact', k: 'nav.contact' },
];

export default function Layout() {
  const { t, l, toggleLang } = useI18n();
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  // Scroll to top and close the mobile menu on navigation.
  useEffect(() => { window.scrollTo(0, 0); setOpen(false); }, [pathname]);
  // Close with Escape; close if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = matchMedia('(min-width: 768px)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => { window.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq); };
  }, []);

  const desktop = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap rounded-md px-2.5 py-1 ${isActive ? 'bg-accent/10 text-accent' : 'text-muted hover:text-fg'}`;
  const mobile = ({ isActive }: { isActive: boolean }) =>
    `block rounded-md px-3 py-2.5 ${isActive ? 'bg-accent/10 text-accent' : 'text-fg hover:bg-line/40'}`;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-3">
          <NavLink to="/" className="truncate font-bold">{l(profile.name)}</NavLink>

          <nav className="hidden gap-1 text-sm md:flex" aria-label="Main">
            {links.map((x) => (
              <NavLink key={x.to} to={x.to} end={x.to === '/'} className={desktop}>{t(x.k)}</NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button onClick={toggleLang} className="btn !px-3 !py-1" aria-label="Switch language">{t('lang.toggle')}</button>
            <button onClick={toggle} className="btn !px-3 !py-1" aria-label={t('theme.toggle')} title={t('theme.toggle')}>
              {theme === 'dark' ? '☀' : '☾'}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="btn !px-2.5 !py-1.5 md:hidden"
              aria-label={t('menu.toggle')} aria-expanded={open} aria-controls="mobile-nav"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M3 5h12M3 9h12M3 13h12" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-bg md:hidden">
            <ul className="mx-auto max-w-4xl px-3 py-2">
              {links.map((x) => (
                <li key={x.to}><NavLink to={x.to} end={x.to === '/'} className={mobile}>{t(x.k)}</NavLink></li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main key={pathname} className="page-enter mx-auto w-full max-w-4xl flex-1 px-5 py-12">
        <Outlet />
      </main>
      <footer className="border-t border-line py-6 text-center text-sm text-muted">
        © <span className="tabular-nums">{new Date().getFullYear()}</span> {l(profile.name)} · {t('footer.built')}
      </footer>
    </div>
  );
}
