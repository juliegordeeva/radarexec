import { Link } from 'react-router-dom';
import { heroContent } from '@/content/hero';
import { heroBudgetSample } from '@/content/homeExtras';
import { buildMailto } from '@/content/emailCta';
import { useLocale, localizedTo } from '@/i18n';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { trackEvent } from '@/lib/analytics';

export function Hero() {
  const locale = useLocale();
  const hero = heroContent[locale];
  const sample = heroBudgetSample[locale];

  return (
    <section id="hero" className="bg-paper pt-28 text-ink md:pt-32">
      <Container>
        <div className="grid items-center gap-10 pb-12 md:gap-12 md:pb-16 lg:grid-cols-[minmax(0,7.65fr)_minmax(0,4fr)] lg:gap-16 lg:pb-20">
          <div>
            <Heading as="h1" className="max-w-[22ch] text-ink lg:max-w-none">
              {hero.headline}
            </Heading>
            <p className="mt-6 max-w-prose font-sans text-body-mobile leading-relaxed text-ink-secondary md:mt-7 md:text-[1.125rem]">
              {hero.subheadline}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-8">
              <Button
                variant="primary"
                theme="light"
                href={buildMailto(locale, 'general')}
                onClick={() =>
                  trackEvent('email_click', { service_id: 'general', lang: locale, placement: 'home-hero' })
                }
              >
                {hero.primaryLabel}
              </Button>
              {hero.secondaryLabel && hero.secondaryHref && (
                <a
                  href={hero.secondaryHref}
                  className="inline-flex min-h-[44px] items-center font-sans text-[0.9375rem] font-semibold text-accent underline decoration-accent/40 underline-offset-[0.24em] transition-colors duration-hover hover:text-accent-deep"
                  onClick={() =>
                    trackEvent('example_open', {
                      service_id: 'general',
                      lang: locale,
                      placement: 'home-hero-examples',
                    })
                  }
                >
                  {hero.secondaryLabel}
                </a>
              )}
            </div>
          </div>

          <figure className="border-b border-line border-t-[3px] border-t-accent py-5 lg:py-4">
            <figcaption>
              <p className="font-sans text-[0.8125rem] font-semibold text-accent">{sample.kicker}</p>
              <h2 className="mt-2 font-display text-[1.75rem] font-medium leading-[1.08] tracking-[-0.035em] text-ink md:text-[2rem]">
                {sample.title}
              </h2>
              <p className="mt-2 font-sans text-sm text-ink-secondary">{sample.caption}</p>
            </figcaption>

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex items-baseline justify-between gap-2 font-sans text-[0.9375rem]">
                  <span>{sample.planLabel}</span>
                  <strong className="tabular-nums whitespace-nowrap">{sample.planValue}</strong>
                </div>
                <div className="mt-1.5 h-2 w-full bg-paper-surface" aria-hidden="true">
                  <span className="block h-full w-1/2 bg-[#677e73]" />
                </div>
              </div>
              <div>
                <div className="flex items-baseline justify-between gap-2 font-sans text-[0.9375rem]">
                  <span>{sample.testLabel}</span>
                  <strong className="tabular-nums whitespace-nowrap">{sample.testValue}</strong>
                </div>
                <div className="mt-1.5 h-2 w-full bg-paper-surface" aria-hidden="true">
                  <span className="block h-full w-full bg-accent" />
                </div>
              </div>
            </div>

            <p className="mt-4 border-t border-line pt-3 font-sans text-[0.9375rem] text-ink">
              {sample.finding}
            </p>
            <Link
              to={localizedTo(sample.to, locale)}
              className="mt-2 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
              onClick={() =>
                trackEvent('example_open', {
                  service_id: 'market-research',
                  lang: locale,
                  placement: 'home-hero-sample',
                })
              }
            >
              {sample.linkLabel} <span aria-hidden="true">&nbsp;→</span>
            </Link>
          </figure>
        </div>
      </Container>
    </section>
  );
}
