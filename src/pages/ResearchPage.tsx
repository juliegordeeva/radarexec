import { Seo } from '@/app/Seo';
import { researchHighlightContent, researchPageContent } from '@/content/research';
import { PageHero } from '@/components/ui/PageHero';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { Heading, BodyText } from '@/components/ui/Typography';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ThinLine } from '@/components/ui/ThinLine';
import { ContactForm } from '@/components/sections/ContactForm';
import { EmailCta } from '@/components/ui/EmailCta';
import { cn } from '@/lib/utils';

/** Страница корпоративных исследований (RU). */
export function ResearchPage() {
  const page = researchPageContent.ru;
  const highlight = researchHighlightContent.ru;

  return (
    <>
      <Seo title={page.seo.title} description={page.seo.description} path="/research" />
      <PageHero
        label={page.hero.eyebrow}
        title={page.hero.headline}
        subtitle={page.hero.subheadline}
        nav={
          <Breadcrumbs
            items={[
              { label: 'Главная', to: '/' },
              { label: 'Исследования' },
            ]}
          />
        }
        actions={
          <div className="mt-8">
            <EmailCta
              context="market-research"
              label={page.hero.primaryCta}
              theme="dark"
              showHint
              placement="research-hero"
            />
          </div>
        }
      />

      <section className="bg-ivory py-section-y-sm md:py-section-y-md">
        <Container>
          <SectionLabel label={page.whenLabel} theme="light" />
          <Heading as="h2" className="max-w-2xl text-graphite-deep">
            {page.whenHeadline}
          </Heading>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {page.whenItems.map((item, i) => (
              <li
                key={item}
                className="border border-graphite-deep/10 bg-white/40 p-5 font-sans text-body-mobile text-graphite-deep/85 md:text-body"
              >
                <span className="mr-3 font-mono text-label text-champagne-deep">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-graphite-deep py-section-y-sm text-ivory md:py-section-y-md">
        <Container>
          <SectionLabel label={page.subjectsLabel} theme="dark" />
          <Heading as="h2" className="max-w-2xl text-ivory">
            {page.subjectsHeadline}
          </Heading>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {page.subjects.map((item) => (
              <li
                key={item}
                className="border border-ivory/10 px-5 py-4 font-sans text-body-mobile text-stone-light md:text-body"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-ivory py-section-y-sm md:py-section-y-md">
        <Container>
          <SectionLabel label={highlight.processLabel} theme="light" />
          <Heading as="h2" className="max-w-2xl text-graphite-deep">
            {highlight.processLabel}
          </Heading>
          <BodyText className="mt-4 max-w-2xl text-graphite-deep/70">{highlight.processIntro}</BodyText>
          <ol className="mt-10 max-w-3xl space-y-4">
            {highlight.processSteps.map((step) => (
              <li key={step.number} className="flex gap-4 border-b border-graphite-deep/10 pb-4">
                <span className="font-mono text-label text-champagne-deep">{step.number}</span>
                <span className="font-sans text-body-mobile text-graphite-deep/85 md:text-body">
                  {step.text}
                </span>
              </li>
            ))}
          </ol>

          <ThinLine className="my-12" />

          <Heading as="h3" className="text-graphite-deep">
            {highlight.outcomesLabel}
          </Heading>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {highlight.outcomes.map((item) => (
              <li key={item} className="flex gap-3 font-sans text-body-mobile text-graphite-deep/80">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <ThinLine className="my-12" />

          <Heading as="h3" className="text-graphite-deep">
            {highlight.packagesLabel}
          </Heading>
          <BodyText className="mt-4 max-w-2xl text-graphite-deep/70">{highlight.packagesIntro}</BodyText>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {highlight.packages.map((pack) => (
              <article
                key={pack.id}
                className={cn(
                  'border p-6',
                  pack.featured
                    ? 'border-champagne/50 bg-graphite-deep text-ivory'
                    : 'border-graphite-deep/10 bg-white/50',
                )}
              >
                <span
                  className={cn(
                    'font-mono text-label uppercase tracking-[0.14em]',
                    pack.featured ? 'text-champagne' : 'text-champagne-deep',
                  )}
                >
                  {pack.number}
                </span>
                <h4 className="mt-3 font-display text-subheadline-mobile font-medium">{pack.title}</h4>
                <p
                  className={cn(
                    'mt-3 font-sans text-body-mobile leading-relaxed',
                    pack.featured ? 'text-stone-light' : 'text-graphite-deep/75',
                  )}
                >
                  {pack.description}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <EmailCta
              context="market-research"
              label={highlight.packageCta}
              theme="light"
              placement="research-packages"
            />
          </div>
          {/* Слот под будущую кнопку «Получить презентацию» — presentation pending */}
        </Container>
      </section>

      <section className="bg-taupe/30 py-section-y-sm md:py-section-y-md">
        <Container className="max-w-3xl">
          <SectionLabel label={page.faqLabel} theme="taupe" />
          <Heading as="h2" className="text-graphite-deep">
            {page.faqLabel}
          </Heading>
          <div className="mt-10 space-y-8">
            {page.faq.map((item) => (
              <div key={item.q}>
                <h3 className="font-display text-subheadline-mobile font-medium text-graphite-deep">
                  {item.q}
                </h3>
                <BodyText className="mt-3 text-graphite-deep/75">{item.a}</BodyText>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactForm />
    </>
  );
}
