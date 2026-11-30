import { Seo } from '@/app/Seo';
import { expertsContent } from '@/content/experts';
import { seoContent } from '@/content/seo';
import { primaryNav } from '@/content/navigation';
import { localizedTo, useLocale } from '@/i18n';
import { PageHero } from '@/components/ui/PageHero';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { BodyText, Heading } from '@/components/ui/Typography';
import { ExpertCard } from '@/components/ui/ExpertCard';
import { EmailCta } from '@/components/ui/EmailCta';
import { TextLink } from '@/components/ui/TextLink';

const copy = {
  ru: {
    assemblyTitle: 'Как формируется команда для решения о запуске',
    assemblyText:
      'Исследователь выясняет, кто принимает решение о покупке и на каких условиях. Специалист по экономике переводит результат в допущения модели. Руководитель сессии помогает заказчику выбрать сценарий и зафиксировать следующее решение.',
    ctaTitle: 'Соберём команду под вашу ситуацию',
    ctaText: 'Напишите, какое решение предстоит принять — подберём экспертов с нужной специализацией.',
  },
  en: {
    assemblyTitle: 'How a team is assembled for a launch decision',
    assemblyText:
      'A researcher identifies who decides to buy and on what terms. An economics specialist turns findings into model assumptions. A session lead helps the client choose a scenario and record the next decision.',
    ctaTitle: 'We’ll assemble a team for your situation',
    ctaText: 'Tell us the decision your team needs to make — we’ll bring together the right specialists.',
  },
} as const;

const links = {
  ru: [
    { label: 'Исследование рынка', to: '/practices/market-research' },
    { label: 'Стратегические сессии', to: '/practices/strategy-facilitation' },
    { label: 'Адаптация и обучение', to: '/practices/employee-onboarding' },
    { label: 'Базы знаний', to: '/practices/knowledge-management' },
  ],
  en: [
    { label: 'Market research', to: '/practices/market-research' },
    { label: 'Strategy facilitation', to: '/practices/strategy-facilitation' },
    { label: 'Onboarding and learning', to: '/practices/employee-onboarding' },
    { label: 'Knowledge management', to: '/practices/knowledge-management' },
  ],
} as const;

export function ExpertsPage() {
  const locale = useLocale();
  const c = expertsContent[locale];
  const seo = seoContent[locale].experts;
  const t = copy[locale];
  const nav = primaryNav[locale];

  return (
    <>
      <Seo title={seo.title} description={seo.description} path="/experts" />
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
          <div className="mb-12 max-w-3xl border-l-2 border-champagne/40 pl-6">
            <Heading as="h2" className="text-graphite-deep">
              {t.assemblyTitle}
            </Heading>
            <BodyText className="mt-4 text-graphite-deep/80">{t.assemblyText}</BodyText>
          </div>

          <div className="mb-12 max-w-3xl border-l-2 border-champagne/25 pl-6">
            <BodyText className="text-graphite-deep/80">{c.founderNote}</BodyText>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {c.experts.map((expert) => (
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

      <section className="bg-graphite-deep py-section-y-sm text-ivory md:py-section-y-md">
        <Container>
          <Heading as="h2" className="max-w-2xl text-ivory">
            {t.ctaTitle}
          </Heading>
          <BodyText className="mt-4 max-w-2xl text-stone-light">{t.ctaText}</BodyText>
          <div className="mt-8">
            <EmailCta context="general" theme="dark" placement="experts" />
          </div>
        </Container>
      </section>
    </>
  );
}
