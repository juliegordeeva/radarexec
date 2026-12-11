import type { Expert } from '@/content/types';
import { useLocale } from '@/i18n';
import { assetUrl } from '@/lib/utils';

interface ExpertCardProps {
  expert: Expert;
}

const labels = {
  ru: { education: 'Образование', experience: 'Опыт' },
  en: { education: 'Education', experience: 'Experience' },
} as const;

export function ExpertCard({ expert }: ExpertCardProps) {
  const t = labels[useLocale()];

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
        <p className="mt-1 font-sans text-sm font-semibold text-accent">{expert.role}</p>
        <p className="mt-3 font-sans text-body-mobile text-ink-secondary">{expert.specialization}</p>

        {expert.education && (
          <div className="mt-5">
            <p className="font-sans text-sm font-semibold text-ink">{t.education}</p>
            <p className="mt-1 font-sans text-sm text-ink-secondary">{expert.education}</p>
          </div>
        )}

        {expert.experience && expert.experience.length > 0 && (
          <div className="mt-5">
            <p className="font-sans text-sm font-semibold text-ink">{t.experience}</p>
            <ul className="mt-1 space-y-1.5">
              {expert.experience.map((item) => (
                <li key={item} className="font-sans text-sm text-ink-secondary">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
