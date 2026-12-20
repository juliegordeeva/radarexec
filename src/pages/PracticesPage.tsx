import { Link } from 'react-router-dom';
import { Seo } from '@/app/Seo';
import { formatsContent } from '@/content/formats';
import { practicesEcosystemDiagram } from '@/content/formatDiagrams';
import { servicesCatalog, servicePath } from '@/content/services';
import { seoContent } from '@/content/seo';
import { primaryNav } from '@/content/navigation';
import { homeServiceLinks } from '@/content/homeExtras';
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
  const extras = homeServiceLinks[locale];
  const ecosystem = practicesEcosystemDiagram;

  return (
    <>
      <Seo title={seo.title} description={seo.description} path="/practices/" />
      <PageHero
        title={c.headline}
        subtitle={c.intro}
        nav={
          <Breadcrumbs
            items={[
              { label: nav[0].label, to: '/' },
              { label: c.meta.label },
            ]}
          />
        }
      />

      <section className="bg-paper py-section-y-sm md:py-section-y-md">
        <Container>
          <p className="font-sans text-[0.8125rem] font-semibold text-accent">{services.label}</p>
          <Heading as="h2" className="mt-3 max-w-2xl text-ink">
            {services.headline}
          </Heading>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.cards.map((card) => (
              <article key={card.id} className="border-t border-line pt-5">
                <h3 className="font-display text-subheadline-mobile font-medium text-ink">
                  {card.title}
                </h3>
                <BodyText className="mt-3">{card.situation}</BodyText>
                <Link
                  to={localizedTo(`${servicePath(card.id)}/`, locale)}
                  className="mt-5 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
                >
                  {card.linkLabel} →
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-8">
            <Link
              to={localizedTo(extras.editorialTo, locale)}
              className="font-sans text-sm font-semibold text-accent"
            >
              {extras.editorialNote} →
            </Link>
          </p>
        </Container>
      </section>

      <section className="border-t border-line bg-paper py-section-y-sm md:py-section-y-md">
        <Container>
          <figure className="mx-auto max-w-3xl overflow-hidden border border-line bg-paper-surface">
            <img
              src={assetUrl(ecosystem.src)}
              alt={ecosystem.alt[locale]}
              width={1200}
              height={675}
              className="aspect-[16/9] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="border-t border-line px-5 py-3 font-sans text-sm text-ink-secondary">
              {ecosystem.caption[locale]}
            </figcaption>
          </figure>

          <Heading as="h2" className="mt-12 max-w-2xl text-ink">
            {locale === 'ru' ? 'Форматы работы' : 'Engagement formats'}
          </Heading>
          <div className="mt-4 max-w-3xl">
            {c.items.map((format) => (
              <FormatCard key={format.id} format={format} showDiagram={false} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-paper py-section-y-sm md:py-section-y-md">
        <Container>
          <EmailCta context="general" theme="light" placement="practices-footer" showHint />
        </Container>
      </section>
    </>
  );
}
