import { Link } from 'react-router-dom';
import type { FormatItem } from '@/content/types';
import { formatDiagrams } from '@/content/formatDiagrams';
import { formatCatalogExtras } from '@/content/formats';
import { useLocale, localizedTo } from '@/i18n';
import { EmailCta } from '@/components/ui/EmailCta';
import { assetUrl } from '@/lib/utils';
import type { EmailContext } from '@/content/emailCta';

interface FormatCardProps {
  format: FormatItem;
  showDiagram?: boolean;
}

const labels = {
  ru: {
    situation: 'Ситуация',
    whatWeDo: 'Что делаем',
    example: 'Пример',
    serviceLink: 'Посмотреть пример',
  },
  en: {
    situation: 'Situation',
    whatWeDo: 'What we do',
    example: 'Example',
    serviceLink: 'View the example',
  },
} as const;

const formatEmailContext: Record<string, EmailContext> = {
  'unified-top-team': 'format-unified-top-team',
  'strategic-sessions': 'format-strategic-sessions',
  'knowledge-management': 'format-knowledge-management',
  'redistributed-teams': 'format-redistributed-teams',
  'multigen-teams': 'format-multigen-teams',
  'radar-races': 'format-radar-races',
};

const exampleLabels: Record<string, readonly [string, string]> = {
  'unified-top-team': ['Матрица интересов участников', 'Workshop stakeholder table'],
  'strategic-sessions': ['Дашборд контрольной встречи', 'Management review dashboard'],
  'knowledge-management': ['Карточка нестандартной скидки', 'A discount exception from the knowledge base'],
  'redistributed-teams': ['Проверка передачи задач', 'Checking a handover'],
  'multigen-teams': ['Как коллеги учатся друг у друга', 'How colleagues teach each other'],
  'radar-races': ['Как готовим обсуждение после гонки', 'How we prepare the post-race discussion'],
};

export function FormatCard({ format, showDiagram = true }: FormatCardProps) {
  const locale = useLocale();
  const t = labels[locale];
  const diagram = formatDiagrams[format.id];
  const extra = formatCatalogExtras[format.id]?.[locale];
  const emailContext = formatEmailContext[format.id] ?? 'general';

  return (
    <article
      id={`format-${format.id}`}
      className="flex h-full flex-col border-b border-line py-8 first:pt-0 md:py-10"
    >
      {showDiagram && diagram && (
        <div className="mb-6 aspect-[16/9] overflow-hidden border border-line bg-paper-surface">
          <img
            src={assetUrl(diagram.src)}
            alt={diagram.alt[locale]}
            width={960}
            height={540}
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
        </div>
      )}

      <h3 className="font-display text-subheadline-mobile font-medium text-ink md:text-subheadline">
        {format.title}
      </h3>

      <dl className="mt-5 space-y-4 text-body-mobile">
        <div>
          <dt className="font-sans text-sm font-semibold text-accent">{t.situation}</dt>
          <dd className="mt-1 font-sans text-ink-secondary">{format.situation}</dd>
        </div>
        <div>
          <dt className="font-sans text-sm font-semibold text-accent">{t.whatWeDo}</dt>
          <dd className="mt-1 font-sans text-ink-secondary">{format.whatWeDo}</dd>
        </div>
        {extra && (
          <div>
            <dt className="font-sans text-sm font-semibold text-accent">{t.example}</dt>
            <dd className="mt-1 font-sans text-ink-secondary">{extra.example}</dd>
            <Link
              to={localizedTo(extra.serviceAnchor, locale)}
              className="mt-2 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
            >
              {exampleLabels[format.id]?.[locale === 'ru' ? 0 : 1] ?? t.serviceLink} →
            </Link>
          </div>
        )}
      </dl>

      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm text-ink-secondary">
        <span>{format.format}</span>
        <span>{format.forWhom}</span>
      </div>

      <div className="mt-6 pt-2">
        <EmailCta
          context={emailContext}
          label={format.cta.label}
          theme="light"
          showHint
          panel
          omitBody
          placement={`format-${format.id}`}
        />
      </div>
    </article>
  );
}
