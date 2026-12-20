import { Seo } from '@/app/Seo';
import { expertsContent } from '@/content/experts';
import { seoContent } from '@/content/seo';
import { primaryNav } from '@/content/navigation';
import { localizedTo, useLocale } from '@/i18n';
import { PageHero } from '@/components/ui/PageHero';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Typography';
import { ExpertCard } from '@/components/ui/ExpertCard';
import { FounderCard } from '@/components/ui/FounderCard';
import { EmailCta } from '@/components/ui/EmailCta';
import { TextLink } from '@/components/ui/TextLink';

const copy = {
  ru: {
    ctaTitle: 'Написать в бюро',
    ctaLabel: 'Обсудить задачу',
  },
  en: {
    ctaTitle: 'Contact the bureau',
    ctaLabel: 'Discuss your project',
  },
} as const;

const links = {
  ru: [
    { label: 'Исследование рынка', to: '/practices/market-research/' },
    { label: 'Стратегические сессии', to: '/practices/strategy-facilitation/' },
    { label: 'Адаптация и обучение', to: '/practices/employee-onboarding/' },
    { label: 'Базы знаний', to: '/practices/knowledge-management/' },
  ],
  en: [
    { label: 'Market research', to: '/practices/market-research/' },
    { label: 'Strategy facilitation', to: '/practices/strategy-facilitation/' },
    { label: 'Onboarding and learning', to: '/practices/employee-onboarding/' },
    { label: 'Knowledge management', to: '/practices/knowledge-management/' },
  ],
} as const;

export function ExpertsPage() {
  const locale = useLocale();
  const c = expertsContent[locale];
  const seo = seoContent[locale].experts;
  const t = copy[locale];
  const nav = primaryNav[locale];
  const others = c.experts.filter((expert) => !expert.isFounder);

  return (
    <>
      <Seo title={seo.title} description={seo.description} path="/experts/" />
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
          <FounderCard />

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {others.map((expert) => (
              <ExpertCard key={expert.id} expert={expert} />
            ))}
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2">
            {links[locale].map((item) => (
              <li key={item.to}>
                <TextLink to={localizedTo(item.to, locale)}>{item.label}</TextLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-paper py-section-y-sm md:py-section-y-md">
        <Container>
          <Heading as="h2" className="max-w-2xl text-ink">
            {t.ctaTitle}
          </Heading>
          <div className="mt-8">
            <EmailCta
              context="experts"
              label={t.ctaLabel}
              theme="light"
              placement="experts"
              omitBody
              showHint
            />
          </div>
        </Container>
      </section>
    </>
  );
}
