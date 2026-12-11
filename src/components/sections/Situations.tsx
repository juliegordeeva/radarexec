import { Link } from 'react-router-dom';
import { situationsContent } from '@/content/situations';
import { localizedTo, useLocale } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';

export function Situations() {
  const locale = useLocale();
  const c = situationsContent[locale];

  return (
    <Section id={c.meta.id} theme="light" label={c.meta.label}>
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Heading as="h2" className="max-w-md text-ink">
            {c.headline}
          </Heading>
          <BodyText className="mt-5 max-w-md">{c.subheadline}</BodyText>
        </div>

        <ul className="flex flex-col">
          {c.items.map((item) => (
            <li key={item.number} className="border-b border-line py-5 first:pt-0">
              <p className="font-sans text-body-mobile text-ink md:text-body">{item.text}</p>
              {item.linkLabel && item.linkTo && (
                <Link
                  to={localizedTo(item.linkTo, locale)}
                  className="mt-3 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
                >
                  {item.linkLabel} →
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
