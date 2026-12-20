import { Link } from 'react-router-dom';
import {
  homeServiceLinks,
  homeToolLinks,
  homeToolsHeading,
} from '@/content/homeExtras';
import { servicePath } from '@/content/services';
import { useLocale, localizedTo } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';
import { StrategyDashboard } from '@/components/sections/StrategyDashboard';
import {
  OnboardingThumb,
  ScenarioThumb,
  TeamThumb,
} from '@/components/sections/HomeToolThumbs';
import { trackEvent } from '@/lib/analytics';

const thumbs = {
  scenario: ScenarioThumb,
  team: TeamThumb,
  onboarding: OnboardingThumb,
} as const;

export function FeaturedFormats() {
  const locale = useLocale();
  const services = homeServiceLinks[locale];
  const tools = homeToolLinks[locale];

  return (
    <>
      <Section id="directions" theme="light" className="!pt-6 md:!pt-8">
        <div className="mx-auto grid max-w-[1080px] items-start gap-10 max-[1080px]:flex max-[1080px]:flex-col-reverse lg:grid-cols-[480px_minmax(0,554px)] lg:gap-[46px]">
          <div>
            <Heading as="h2" className="max-w-[14ch] text-ink">
              {services.headline}
            </Heading>
            <ul className="mt-6 list-none">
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
                    <span className="font-sans text-[0.9375rem] text-ink-secondary md:text-base">
                      {item.outcome}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-sans text-sm text-ink-secondary">
              <Link
                to={localizedTo(services.editorialTo, locale)}
                className="font-semibold text-accent underline-offset-2 hover:underline"
              >
                {services.editorialNote}
              </Link>
            </p>
          </div>
          <StrategyDashboard />
        </div>
      </Section>

      <Section id="changes" theme="light">
        <div className="mx-auto max-w-[1080px]">
          <Heading as="h2" className="max-w-2xl text-ink">
            {homeToolsHeading[locale]}
          </Heading>
          <BodyText className="mt-4 max-w-prose">
            {locale === 'ru'
              ? 'Попробуйте инструменты на учебных примерах. Все цифры и ситуации условные.'
              : 'Try the tools with sample data. All figures and situations are illustrative.'}
          </BodyText>
          <ul className="mt-10 grid gap-10">
            {tools.map((item) => {
              const Thumb = thumbs[item.thumb];
              return (
                <li
                  key={item.to}
                  className="grid gap-4 border-t-[3px] border-accent pt-5 md:grid-cols-[minmax(0,1fr)_minmax(12rem,16rem)] md:items-start md:gap-8"
                >
                  <div>
                    <Link
                      to={localizedTo(item.to, locale)}
                      className="block font-display text-[1.35rem] font-medium leading-snug text-ink hover:text-accent md:text-[1.6rem]"
                      onClick={() =>
                        trackEvent('example_open', {
                          service_id: item.service,
                          lang: locale,
                          placement: 'home-changes',
                        })
                      }
                    >
                      {item.title}
                    </Link>
                    <p className="mt-2 max-w-prose font-sans text-base text-ink-secondary">
                      {item.description}
                    </p>
                    <Link
                      to={localizedTo(item.to, locale)}
                      className="mt-3 inline-flex min-h-[44px] items-center font-sans text-base font-semibold text-accent"
                      onClick={() =>
                        trackEvent('example_open', {
                          service_id: item.service,
                          lang: locale,
                          placement: 'home-changes-primary',
                        })
                      }
                    >
                      {item.primaryLabel} →
                    </Link>
                    <Link
                      to={localizedTo(item.secondaryTo, locale)}
                      className="mt-1 flex min-h-[44px] items-center font-sans text-base font-semibold text-ink-secondary hover:text-accent"
                      onClick={() =>
                        trackEvent('example_open', {
                          service_id: item.service,
                          lang: locale,
                          placement: 'home-changes-secondary',
                        })
                      }
                    >
                      {item.secondaryLabel} →
                    </Link>
                  </div>
                  <Thumb to={item.to} />
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    </>
  );
}
