import type { ReactNode } from 'react';
import { Container } from './Container';
import { Heading, BodyText } from './Typography';
import { SectionLabel } from './SectionLabel';

interface PageHeroProps {
  label?: string;
  title: string;
  subtitle?: string;
  /** Breadcrumbs / nav — rendered before the H1 */
  nav?: ReactNode;
  /** CTA / actions — rendered after the subtitle */
  actions?: ReactNode;
  /** @deprecated Prefer `nav` / `actions`. Treated as nav when `nav` is omitted. */
  children?: ReactNode;
}

/** Светлый верхний блок внутренних страниц (аудит 11.12). */
export function PageHero({ label, title, subtitle, nav, actions, children }: PageHeroProps) {
  const navContent = nav ?? children;

  return (
    <section className="border-b border-line bg-paper pt-28 pb-12 text-ink md:pt-32 md:pb-16">
      <Container>
        {navContent}
        {label && <SectionLabel label={label} theme="light" />}
        <Heading as="h1" className="mt-6 max-w-3xl text-ink">
          {title}
        </Heading>
        {subtitle && (
          <BodyText className="mt-6 max-w-prose text-ink-secondary">{subtitle}</BodyText>
        )}
        {actions}
      </Container>
    </section>
  );
}
