import { researchHighlightContent } from '@/content/research';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';
import { EmailCta } from '@/components/ui/EmailCta';
import { Reveal } from '@/components/ui/Reveal';
import { useInView } from '@/hooks/useInView';
import { ThinLine } from '@/components/ui/ThinLine';
import { cn } from '@/lib/utils';

export function ResearchHighlight() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  const c = researchHighlightContent.ru;

  return (
    <Section id={c.meta.id} theme="light" label={c.meta.label}>
      <div ref={ref}>
        <Reveal visible={isInView}>
          <p className="mb-4 font-mono text-label uppercase tracking-[0.14em] text-champagne-deep">
            {c.eyebrow}
          </p>
          <Heading as="h2" className="max-w-3xl">
            {c.headline}
          </Heading>
        </Reveal>
        <Reveal visible={isInView} delay={80}>
          <BodyText className="mt-6 max-w-3xl text-graphite-deep/75">{c.intro}</BodyText>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal visible={isInView} delay={120}>
            <h3 className="font-display text-subheadline-mobile font-medium text-graphite-deep md:text-subheadline">
              {c.processLabel}
            </h3>
            <p className="mt-3 font-sans text-sm text-graphite-deep/65">{c.processIntro}</p>
            <ol className="mt-8 space-y-4">
              {c.processSteps.map((step) => (
                <li key={step.number} className="flex gap-4">
                  <span className="mt-0.5 shrink-0 font-mono text-label text-champagne-deep">
                    {step.number}
                  </span>
                  <span className="font-sans text-body-mobile text-graphite-deep/85 md:text-body">
                    {step.text}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal visible={isInView} delay={180}>
            <div className="border border-champagne/25 bg-taupe/20 p-6 md:p-8">
              <h3 className="font-display text-subheadline-mobile font-medium text-graphite-deep">
                {c.outcomesLabel}
              </h3>
              <ul className="mt-6 space-y-3">
                {c.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 font-sans text-body-mobile text-graphite-deep/80 md:text-body"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <ThinLine className="my-14" />

        <Reveal visible={isInView} delay={200}>
          <Heading as="h3" className="max-w-2xl text-graphite-deep">
            {c.packagesLabel}
          </Heading>
          <BodyText className="mt-4 max-w-2xl text-graphite-deep/70">{c.packagesIntro}</BodyText>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {c.packages.map((pack) => (
              <article
                key={pack.id}
                className={cn(
                  'flex flex-col border p-6 md:p-7',
                  pack.featured
                    ? 'border-champagne/50 bg-graphite-deep text-ivory'
                    : 'border-graphite-deep/10 bg-white/50 text-graphite-deep',
                )}
              >
                <span
                  className={cn(
                    'font-mono text-label uppercase tracking-[0.14em]',
                    pack.featured ? 'text-champagne' : 'text-champagne-deep',
                  )}
                >
                  {pack.number}
                </span>
                <h4 className="mt-4 font-display text-subheadline-mobile font-medium">{pack.title}</h4>
                <p
                  className={cn(
                    'mt-3 flex-1 font-sans text-body-mobile leading-relaxed',
                    pack.featured ? 'text-stone-light' : 'text-graphite-deep/75',
                  )}
                >
                  {pack.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <EmailCta context="market-research" label={c.packageCta} theme="light" placement="research-highlight" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
