import { internationalContent } from '@/content/international';
import { useLocale } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';
import { assetUrl } from '@/lib/utils';

export function InternationalFlexibility() {
  const c = internationalContent[useLocale()];

  return (
    <Section id={c.meta.id} theme="taupe">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-start">
        <div>
          <Heading as="h2" className="max-w-2xl text-ink">
            {c.headline}
          </Heading>
          <div className="mt-6 space-y-5">
            {c.body.map((paragraph) => (
              <BodyText key={paragraph}>{paragraph}</BodyText>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="overflow-hidden border border-line bg-paper-surface">
            <img
              src={assetUrl('/images/international-experience.webp')}
              alt={c.imageAlt}
              width={960}
              height={600}
              className="aspect-[16/10] w-full object-cover object-[center_20%]"
              loading="lazy"
            />
          </div>
          <div className="flex gap-6 font-display text-3xl text-accent">
            {c.languages.map((lang) => (
              <span key={lang}>{lang}</span>
            ))}
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {c.tags.map((tag) => (
              <li key={tag} className="font-sans text-sm text-ink-secondary">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
