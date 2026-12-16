import { heroContent } from '@/content/hero';
import { useLocale } from '@/i18n';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { trackEvent } from '@/lib/analytics';

export function Hero() {
  const locale = useLocale();
  const hero = heroContent[locale];

  return (
    <section id="hero" className="relative overflow-hidden bg-paper pt-28 text-ink md:pt-32">
      <div
        className="pointer-events-none absolute inset-y-8 right-[-10%] hidden w-[42%] opacity-40 lg:block"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 480" className="h-full w-full" fill="none">
          <path d="M40 40c120 40 180 120 200 220" stroke="#9cbbb8" strokeWidth="1.2" />
          <path d="M20 80c140 30 210 140 230 260" stroke="#c5d6d3" strokeWidth="1.2" />
          <path d="M0 130c150 20 230 150 250 280" stroke="#d7e4e2" strokeWidth="1.2" />
        </svg>
      </div>
      <Container className="relative max-w-[1080px]">
        <div className="pb-4 md:pb-6">
          <Heading
            as="h1"
            className="max-w-[22ch] text-[clamp(2.1rem,5vw,4.25rem)] leading-[1.12] text-ink lg:max-w-none"
          >
            {hero.headline}
          </Heading>
          <p className="mt-6 max-w-[40rem] font-sans text-[clamp(1.2rem,2.2vw,1.75rem)] leading-snug text-ink-secondary md:mt-7">
            {hero.subheadline}
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <Button
              variant="primary"
              theme="light"
              href="#contact"
              className="w-full sm:w-auto"
              onClick={() =>
                trackEvent('example_open', {
                  service_id: 'general',
                  lang: locale,
                  placement: 'home-hero-contact',
                })
              }
            >
              {hero.primaryLabel}
            </Button>
            <a
              href={hero.secondaryHref}
              className="inline-flex min-h-[44px] items-center justify-center font-sans text-[1.125rem] font-semibold text-accent underline decoration-accent/40 underline-offset-[0.24em] transition-colors duration-hover hover:text-accent-deep sm:justify-start"
              onClick={() =>
                trackEvent('example_open', {
                  service_id: 'general',
                  lang: locale,
                  placement: 'home-hero-tools',
                })
              }
            >
              {hero.secondaryLabel}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
