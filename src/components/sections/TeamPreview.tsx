import { Link } from 'react-router-dom';
import { expertsContent } from '@/content/experts';
import { ui } from '@/content/ui';
import { useLocale, localizedTo } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';
import { assetUrl } from '@/lib/utils';

export function TeamPreview() {
  const locale = useLocale();
  const c = expertsContent[locale];

  return (
    <Section id="team" theme="light" label={c.meta.label}>
      <Heading as="h2" className="max-w-2xl text-ink">
        {c.headline}
      </Heading>
      <BodyText className="mt-5 max-w-prose">{c.intro}</BodyText>

      <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {c.experts.map((expert) => {
          const proof = expert.experience?.[0];
          return (
            <li key={expert.id} className="flex gap-5">
              {expert.photo && (
                <img
                  src={assetUrl(expert.photo)}
                  alt={`${expert.name} — ${expert.specialization}`}
                  width={112}
                  height={112}
                  className="size-24 shrink-0 rounded-sm border border-line object-cover md:size-28"
                  style={{ objectPosition: expert.photoPosition ?? 'top' }}
                  loading="lazy"
                />
              )}
              <div>
                <p className="font-display text-subheadline-mobile font-medium text-ink">{expert.name}</p>
                <p className="mt-1 font-sans text-sm text-ink-secondary">{expert.specialization}</p>
                {proof && (
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-secondary">{proof}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <Link
        to={localizedTo('/experts/', locale)}
        className="mt-10 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
      >
        {ui[locale].viewAllExperts} →
      </Link>
    </Section>
  );
}
