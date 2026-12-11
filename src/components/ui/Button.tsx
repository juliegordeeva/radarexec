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
  theme = 'light',
  href,
  fullWidth,
  className,
  children,
  onClick,
  type = 'button',
  ...props
}: ButtonProps) {
  const base =
    'inline-flex min-h-[44px] items-center justify-center px-5 py-2.5 font-sans text-cta font-semibold tracking-normal transition-colors duration-hover rounded-sm';

  const variants: Record<ButtonVariant, Record<ButtonTheme, string>> = {
    primary: {
      dark: 'border border-transparent bg-accent text-white hover:bg-accent-deep',
      light: 'border border-transparent bg-accent text-white hover:bg-accent-deep',
    },
    secondary: {
      dark: 'border border-line bg-transparent text-ink hover:border-accent hover:text-accent',
      light: 'border border-line bg-transparent text-ink hover:border-accent hover:text-accent',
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

  if (href?.startsWith('#')) {
    return (
      <a
        href={href}
        className={classes}
        onClick={(e) => {
          e.preventDefault();
          scrollToSection(href);
          onClick?.(e as never);
        }}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
