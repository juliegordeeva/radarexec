import { Link } from 'react-router-dom';
import {
  formatsContent,
  featuredFormatIds,
  featuredFormatOutcomes,
} from '@/content/formats';
import { homeServiceLinks, homeExampleLinks } from '@/content/homeExtras';
import { ui } from '@/content/ui';
import { servicePath } from '@/content/services';
import { useLocale, localizedTo } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';
import { trackEvent } from '@/lib/analytics';

export function FeaturedFormats() {
  const locale = useLocale();
  const c = formatsContent[locale];
  const services = homeServiceLinks[locale];
  const examples = homeExampleLinks[locale];
  const featured = c.items.filter((item) => featuredFormatIds.includes(item.id));

  return (
    <>
      <Section id="directions" theme="light" label={services.label}>
        <div className="grid gap-10 border-t border-ink pt-8 md:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] md:gap-16">
          <Heading as="h2" className="max-w-[12ch] text-ink">
            {services.headline}
          </Heading>
          <ul className="list-none">
            {services.items.map((item) => (
              <li key={item.id} className="border-b border-line">
                <Link
                  to={localizedTo(servicePath(item.id), locale)}
                  className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-[1.125rem] text-ink no-underline transition-colors duration-hover hover:text-accent"
                >
                  <span className="font-display text-[1.3rem] font-medium leading-tight md:text-[1.85rem]">
                    {item.label}
                  </span>
                  <span className="row-span-2 self-center text-xl text-accent" aria-hidden="true">
                    →
                  </span>
                  <span className="font-sans text-[0.9375rem] text-ink-secondary">{item.outcome}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 font-sans text-sm text-ink-secondary">
          <Link
            to={localizedTo(services.editorialTo, locale)}
            className="font-semibold text-accent underline-offset-2 hover:underline"
          >
            {services.editorialNote}
          </Link>
        </p>
      </Section>

      <Section id="changes" theme="light" label={locale === 'ru' ? 'Образцы' : 'Examples'}>
        <Heading as="h2" className="max-w-2xl text-ink">
          {locale === 'ru' ? 'Три образца результата' : 'Three sample outcomes'}
        </Heading>
        <BodyText className="mt-4 max-w-prose">
          {locale === 'ru'
            ? 'Условные данные до перехода. Каждый образец ведёт к расчёту или протоколу на странице услуги.'
            : 'Illustrative until you open the detail. Each sample leads to the calculation or protocol on the service page.'}
        </BodyText>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {examples.map((item) => (
            <li key={item.to} className="border-t-[3px] border-accent pt-4">
              <p className="font-sans text-[0.8125rem] font-semibold text-accent">{item.sampleNote}</p>
              <Link
                to={localizedTo(item.to, locale)}
                className="mt-2 block font-display text-[1.35rem] font-medium leading-snug text-ink hover:text-accent"
                onClick={() =>
                  trackEvent('example_open', {
                    service_id: item.to.includes('market')
                      ? 'market-research'
                      : item.to.includes('strategy')
                        ? 'strategy-facilitation'
                        : 'employee-onboarding',
                    lang: locale,
                    placement: 'home-changes',
                  })
                }
              >
                {item.title}
              </Link>
              <p className="mt-2 font-sans text-sm text-ink-secondary">{item.readerSees}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="formats" theme="light" label={ui[locale].featuredFormatsLabel}>
        <Heading as="h2" className="max-w-2xl text-ink">
          {c.headline}
        </Heading>
        <BodyText className="mt-4 max-w-prose">{c.intro}</BodyText>

        <ul className="mt-10 list-none border-t border-line">
          {featured.map((format) => (
            <li key={format.id} className="border-b border-line">
              <Link
                to={localizedTo(`/practices/#format-${format.id}`, locale)}
                className="grid gap-1 py-5 text-ink no-underline transition-colors duration-hover hover:text-accent md:grid-cols-[1fr_auto] md:items-baseline md:gap-8"
              >
                <span className="font-display text-[1.35rem] font-medium md:text-[1.6rem]">
                  {format.title}
                </span>
                <span className="font-sans text-sm text-ink-secondary md:text-right">
                  {featuredFormatOutcomes[format.id]?.[locale]}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to={localizedTo('/practices/', locale)}
          className="mt-8 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
        >
          {ui[locale].viewAllPractices} →
        </Link>
      </Section>
    </>
  );
}
