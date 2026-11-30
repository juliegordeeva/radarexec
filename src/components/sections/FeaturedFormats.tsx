import { Link } from 'react-router-dom';
import { formatsContent, featuredFormatIds } from '@/content/formats';
import { homeServiceLinks, homeExampleLinks } from '@/content/homeExtras';
import { resultsContent } from '@/content/results';
import { ui } from '@/content/ui';
import { servicePath } from '@/content/services';
import { useLocale, localizedTo } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';
import { FormatCard } from '@/components/ui/FormatCard';
import { Reveal } from '@/components/ui/Reveal';
import { useInView } from '@/hooks/useInView';

export function FeaturedFormats() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  const locale = useLocale();
  const c = formatsContent[locale];
  const services = homeServiceLinks[locale];
  const examples = homeExampleLinks[locale];
  const results = resultsContent[locale];
  const featured = c.items.filter((item) => featuredFormatIds.includes(item.id));

  return (
    <>
      <Section id="directions" theme="light" label={services.label}>
        <div ref={ref}>
          <Reveal visible={isInView}>
            <Heading as="h2" className="max-w-2xl">
              {services.headline}
            </Heading>
          </Reveal>
          <ul className="mt-8 space-y-3">
            {services.items.map((item) => (
              <li key={item.id}>
                <Link
                  to={localizedTo(servicePath(item.id), locale)}
                  className="font-sans text-body-mobile text-graphite-deep underline decoration-champagne/40 underline-offset-4 transition-colors hover:text-champagne-deep md:text-body"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="formats" theme="dark" label={ui[locale].featuredFormatsLabel}>
        <Reveal visible={isInView}>
          <Heading as="h2" className="max-w-2xl text-ivory">
            {c.headline}
          </Heading>
        </Reveal>
        <Reveal visible={isInView} delay={100}>
          <BodyText className="mt-6 max-w-2xl text-stone-light">{c.intro}</BodyText>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((format, i) => (
            <Reveal key={format.id} visible={isInView} delay={i * 80}>
              <FormatCard format={format} />
            </Reveal>
          ))}
        </div>

        <Reveal visible={isInView} delay={200}>
          <Link
            to={localizedTo('/practices', locale)}
            className="mt-10 inline-flex items-center gap-2 font-mono text-cta uppercase tracking-[0.08em] text-champagne transition-colors hover:text-champagne-deep"
          >
            {ui[locale].viewAllPractices}
          </Link>
        </Reveal>
      </Section>

      <Section id={results.meta.id} theme="dark" label={results.meta.label}>
        <Heading as="h2" className="max-w-2xl text-ivory">
          {results.headline}
        </Heading>
        <BodyText className="mt-6 max-w-2xl text-stone-light">{results.intro}</BodyText>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {examples.map((item) => (
            <li key={item.to} className="border border-ivory/15 bg-graphite-deep/30 p-5">
              <span className="font-mono text-label uppercase tracking-[0.12em] text-champagne">
                {item.sampleNote}
              </span>
              <Link
                to={localizedTo(item.to, locale)}
                className="mt-3 block font-display text-subheadline-mobile font-medium text-ivory transition-colors hover:text-champagne"
              >
                {item.title}
              </Link>
              <p className="mt-3 font-sans text-sm text-stone-light">{item.description}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
