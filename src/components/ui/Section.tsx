import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Container } from './Container';
import { SectionLabel } from './SectionLabel';

type SectionTheme = 'dark' | 'light' | 'taupe' | 'paper';

interface SectionProps {
  id: string;
  children: ReactNode;
  theme?: SectionTheme;
  className?: string;
  number?: string;
  label?: string;
}

const themeClasses: Record<SectionTheme, string> = {
  dark: 'bg-paper-surface text-ink',
  light: 'bg-paper text-ink',
  taupe: 'bg-paper-surface text-ink',
  paper: 'bg-paper text-ink',
};

export function Section({
  id,
  children,
  theme = 'light',
  className,
  number,
  label,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-section-y-sm md:py-section-y-md xl:py-section-y',
        themeClasses[theme],
        className,
      )}
    >
      <Container>
        {(number || label) && <SectionLabel number={number} label={label} theme="light" />}
        {children}
      </Container>
    </section>
  );
}
