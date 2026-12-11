import { cn } from '@/lib/utils';

interface SectionLabelProps {
  number?: string;
  label?: string;
  theme?: 'dark' | 'light' | 'taupe';
}

export function SectionLabel({ number, label, theme = 'light' }: SectionLabelProps) {
  return (
    <div
      className={cn(
        'mb-6 font-sans text-label font-semibold text-accent',
        theme === 'light' ? 'text-accent' : 'text-accent',
      )}
    >
      {number && <span>{number}</span>}
      {number && label && <span className="mx-2 text-line">/</span>}
      {label && <span>{label}</span>}
    </div>
  );
}
