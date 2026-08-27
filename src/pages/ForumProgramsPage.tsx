import { Link } from 'react-router-dom';
import { Seo } from '@/app/Seo';
import { forumProgramsContent } from '@/content/forumPrograms';
import { seoContent } from '@/content/seo';
import { primaryNav } from '@/content/navigation';
import { localizedTo, useLocale } from '@/i18n';
import { PageHero } from '@/components/ui/PageHero';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { BodyText, Heading } from '@/components/ui/Typography';
import { CallToAction } from '@/components/ui/CallToAction';
import { cn } from '@/lib/utils';

const copy = {
  ru: {
    ctaTitle: 'Нужна программа под вашу задачу?',
    ctaText: 'Опишите ситуацию — подскажем, какой формат Форума Новых Идей подойдёт.',
  },
  en: {
    ctaTitle: 'Need a program for your task?',
    ctaText: 'Describe the situation — we’ll suggest which Forum of New Ideas format fits.',
  },
} as const;

export function ForumProgramsPage() {
  const locale = useLocale();
  const c = forumProgramsContent[locale];
  const seo = seoContent[locale].forumPrograms;
  const t = copy[locale];
  const nav = primaryNav[locale];

  return (
    <>
      <Seo title={seo.title} description={seo.description} path="/forum-programs" />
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
          <div className="grid gap-6">
            {c.programs.map((program) => (
              <Link
                key={program.id}
                to={localizedTo(`/forum-programs/${program.slug}`, locale)}
                className={cn(
                  'group block border border-graphite-deep/10 bg-white/40 p-6 transition-colors md:p-8',
                  'hover:border-champagne/50 hover:bg-white/70',
                )}
              >
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <span className="font-mono text-label uppercase tracking-[0.14em] text-champagne">
                    {program.number}
                  </span>
                  {program.status === 'draft' && program.statusLabel && (
                    <span className="font-mono text-label uppercase tracking-[0.12em] text-stone">
                      {program.statusLabel}
                    </span>
                  )}
                </div>
                <Heading as="h3" className="mt-3 max-w-3xl text-graphite-deep">
                  {program.title}
                </Heading>
                <BodyText className="mt-4 max-w-2xl text-graphite-deep/75">{program.summary}</BodyText>
                <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-champagne transition-colors group-hover:text-graphite-deep">
                  {c.openProgram}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CallToAction title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}
