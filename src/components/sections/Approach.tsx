import { approachContent } from '@/content/approach';
import { useLocale } from '@/i18n';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Typography';

export function Approach() {
  const locale = useLocale();
  const c = approachContent[locale];

  return (
    <section id="approach" className="bg-paper pb-12 pt-14 md:pb-16 md:pt-14">
      <Container className="max-w-[1080px]">
        <Heading as="h2" className="max-w-[18ch] text-ink md:text-[clamp(2.4rem,4vw,3.55rem)] md:leading-[1.12]">
          {c.headline}
        </Heading>
        <p className="mt-5 max-w-[42rem] font-sans text-[clamp(1.15rem,2vw,1.55rem)] leading-snug text-ink-secondary">
          {c.principle}
        </p>
        <dl className="mt-10">
          {c.pairs.map((pair) => (
            <div
              key={pair.q}
              className="grid gap-3 border-t border-line py-6 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)] md:gap-10 md:py-8"
            >
              <dt className="font-display text-[clamp(1.35rem,2.2vw,1.875rem)] font-medium leading-snug text-ink">
                {pair.q}
              </dt>
              <dd className="font-sans text-[clamp(1.05rem,1.4vw,1.375rem)] leading-relaxed text-ink-secondary">
                {pair.a}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
