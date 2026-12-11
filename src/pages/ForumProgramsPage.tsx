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

const copy = {
  ru: {
    ctaTitle: 'Кого вы хотите обучить и к какой работе подготовить?',
    ctaText: 'Опишите ситуацию — подскажем, какой формат Форума Новых Идей подойдёт.',
  },
  en: {
    ctaTitle: 'Who will take part, and what work are you preparing them for?',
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
      <Seo title={seo.title} description={seo.description} path="/forum-programs/" />
      <PageHero title={c.headline} subtitle={c.intro}>
        <Breadcrumbs
          items={[
            { label: nav[0].label, to: '/' },
            { label: c.meta.label },
          ]}
        />
      </PageHero>

      <section className="bg-paper py-section-y-sm md:py-section-y-md">
        <Container>
          <div className="grid gap-2">
            {c.programs.map((program) => (
              <Link
                key={program.id}
                to={localizedTo(`/forum-programs/${program.slug}/`, locale)}
                className="group block border-b border-line py-8 text-ink no-underline transition-colors duration-hover hover:text-accent"
              >
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <span className="font-sans text-sm font-semibold text-accent">{program.number}</span>
                  {program.status === 'draft' && program.statusLabel && (
                    <span className="font-sans text-sm text-ink-secondary">{program.statusLabel}</span>
                  )}
                </div>
                <Heading as="h3" className="mt-2 max-w-3xl text-ink group-hover:text-accent">
                  {program.title}
                </Heading>
                <BodyText className="mt-3 max-w-2xl">{program.summary}</BodyText>
                <p className="mt-5 font-sans text-sm font-semibold text-accent">{c.openProgram}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CallToAction title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}
