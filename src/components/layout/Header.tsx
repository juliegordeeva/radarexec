import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { primaryNav } from '@/content/navigation';
import { buildMailto } from '@/content/emailCta';
import { ui } from '@/content/ui';
import { LOCALES, localizedTo, stripLocale, useLocale, type Locale } from '@/i18n';
import { Button } from '@/components/ui/Button';
import { cn, scrollToSection } from '@/lib/utils';

function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const { pathname, hash } = useLocation();
  const basePath = stripLocale(pathname);

  return (
    <div
      className={cn('flex items-center gap-2 font-sans text-sm', className)}
      role="group"
      aria-label={ui[locale].languageSwitchAria}
    >
      {LOCALES.map((code: Locale, i) => (
        <span key={code} className="flex items-center gap-2">
          {i > 0 && <span className="text-line">/</span>}
          <Link
            to={{ pathname: localizedTo(basePath, code), hash }}
            aria-current={code === locale ? 'true' : undefined}
            className={cn(
              'min-h-[44px] inline-flex items-center px-1 transition-colors duration-hover',
              code === locale ? 'text-accent font-semibold' : 'text-ink-secondary hover:text-accent',
            )}
          >
            {code.toUpperCase()}
          </Link>
        </span>
      ))}
    </div>
  );
}

function HeaderNavItem({
  to,
  label,
  className,
  linkRef,
}: {
  to: string;
  label: string;
  className: string;
  linkRef?: React.Ref<HTMLAnchorElement>;
}) {
  const locale = useLocale();
  const hashIndex = to.indexOf('#');
  const hasHash = hashIndex >= 0;
  const hash = hasHash ? to.slice(hashIndex) : '';
  const pathOnly = hasHash ? to.slice(0, hashIndex) || '/' : to;

  if (hasHash && (pathOnly === '/' || pathOnly === '')) {
    return (
      <a
        ref={linkRef}
        href={hash}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          if (window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
            scrollToSection(hash);
          } else {
            window.location.assign(`/${hash}`);
          }
        }}
      >
        {label}
      </a>
    );
  }

  return (
    <NavLink
      ref={linkRef}
      to={localizedTo(to, locale)}
      end={to === '/'}
      className={({ isActive }) => cn(className, isActive && 'text-accent')}
    >
      {label}
    </NavLink>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const location = useLocation();
  const locale = useLocale();
  const t = ui[locale];
  const nav = primaryNav[locale];
  const brandMain = locale === 'ru' ? 'РАДАР' : 'RADAR';

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;

    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const desktopClass =
    'inline-flex min-h-[44px] items-center font-sans text-sm text-ink transition-colors duration-hover hover:text-accent';
  const mobileClass =
    'min-h-[44px] py-2 text-left font-sans text-base text-ink';

  const navAriaLabel = locale === 'ru' ? 'Основная навигация' : 'Main navigation';

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/95 text-ink backdrop-blur-sm">
        <div className="mx-auto flex max-w-content items-center justify-between px-5 py-3 md:px-8 xl:px-12">
          <Link
            to={localizedTo('/', locale)}
            className="inline-flex items-baseline gap-2 font-display text-[1.4rem] font-bold leading-none text-ink md:text-[1.55rem]"
            aria-label={locale === 'ru' ? 'РАДАР EXECUTIVE, главная' : 'RADAR EXECUTIVE, home'}
          >
            {brandMain}{' '}
            <small className="font-sans text-[0.7rem] font-semibold tracking-[0.12em]">EXECUTIVE</small>
          </Link>

          <nav aria-label={navAriaLabel} className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {nav.map((item) => (
              <HeaderNavItem key={item.to} to={item.to} label={item.label} className={desktopClass} />
            ))}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <LanguageSwitcher />
            <Button variant="primary" theme="light" href={buildMailto(locale, 'general')}>
              {t.headerCta}
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="min-h-[44px] font-sans text-sm text-ink lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? (locale === 'ru' ? 'Закрыть' : 'Close') : locale === 'ru' ? 'Меню' : 'Menu'}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[57px] z-40 flex flex-col gap-2 overflow-y-auto border-t border-line bg-paper px-8 py-10 text-ink lg:hidden"
        >
          {nav.map((item, i) => (
            <HeaderNavItem
              key={item.to}
              to={item.to}
              label={item.label}
              className={mobileClass}
              linkRef={i === 0 ? firstLinkRef : undefined}
            />
          ))}
          <LanguageSwitcher className="mt-4 py-2" />
          <Button
            variant="primary"
            theme="light"
            href={buildMailto(locale, 'general')}
            fullWidth
            className="mt-2"
          >
            {t.headerCta}
          </Button>
        </div>
      )}
    </>
  );
}
