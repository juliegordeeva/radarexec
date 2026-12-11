import { cn } from '@/lib/utils';

interface ThinLineProps {
  className?: string;
  animate?: boolean;
  visible?: boolean;
}

export function ThinLine({ className }: ThinLineProps) {
  return <div className={cn('h-px bg-line', className)} />;
}
