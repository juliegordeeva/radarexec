import { Link } from 'react-router-dom';
import { footerContent } from '@/content/footer';
import { localizedTo, useLocale } from '@/i18n';
import { ThinLine } from '@/components/ui/ThinLine';
import { Container } from '@/components/ui/Container';

const linkClass =
  'inline-flex min-h-[44px] items-center font-sans text-sm text-ink-secondary transition-colors duration-hover hover:text-accent';

function FooterLink({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  const locale = useLocale();

  if (external) {
    const isHttp = href.startsWith('http');
    return (
      <a
        href={href}
        className={linkClass}
        {...(isHttp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {label}
      </a>
    );
  }

  return (
    <Link to={localizedTo(href, locale)} className={linkClass}>
      {label}
    </Link>
  );
}

export function Footer() {
  const content = footerContent[useLocale()];

  return (
    <footer className="border-t border-line bg-paper text-ink">
      <Container className="py-section-y-sm md:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-xl font-medium">{content.brand}</p>
            <p className="mt-4 max-w-xs font-sans text-body-mobile text-ink-secondary leading-relaxed">
              {content.description}
            </p>
          </div>

          {content.columns.map((column) => (
            <div key={column.title}>
              <p className="mb-3 font-sans text-sm font-semibold text-ink">{column.title}</p>
              <ul className="space-y-1">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href} label={link.label} external={link.external} />
                  </li>
                ))}
              </ul>
              {column.title === (content.columns[2]?.title ?? '') && (
                <p className="mt-3 font-sans text-sm text-ink-secondary">{content.sla}</p>
              )}
            </div>
          ))}
        </div>

        <ThinLine className="my-8" />

        <div className="flex flex-col gap-2 font-sans text-sm text-ink-secondary md:flex-row md:justify-between">
          <span>
            ©{' '}
            <span className="whitespace-nowrap">{content.brand}</span>
          </span>
          {content.legal && <span>{content.legal}</span>}
        </div>
      </Container>
    </footer>
  );
}
