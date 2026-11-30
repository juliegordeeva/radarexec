import { useState } from 'react';
import { CONTACT_EMAIL } from '@/lib/contact';
import { buildMailto, emailUi, type EmailContext } from '@/content/emailCta';
import { useLocale } from '@/i18n';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type EmailCtaProps = {
  context?: EmailContext;
  label?: string;
  subjectOverride?: string;
  theme?: 'dark' | 'light';
  className?: string;
  showAddress?: boolean;
  placement?: string;
};

/** Почтовый путь по ТЗ: mailto + копируемый адрес, без имитации «заявка отправлена». */
export function EmailCta({
  context = 'general',
  label,
  subjectOverride,
  theme = 'dark',
  className,
  showAddress = true,
  placement,
}: EmailCtaProps) {
  const locale = useLocale();
  const ui = emailUi[locale];
  const [copied, setCopied] = useState(false);
  const href = buildMailto(locale, context, subjectOverride);
  const buttonLabel = label ?? ui.write;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
      if (placement && typeof window !== 'undefined' && 'ym' in window) {
        // optional analytics hook — no PII
      }
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={cn('flex flex-col items-start gap-3', className)}>
      <Button
        variant="primary"
        theme={theme}
        href={href}
        data-email-context={context}
        data-placement={placement}
      >
        {buttonLabel}
      </Button>
      {showAddress && (
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={href}
            className={cn(
              'font-mono text-sm underline-offset-2 hover:underline',
              theme === 'dark' ? 'text-stone-light' : 'text-graphite-deep/80',
            )}
          >
            {CONTACT_EMAIL}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              'font-mono text-xs uppercase tracking-[0.12em] transition-colors',
              theme === 'dark' ? 'text-champagne hover:text-ivory' : 'text-champagne-deep hover:text-graphite-deep',
            )}
          >
            {copied ? ui.copied : ui.copy}
          </button>
        </div>
      )}
      <p
        className={cn(
          'font-sans text-sm',
          theme === 'dark' ? 'text-stone' : 'text-graphite-deep/60',
        )}
      >
        {ui.hint}
      </p>
    </div>
  );
}
