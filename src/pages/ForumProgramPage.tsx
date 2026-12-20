import { Link, Navigate, useParams } from 'react-router-dom';
import { Seo } from '@/app/Seo';
import { forumProgramsContent, getForumProgram } from '@/content/forumPrograms';
import { primaryNav } from '@/content/navigation';
import { localizedTo, useLocale } from '@/i18n';
import { PageHero } from '@/components/ui/PageHero';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { BodyText, Heading } from '@/components/ui/Typography';
import type { EmailContext } from '@/content/emailCta';
import { CallToAction } from '@/components/ui/CallToAction';
import { ThinLine } from '@/components/ui/ThinLine';

const copy = {
  ru: {
    ctaTitle: 'Обсудим программу подробнее',
    ctaTexts: {
      'corporate-mini-mba': 'Расскажите, какое направление бизнеса вы хотите развить и кто будет защищать проект.',
      'territory-management': 'Напишите, какую территорию представляет ваша команда и какой проект вы хотите обосновать.',
      'svo-workplace': 'Напишите, для какого подразделения нужна программа и что сотрудники должны уметь после обучения.',
    },
    ctaLabels: {
      'corporate-mini-mba': 'Обсудить корпоративный мини-МВА',
      'territory-management': 'Обсудить программу для администрации',
      'svo-workplace': 'Обсудить программу для руководителей',
    },
    miniMbaChain: 'На примере сервиса в новом регионе сравните четыре решения перед защитой своего проекта.',
    miniMbaLink: 'Сравнить сценарии выхода в регион',
  },
  en: {
    ctaTitle: 'Let’s discuss the programme',
    ctaTexts: {
      'corporate-mini-mba': 'Which business line do you want to develop, and who will present the project?',
      'territory-management': 'Tell us which local authority you represent and which project your team wants to develop.',
      'svo-workplace': 'Tell us which department the programme is for and what staff should be able to do afterwards.',
    },
    ctaLabels: {
      'corporate-mini-mba': 'Discuss the Corporate Mini-MBA',
      'territory-management': 'Discuss the programme for local government',
      'svo-workplace': 'Discuss the programme for managers',
    },
    miniMbaChain: 'Compare four ways to enter a region before presenting your own project.',
    miniMbaLink: 'Compare regional entry scenarios',
  },
} as const;

const programEmailContext: Record<string, EmailContext> = {
  'svo-workplace': 'svo-workplace',
  'territory-management': 'territory-management',
  'corporate-mini-mba': 'corporate-mini-mba',
};

export function ForumProgramPage() {
  const locale = useLocale();
  const { slug = '' } = useParams<{ slug: string }>();
  const program = getForumProgram(locale, slug);
  const hub = forumProgramsContent[locale];
  const nav = primaryNav[locale];
  const t = copy[locale];

  if (!program) {
    return <Navigate to={localizedTo('/forum-programs/', locale)} replace />;
  }

  return (
    <>
      <Seo
        title={`${program.shortTitle} — ${hub.meta.label}`}
        description={program.summary}
        path={`/forum-programs/${program.slug}/`}
      />
      <PageHero
        label={`${program.number} / ${hub.meta.label}`}
        title={program.title}
        subtitle={program.summary}
        nav={
          <Breadcrumbs
            items={[
              { label: nav[0].label, to: '/' },
              { label: hub.meta.label, to: '/forum-programs/' },
              { label: program.shortTitle },
            ]}
          />
        }
      />

      {program.facts && program.facts.length > 0 && (
        <section className="border-b border-line bg-paper-surface pb-12 md:pb-16">
          <Container>
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {program.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-sans text-sm font-semibold text-accent">{fact.label}</dt>
                  <dd className="mt-2 font-sans text-body-mobile text-ink md:text-body">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      {program.slug === 'corporate-mini-mba' && (
        <section className="border-b border-line bg-paper py-8">
          <Container className="max-w-3xl">
            <p className="font-sans text-body-mobile text-ink">{t.miniMbaChain}</p>
            <Link
              to={localizedTo('/practices/market-research/#scenario-map', locale)}
              className="mt-3 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
            >
              {t.miniMbaLink} →
            </Link>
          </Container>
        </section>
      )}

      <section className="bg-paper py-section-y-sm md:py-section-y-md">
        <Container className="max-w-3xl">
          {program.status === 'draft' && (
            <p className="mb-10 border-l-[3px] border-accent pl-5 font-sans text-sm text-ink-secondary">
              {hub.draftNote}
            </p>
          )}

          {program.audience && program.audience.length > 0 && (
            <div className="mb-12">
              <Heading as="h2" className="text-graphite-deep">
                {hub.audienceLabel}
              </Heading>
              <ul className="mt-5 space-y-3">
                {program.audience.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 font-sans text-body-mobile text-graphite-deep/80 md:text-body"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-10">
            {program.sections.map((section, index) => (
              <div key={section.heading}>
                {(index > 0 || (program.audience && program.audience.length > 0)) && (
                  <ThinLine className="mb-10" />
                )}
                <Heading as="h2" className="text-graphite-deep">
                  {section.heading}
                </Heading>
                <div className="mt-4 space-y-4">
                  {section.body.map((paragraph) => (
                    <BodyText key={paragraph} className="text-graphite-deep/80">
                      {paragraph}
                    </BodyText>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {program.links && program.links.length > 0 && (
            <div className="mt-12 space-y-3">
              {program.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-mono text-xs uppercase tracking-[0.14em] text-champagne transition-colors hover:text-graphite-deep"
                >
                  {link.label} →
                </a>
              ))}
            </div>
          )}
        </Container>
      </section>

      {program.modules && program.modules.length > 0 && (
        <section className="bg-taupe/30 py-section-y-sm md:py-section-y-md">
          <Container>
            <Heading as="h2" className="max-w-3xl text-graphite-deep">
              {program.curriculumLabel}
            </Heading>
            {program.curriculumIntro && (
              <BodyText className="mt-4 max-w-2xl text-graphite-deep/75">{program.curriculumIntro}</BodyText>
            )}

            <div className="mt-12 space-y-6">
              {program.modules.map((module) => (
                <article
                  key={module.number}
                  className="border border-graphite-deep/10 bg-ivory/70 p-6 md:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-mono text-label uppercase tracking-[0.14em] text-champagne">
                        {module.number}.
                      </span>
                      <Heading as="h3" className="text-graphite-deep">
                        {module.title}
                      </Heading>
                    </div>
                    {module.hours && (
                      <span className="font-mono text-label uppercase tracking-[0.12em] text-stone">
                        {module.hours}
                      </span>
                    )}
                  </div>
                  <ol className="mt-5 space-y-2.5">
                    {module.topics.map((topic, i) => (
                      <li
                        key={`${module.number}-${i}`}
                        className="flex gap-3 font-sans text-body-mobile leading-relaxed text-graphite-deep/80 md:text-body"
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-xs text-champagne/80">
                          {i + 1})
                        </span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CallToAction
        title={t.ctaTitle}
        text={t.ctaTexts[program.slug as keyof typeof t.ctaTexts] ?? hub.intro}
        label={t.ctaLabels[program.slug as keyof typeof t.ctaLabels]}
        context={programEmailContext[program.slug] ?? 'forum'}
        placement={`forum-program-${program.slug}`}
      />
    </>
  );
}
