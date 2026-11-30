import { Link } from 'react-router-dom';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cn, scrollToSection } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary';
type ButtonTheme = 'dark' | 'light';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  theme?: ButtonTheme;
  href?: string;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  theme = 'dark',
  href,
  fullWidth,
  className,
  children,
  onClick,
  type = 'button',
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center border px-6 py-3 font-sans text-cta uppercase tracking-[0.08em] transition-colors duration-300 rounded-sm';

  const variants: Record<ButtonVariant, Record<ButtonTheme, string>> = {
    primary: {
      dark: 'border-ivory/20 bg-ivory text-graphite-deep hover:bg-champagne hover:border-champagne',
      light:
        'border-graphite-deep/20 bg-ivory text-graphite-deep hover:bg-champagne hover:border-champagne',
    },
    secondary: {
      dark: 'border-ivory/30 bg-transparent text-ivory hover:bg-ivory/5',
      light: 'border-graphite-deep/30 bg-transparent text-graphite-deep hover:bg-graphite-deep/5',
    },
  };

  const classes = cn(base, variants[variant][theme], fullWidth && 'w-full', className);

  if (href?.startsWith('mailto:') || href?.startsWith('http')) {
    const anchorProps = props as AnchorHTMLAttributes<HTMLAnchorElement>;

    return (
      <a
        href={href}
        className={classes}
        onClick={onClick as AnchorHTMLAttributes<HTMLAnchorElement>['onClick']}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  if (href?.startsWith('/')) {
    return (
      <Link to={href} className={classes} onClick={onClick as never}>
        {children}
      </Link>
    );
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (href?.startsWith('#')) {
      e.preventDefault();
      scrollToSection(href);
    }
    onClick?.(e);
  };

  return (
    <button type={type} className={classes} onClick={handleClick} {...props}>
      {children}
    </button>
  );
}
