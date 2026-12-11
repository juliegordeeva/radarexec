import { howWeWorkContent } from '@/content/howWeWork';
import { useLocale } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';

export function Process() {
  const c = howWeWorkContent[useLocale()];

  return (
    <Section id={c.meta.id} theme="light" label={c.meta.label}>
      <Heading as="h2" className="max-w-2xl text-ink">
        {c.headline}
      </Heading>
      <BodyText className="mt-5 max-w-prose">{c.body}</BodyText>

      <ol className="mt-12 grid list-none gap-8 md:grid-cols-2 lg:grid-cols-4">
        {c.steps.map((step) => (
          <li key={step.number} className="border-t border-line pt-4">
            <h3 className="font-display text-subheadline-mobile font-medium text-ink">{step.title}</h3>
            <p className="mt-2 font-sans text-body-mobile text-ink-secondary">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
