import { Link } from 'react-router-dom';
import { directionsContent } from '@/content/directions';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';
import { Reveal } from '@/components/ui/Reveal';
import { useInView } from '@/hooks/useInView';
import { scrollToSection } from '@/lib/utils';

export function Directions() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  const c = directionsContent.ru;

  return (
    <Section id={c.meta.id} theme="dark" label={c.meta.label}>
      <div ref={ref}>
        <Reveal visible={isInView}>
          <Heading as="h2" className="max-w-2xl text-ivory">
            {c.headline}
          </Heading>
        </Reveal>
        <Reveal visible={isInView} delay={80}>
          <BodyText className="mt-6 max-w-2xl text-stone-light">{c.intro}</BodyText>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {c.items.map((item, i) => {
            const isHash = item.href.startsWith('#');
            const className =
              'group flex h-full flex-col border border-ivory/10 bg-graphite-light/20 p-6 transition-colors hover:border-champagne/40 md:p-8';

            const inner = (
              <>
                <span className="font-mono text-label uppercase tracking-[0.14em] text-champagne">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-subheadline-mobile font-medium text-ivory md:text-subheadline">
                  {item.title}
                </h3>
                <p className="mt-4 flex-1 font-sans text-body-mobile leading-relaxed text-stone-light md:text-body">
                  {item.description}
                </p>
                <span className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-champagne transition-colors group-hover:text-ivory">
                  {item.ctaLabel} →
                </span>
              </>
            );

            return (
              <Reveal key={item.id} visible={isInView} delay={100 + i * 60}>
                {isHash ? (
                  <button
                    type="button"
                    className={`${className} w-full text-left`}
                    onClick={() => scrollToSection(item.href)}
                  >
                    {inner}
                  </button>
                ) : (
                  <Link to={item.href} className={className}>
                    {inner}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
