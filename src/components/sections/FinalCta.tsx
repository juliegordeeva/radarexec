import { finalCtaContent } from '@/content/finalCta';
import { useLocale } from '@/i18n';
import { Container } from '@/components/ui/Container';
import { Heading, BodyText } from '@/components/ui/Typography';
import { Reveal } from '@/components/ui/Reveal';
import { useInView } from '@/hooks/useInView';
import { EmailCta } from '@/components/ui/EmailCta';

export function FinalCta() {
  const { ref, isInView } = useInView<HTMLElement>();
  const c = finalCtaContent[useLocale()];

  return (
    <section
      id={c.meta.id}
      ref={ref}
      className="bg-graphite-deep py-section-y-sm text-ivory md:py-section-y-md xl:py-section-y"
    >
      <Container>
        <Reveal visible={isInView}>
          <Heading as="h2" className="max-w-3xl text-ivory">
            {c.headline}
          </Heading>
        </Reveal>
        <Reveal visible={isInView} delay={120} className="mt-8">
          <BodyText className="max-w-2xl text-stone-light">{c.body}</BodyText>
        </Reveal>
        <Reveal visible={isInView} delay={240} className="mt-12">
          <EmailCta
            context="general"
            label={c.ctas[0]?.label}
            theme="dark"
            placement="final-cta"
          />
        </Reveal>
      </Container>
    </section>
  );
}
