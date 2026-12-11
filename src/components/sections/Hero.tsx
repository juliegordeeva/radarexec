import { heroContent } from '@/content/hero';
import { ScenarioCard } from './ScenarioMap';
import { buildMailto } from '@/content/emailCta';
import { useLocale } from '@/i18n';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { trackEvent } from '@/lib/analytics';

export function Hero() {
  const locale = useLocale();
  const hero = heroContent[locale];

  return (
    <section id="hero" className="bg-paper pt-28 text-ink md:pt-32">
      <Container>
        <div className="grid items-center gap-10 pb-12 md:gap-12 md:pb-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16 lg:pb-20">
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

          <ScenarioCard />
        </div>
      </Container>
    </section>
  );
}
