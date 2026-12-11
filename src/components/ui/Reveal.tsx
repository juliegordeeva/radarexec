import { cn } from '@/lib/utils';

interface RevealProps {
  children: React.ReactNode;
  visible?: boolean;
  className?: string;
  delay?: number;
}

/** No-op wrapper: content is visible on first paint (audit 11.12). */
export function Reveal({ children, className }: RevealProps) {
  return <div className={cn(className)}>{children}</div>;
}
