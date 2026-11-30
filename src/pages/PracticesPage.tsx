import { Link } from 'react-router-dom';
import { Seo } from '@/app/Seo';
import { formatsContent } from '@/content/formats';
import { practicesEcosystemDiagram } from '@/content/formatDiagrams';
import { servicesCatalog, servicePath } from '@/content/services';
import { seoContent } from '@/content/seo';
import { primaryNav } from '@/content/navigation';
import { localizedTo, useLocale } from '@/i18n';
import { PageHero } from '@/components/ui/PageHero';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { FormatCard } from '@/components/ui/FormatCard';
import { Heading, BodyText } from '@/components/ui/Typography';
import { EmailCta } from '@/components/ui/EmailCta';
import { assetUrl } from '@/lib/utils';

export function PracticesPage() {
  const locale = useLocale();
  const c = formatsContent[locale];
  const seo = seoContent[locale].practices;
  const nav = primaryNav[locale];
  const services = servicesCatalog[locale];
  const ecosystem = practicesEcosystemDiagram;

  return (
    <>
      <Seo title={seo.title} description={seo.description} path="/practices" />
      <PageHero title={c.headline} subtitle={c.intro}>
        <Breadcrumbs
          items={[
            { label: nav[0].label, to: '/' },
            { label: c.meta.label },
          ]}
        />
      </PageHero>

      <section className="bg-ivory py-section-y-sm md:py-section-y-md">
        <Container>
          <p className="font-mono text-label uppercase tracking-[0.14em] text-champagne-deep">
            {services.label}
          </p>
          <Heading as="h2" className="mt-4 max-w-2xl text-graphite-deep">
            {services.headline}
          </Heading>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {services.cards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col border border-graphite-deep/10 bg-white/50 p-6 md:p-7"
              >
                <h3 className="font-display text-subheadline-mobile font-medium text-graphite-deep">
                  {card.title}
                </h3>
                <BodyText className="mt-3 flex-1 text-graphite-deep/75">{card.situation}</BodyText>
                <Link
                  to={localizedTo(servicePath(card.id), locale)}
                  className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-champagne-deep transition-colors hover:text-graphite-deep"
                >
                  {card.linkLabel} →
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-graphite-deep pb-section-y-sm text-ivory md:pb-section-y-md">
        <Container>
          <figure className="mx-auto max-w-3xl overflow-hidden border border-champagne/20 bg-graphite-light/30">
            <img
              src={assetUrl(ecosystem.src)}
              alt={ecosystem.alt[locale]}
              className="w-full object-cover"
              loading="lazy"
            />
            <figcaption className="border-t border-champagne/15 px-5 py-3 font-mono text-label uppercase tracking-[0.12em] text-stone">
              {ecosystem.caption[locale]}
            </figcaption>
          </figure>

          <Heading as="h2" className="mt-12 max-w-2xl text-ivory">
            {locale === 'ru' ? 'Форматы работы' : 'Engagement formats'}
          </Heading>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {c.items.map((format) => (
              <FormatCard key={format.id} format={format} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-section-y-sm md:py-section-y-md">
        <Container>
          <EmailCta context="general" theme="light" placement="practices-footer" />
        </Container>
      </section>
    </>
  );
}
