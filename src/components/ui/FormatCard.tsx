import type { FormatItem } from '@/content/types';
import { formatDiagrams } from '@/content/formatDiagrams';
import { useLocale } from '@/i18n';
import { EmailCta } from '@/components/ui/EmailCta';
import { assetUrl } from '@/lib/utils';
import type { EmailContext } from '@/content/emailCta';

interface FormatCardProps {
  format: FormatItem;
}

const labels = {
  ru: { situation: 'Ситуация', whatWeDo: 'Что делаем' },
  en: { situation: 'Situation', whatWeDo: 'What we do' },
} as const;

function emailContextForFormat(id: string): EmailContext {
  if (id === 'radar-races') return 'radar-races';
  if (id === 'knowledge-management') return 'knowledge-management';
  if (id === 'unified-top-team' || id === 'strategic-sessions') return 'strategy-facilitation';
  if (id === 'redistributed-teams' || id === 'multigen-teams') return 'employee-onboarding';
  return 'general';
}

export function FormatCard({ format }: FormatCardProps) {
  const locale = useLocale();
  const t = labels[locale];
  const diagram = formatDiagrams[format.id];

  return (
    <article className="flex h-full flex-col border border-champagne/20 bg-graphite-light/40 p-6 md:p-8">
      {diagram && (
        <div className="mb-6 overflow-hidden border border-champagne/15 bg-graphite-deep/40">
          <img
            src={assetUrl(diagram.src)}
            alt={diagram.alt[locale]}
            className="w-full object-cover object-center"
            loading="lazy"
          />
        </div>
      )}

      <span className="font-mono text-label uppercase tracking-[0.14em] text-champagne/70">
        {format.number}
      </span>
      <h3 className="mt-4 font-display text-subheadline-mobile font-medium text-ivory md:text-subheadline">
        {format.title}
      </h3>

      <dl className="mt-6 space-y-4 text-body-mobile">
        <div>
          <dt className="font-mono text-label uppercase tracking-[0.12em] text-stone">
            {t.situation}
          </dt>
          <dd className="mt-1 font-sans text-stone-light">{format.situation}</dd>
        </div>
        <div>
          <dt className="font-mono text-label uppercase tracking-[0.12em] text-stone">
            {t.whatWeDo}
          </dt>
          <dd className="mt-1 font-sans text-stone-light">{format.whatWeDo}</dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-label uppercase tracking-[0.1em] text-champagne/70">
        <span>{format.format}</span>
        <span className="text-stone">{format.forWhom}</span>
      </div>

      <div className="mt-8 pt-2">
        <EmailCta
          context={emailContextForFormat(format.id)}
          label={format.cta.label}
          theme="dark"
          showAddress={false}
          placement={`format-${format.id}`}
        />
      </div>
    </article>
  );
}
