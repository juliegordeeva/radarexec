import { Link } from 'react-router-dom';
import { Seo } from '@/app/Seo';
import { forumProgramsContent } from '@/content/forumPrograms';
import type { EmailContext } from '@/content/emailCta';
import { seoContent } from '@/content/seo';
import { primaryNav } from '@/content/navigation';
import { localizedTo, useLocale } from '@/i18n';
import { PageHero } from '@/components/ui/PageHero';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { BodyText, Heading } from '@/components/ui/Typography';
import { CallToAction } from '@/components/ui/CallToAction';
import { EmailCta } from '@/components/ui/EmailCta';

const copy = {
  ru: {
    ctaTitle: 'Написать в бюро',
    ctaText: 'Опишите ситуацию — подскажем, какой формат Форума Новых Идей подойдёт.',
    ctaLabel: 'Обсудить задачу',
  },
  en: {
    ctaTitle: 'Contact the bureau',
    ctaText: 'Describe the situation — we’ll suggest which Forum of New Ideas format fits.',
    ctaLabel: 'Discuss your project',
  },
} as const;

const programEmailContext: Record<string, EmailContext> = {
  'svo-workplace': 'svo-workplace',
  'territory-management': 'territory-management',
  'corporate-mini-mba': 'corporate-mini-mba',
};

export function ForumProgramsPage() {
  const locale = useLocale();
  const c = forumProgramsContent[locale];
  const seo = seoContent[locale].forumPrograms;
  const t = copy[locale];
  const nav = primaryNav[locale];

  return (
    <>
      <Seo title={seo.title} description={seo.description} path="/forum-programs/" />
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
          <div className="grid gap-2">
            {c.programs.map((program) => {
              const detailTo = localizedTo(`/forum-programs/${program.slug}/`, locale);
              const emailContext = programEmailContext[program.id] ?? 'forum';
              const curriculumLabel =
                program.slug === 'svo-workplace'
                  ? locale === 'ru'
                    ? 'Учебный план программы на 256 часов'
                    : 'Curriculum for the 256-hour programme'
                  : program.curriculumLabel ?? c.curriculumSummary;

              return (
                <article key={program.id} className="border-b border-line py-8">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <span className="font-sans text-sm font-semibold text-accent">{program.number}</span>
                    {program.status === 'draft' && program.statusLabel && (
                      <span className="font-sans text-sm text-ink-secondary">{program.statusLabel}</span>
                    )}
                  </div>
                  <Heading as="h2" className="mt-2 max-w-3xl text-ink">
                    <Link
                      to={detailTo}
                      className="text-ink no-underline transition-colors duration-hover hover:text-accent"
                    >
                      {program.title}
                    </Link>
                  </Heading>
                  <BodyText className="mt-3 max-w-2xl">{program.summary}</BodyText>

                  {program.modules && program.modules.length > 0 && (
                    <details className="group mt-5 max-w-2xl">
                      <summary className="flex min-h-[44px] cursor-pointer list-none items-center font-sans text-sm font-semibold text-accent marker:content-none [&::-webkit-details-marker]:hidden">
                        <span>{curriculumLabel}</span>
                        <span
                          className="ml-2 text-ink-secondary transition-transform group-open:rotate-90"
                          aria-hidden
                        >
                          ›
                        </span>
                      </summary>
                      <ul className="mt-3 space-y-2 border-l border-line pl-4">
                        {program.modules.map((module) => (
                          <li
                            key={module.number}
                            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-sans text-sm text-ink-secondary"
                          >
                            <span>
                              <span className="font-semibold text-ink">{module.number}. </span>
                              {module.title}
                            </span>
                            {module.hours && (
                              <span className="shrink-0 font-sans text-sm text-ink-secondary">
                                {module.hours}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}

                  <div className="mt-6">
                    <EmailCta
                      context={emailContext}
                      label={c.discussLabels[program.id] ?? t.ctaLabel}
                      theme="light"
                      placement={`forum-${program.id}`}
                      showHint
                      omitBody
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <CallToAction
        title={t.ctaTitle}
        text={t.ctaText}
        label={t.ctaLabel}
        context="forum"
        placement="forum-programs-footer"
      />
    </>
  );
}
