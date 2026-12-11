import type { ReactNode } from 'react';
import { Container } from './Container';
import { Heading, BodyText } from './Typography';
import { SectionLabel } from './SectionLabel';

interface PageHeroProps {
  label?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

/** Светлый верхний блок внутренних страниц (аудит 11.12). */
export function PageHero({ label, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="border-b border-line bg-paper pt-28 pb-12 text-ink md:pt-32 md:pb-16">
      <Container>
        {children}
        {label && <SectionLabel label={label} theme="light" />}
        <Heading as="h1" className="mt-6 max-w-3xl text-ink">
          {title}
        </Heading>
        {subtitle && (
          <BodyText className="mt-6 max-w-prose text-ink-secondary">{subtitle}</BodyText>
        )}
      </Container>
    </section>
  );
}
