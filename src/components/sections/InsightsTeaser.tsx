import { Link } from 'react-router-dom';
import {
  insightMaterials,
  insightsUi,
  parseInsightText,
  visibleInsightIssues,
} from '@/content/insights';
import { localizedTo, useLocale } from '@/i18n';
import { Container } from '@/components/ui/Container';

export function InsightsTeaser() {
  const locale = useLocale();
  const issues = visibleInsightIssues();
  const issue = issues[0];
  if (!issue) return null;

  const ui = insightsUi[locale];
  const materials = insightMaterials[locale];
  const parsed = parseInsightText(locale === 'ru' ? issue.ru : issue.en);

  return (
    <section className="border-t border-line bg-paper py-8 md:py-10">
      <Container className="max-w-[1080px]">
        <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between md:gap-8">
          <p className="font-sans text-sm font-semibold text-accent">{ui.section}</p>
          <Link
            to={localizedTo(`/insights/${issue.slug}/`, locale)}
            className="font-display text-xl font-medium text-ink hover:text-accent md:flex-1"
          >
            {parsed.title || materials.heading}
          </Link>
          <Link
            to={localizedTo('/insights/', locale)}
            className="inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
          >
            {ui.all} →
          </Link>
        </div>
      </Container>
    </section>
  );
}
