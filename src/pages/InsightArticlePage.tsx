import { Link, useParams } from 'react-router-dom';
import { Seo } from '@/app/Seo';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  getInsightIssue,
  issueDate,
  insightMaterials,
  insightsUi,
  parseInsightText,
} from '@/content/insights';
import { localizedTo, useLocale } from '@/i18n';
import { absoluteUrl, localizedCanonical } from '@/lib/urls';
import { Container } from '@/components/ui/Container';
import { Heading, BodyText } from '@/components/ui/Typography';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmailCta } from '@/components/ui/EmailCta';
import { ChangeTimeline } from '@/components/insights/ChangeTimeline';
import { InsightsByline } from '@/components/insights/InsightsByline';
import { primaryNav } from '@/content/navigation';
import { trackEvent } from '@/lib/analytics';
import { NotFoundPage } from '@/pages/NotFoundPage';
import '@/components/insights/insights.css';

export function InsightArticlePage() {
  const locale = useLocale();
  const { slug = '' } = useParams<{ slug: string }>();
  const issue = getInsightIssue(slug);
  const ui = insightsUi[locale];
  const materials = insightMaterials[locale];
  const nav = primaryNav[locale];

  if (!issue) {
    return <NotFoundPage />;
  }

  const parsed = parseInsightText(locale === 'ru' ? issue.ru : issue.en);
  const path = `/insights/${issue.slug}/`;
  const canonical = absoluteUrl(localizedCanonical(path, locale));
  const questions = parsed.body.filter((paragraph) => paragraph.endsWith('?'));

  return (
    <>
      <Seo
        title={`${parsed.title} — RADAR Insights`}
        description={parsed.lead}
        path={path}
        ogType="article"
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: parsed.title,
          description: parsed.lead,
          author: {
            '@type': 'Person',
            name: materials.author,
          },
          publisher: {
            '@type': 'Organization',
            name: locale === 'ru' ? 'РАДАР EXECUTIVE' : 'RADAR EXECUTIVE',
          },
          url: canonical,
          inLanguage: locale,
          ...(issue.publishedAt
            ? { datePublished: issue.publishedAt, dateModified: issue.publishedAt }
            : {}),
        }}
      />

      <article className="bg-paper pt-28 pb-16 md:pt-32">
        <Container className="max-w-[1080px]">
          <Breadcrumbs
            items={[
              { label: nav[0].label, to: '/' },
              { label: ui.nav, to: '/insights/' },
              { label: parsed.title },
            ]}
          />
          <div className="mt-8">
            <InsightsByline />
          </div>
          <Heading as="h1" className="mt-5 max-w-3xl text-ink">
            {parsed.title}
          </Heading>
          <BodyText className="mt-5 max-w-prose text-lg">{parsed.lead}</BodyText>
          {issue.publishedAt && <time className="mt-4 block text-sm text-ink-secondary" dateTime={issue.publishedAt}>{issueDate(issue.publishedAt, locale)}</time>}
          {issue.status === 'draft' && (
            <p className="mt-4 font-sans text-sm text-ink-secondary">{ui.draftNote}</p>
          )}

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div className="insights-article-body max-lg:order-2 space-y-5">
              {parsed.body.map((paragraph) => {
                const isQuestion = paragraph.endsWith('?') && paragraph.length < 95;
                if (paragraph === questions[questions.length - 1]) {
                  return <blockquote key={paragraph}>{paragraph}</blockquote>;
                }
                if (isQuestion) {
                  return <h2 key={paragraph}>{paragraph}</h2>;
                }
                if (paragraph === parsed.body[parsed.body.length - 1]) {
                  return (
                    <p key={paragraph} className="font-sans text-sm text-ink-secondary">
                      {paragraph}
                    </p>
                  );
                }
                return <BodyText key={paragraph.slice(0, 48)}>{paragraph}</BodyText>;
              })}
            </div>
            <div className="max-lg:order-1">
              <ChangeTimeline />
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start gap-4">
            <Link
              to={localizedTo('/practices/strategy-facilitation/#team-alignment', locale)}
              className="inline-flex min-h-[44px] items-center font-sans text-base font-semibold text-accent"
              onClick={() =>
                trackEvent('example_open', {
                  service_id: issue.slug,
                  lang: locale,
                  placement: 'insights-change',
                })
              }
            >
              {ui.workshop} →
            </Link>
            <EmailCta
              context="insights-change"
              label={ui.discuss}
              omitBody
              showHint
              placement="insights-article"
            />
            <Link
              to={localizedTo('/insights/#column', locale)}
              className="inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-ink-secondary hover:text-accent"
            >
              {ui.back}
            </Link>
          </div>
        </Container>
      </article>
    </>
  );
}
