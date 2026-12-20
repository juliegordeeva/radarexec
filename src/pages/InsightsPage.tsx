import { Link } from 'react-router-dom';
import { Seo } from '@/app/Seo';
import {
  getInsightIssue,
  issueDate,
  insightMaterials,
  insightsSeo,
  insightsUi,
  parseInsightText,
  visibleInsightIssues,
} from '@/content/insights';
import { localizedTo, useLocale } from '@/i18n';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { Heading, BodyText } from '@/components/ui/Typography';
import { ChangeTimeline } from '@/components/insights/ChangeTimeline';
import { InsightsByline } from '@/components/insights/InsightsByline';
import { primaryNav } from '@/content/navigation';
import '@/components/insights/insights.css';

export function InsightsPage() {
  const locale = useLocale();
  const ui = insightsUi[locale];
  const seo = insightsSeo[locale];
  const materials = insightMaterials[locale];
  const nav = primaryNav[locale];
  const issues = visibleInsightIssues();
  const featured = issues[0] ? getInsightIssue(issues[0].slug) : undefined;
  const parsed = featured ? parseInsightText(locale === 'ru' ? featured.ru : featured.en) : null;
  const articleTo = featured
    ? localizedTo(`/insights/${featured.slug}/`, locale)
    : localizedTo('/insights/', locale);

  return (
    <>
      <Seo title={seo.indexTitle} description={seo.indexDescription} path="/insights/" />
      <section className="border-b border-line bg-paper pt-28 pb-6 md:pt-32">
        <Container>
          <Breadcrumbs
            items={[
              { label: nav[0].label, to: '/' },
              { label: ui.nav },
            ]}
          />
          <div className="mt-6 flex flex-col gap-4 border-b border-ink pb-5 md:flex-row md:items-end md:justify-between">
            <p className="font-display text-[1.9rem] font-medium tracking-[-0.04em] text-ink md:text-[2.4rem]">
              RADAR <span className="text-accent">Insights</span>
            </p>
            <nav className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm font-semibold text-accent" aria-label={ui.section}>
              {featured && <a href="#column">{ui.column}</a>}
              <a href="#library">{ui.library}</a>
              <a href="#news">{ui.news}</a>
            </nav>
          </div>
        </Container>
      </section>

      {featured && parsed && (
        <section id="column" className="scroll-mt-[5.5rem] bg-paper py-section-y-sm md:py-section-y-md">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              <div>
                <InsightsByline />
                <Heading as="h1" className="mt-5 max-w-3xl text-ink">
                  <Link to={articleTo} className="text-ink no-underline hover:text-accent">
                    {parsed.title}
                  </Link>
                </Heading>
                <BodyText className="mt-5 max-w-prose text-lg">{parsed.lead}</BodyText>
                {featured.publishedAt && <time className="mt-4 block text-sm text-ink-secondary" dateTime={featured.publishedAt}>{issueDate(featured.publishedAt, locale)}</time>}
          {featured.status === 'draft' && (
                  <p className="mt-4 font-sans text-sm text-ink-secondary">{ui.draftNote}</p>
                )}
                <p className="mt-6">
                  <Link
                    to={articleTo}
                    className="inline-flex min-h-[52px] items-center bg-accent px-6 font-sans text-base font-semibold text-white no-underline hover:bg-[#0b4543]"
                  >
                    {ui.read}
                  </Link>
                </p>
              </div>
              <ChangeTimeline />
            </div>
          </Container>
        </section>
      )}

      {!featured && (
        <section className="bg-paper py-section-y-sm">
          <Container>
            <Heading as="h1" className="text-ink">
              {ui.section}
            </Heading>
          </Container>
        </section>
      )}

      <section id="library" className="scroll-mt-[5.5rem] border-t border-line bg-paper py-section-y-sm md:py-section-y-md">
        <Container>
          <Heading as="h2" className="text-ink">
            {ui.library}
          </Heading>
          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <article>
              <p className="font-sans text-sm font-semibold uppercase tracking-[0.08em] text-accent">{ui.researchKicker}</p>
              <h3 className="mt-3 font-display text-2xl font-medium text-ink">{materials.research.title}</h3>
              <BodyText className="mt-3">{materials.research.summary}</BodyText>
              <p className="mt-5 border-l-[3px] border-champagne pl-5 font-display text-xl text-ink">
                {materials.research.originalTitle}
              </p>
              <p className="mt-2 font-sans text-sm text-ink-secondary">{materials.research.citation}</p>
              <p className="mt-4 flex flex-col gap-2">
                <a
                  href={materials.research.links[0]}
                  className="font-sans text-sm font-semibold text-accent"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.istina}
                </a>
                <a
                  href={materials.research.links[1]}
                  className="font-sans text-sm font-semibold text-accent"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.rudn}
                </a>
              </p>
            </article>
            <article id="model">
              <p className="font-sans text-sm font-semibold uppercase tracking-[0.08em] text-accent">{ui.modelKicker}</p>
              <h3 className="mt-3 font-display text-2xl font-medium text-ink">{materials.model.title}</h3>
              <BodyText className="mt-3">{materials.model.lead}</BodyText>
              <dl className="mt-5 space-y-3">
                {materials.model.steps.map(([term, detail]) => (
                  <div key={term} className="border-t border-line pt-3 md:grid md:grid-cols-[104px_1fr] md:gap-2">
                    <dt className="font-sans text-sm font-semibold text-accent">{term}</dt>
                    <dd className="mt-1 font-sans text-sm text-ink-secondary md:mt-0">{detail}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 font-sans text-sm text-ink-secondary">{materials.model.credit}</p>
              <p className="mt-4">
                <Link
                  to={localizedTo('/practices/market-research/', locale)}
                  className="font-sans text-sm font-semibold text-accent"
                >
                  {ui.practice} →
                </Link>
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section id="news" className="scroll-mt-[5.5rem] border-t border-line bg-paper py-section-y-sm md:py-section-y-md">
        <Container>
          <Heading as="h2" className="text-ink">
            {ui.news}
          </Heading>
          <article className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)]">
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.08em] text-accent">{materials.news.date}</p>
            <div>
              <h3 className="font-display text-2xl font-medium text-ink">{materials.news.title}</h3>
              <BodyText className="mt-3">{materials.news.body}</BodyText>
              <p className="mt-4">
                <a href="#model" className="font-sans text-sm font-semibold text-accent">
                  {ui.newsCta} →
                </a>
              </p>
            </div>
          </article>
        </Container>
      </section>
    </>
  );
}
