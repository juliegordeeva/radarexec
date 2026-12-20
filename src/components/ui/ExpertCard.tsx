import type { Expert } from '@/content/types';
import { useLocale } from '@/i18n';
import { assetUrl } from '@/lib/utils';

interface ExpertCardProps {
  expert: Expert;
}

const labels = {
  ru: { history: 'Опыт и образование' },
  en: { history: 'Experience and education' },
} as const;

export function ExpertCard({ expert }: ExpertCardProps) {
  const locale = useLocale();
  const t = labels[locale];
  const hasHistory = Boolean(expert.role || expert.education || (expert.experience && expert.experience.length > 0));

  return (
    <article className="flex h-full flex-col border-b border-line pb-8">
      {expert.photo && (
        <div className="aspect-[4/3] w-full overflow-hidden border border-line bg-paper-surface">
          <img
            src={assetUrl(expert.photo)}
            alt={`${expert.name} — ${expert.specialization}`}
            width={480}
            height={360}
            className="h-full w-full object-cover"
            style={{ objectPosition: expert.photoPosition ?? 'top' }}
            loading="lazy"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col pt-5">
        <h3 className="font-display text-subheadline-mobile font-medium text-ink">{expert.name}</h3>
        <p className="mt-1 font-sans text-sm font-semibold text-accent">{expert.specialization}</p>
        {expert.exampleTask && (
          <p className="mt-3 font-sans text-body-mobile text-ink-secondary md:text-body">
            {expert.exampleTask}
          </p>
        )}

        {hasHistory && (
          <details className="group mt-5">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center font-sans text-sm font-semibold text-accent marker:content-none [&::-webkit-details-marker]:hidden">
              <span>{t.history}</span>
              <span className="ml-2 text-ink-secondary transition-transform group-open:rotate-90" aria-hidden>
                ›
              </span>
            </summary>
            <div className="mt-3 space-y-4">
              {expert.role && (
                <p className="font-sans text-sm font-semibold text-ink">{expert.role}</p>
              )}
              {expert.experience && expert.experience.length > 0 && (
                <ul className="space-y-1.5">
                  {expert.experience.map((item) => (
                    <li key={item} className="font-sans text-sm text-ink-secondary">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {expert.education && (
                <p className="font-sans text-sm text-ink-secondary">{expert.education}</p>
              )}
            </div>
          </details>
        )}
      </div>
    </article>
  );
}
