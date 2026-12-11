import { useState } from 'react';
import { CONTACT_EMAIL } from '@/lib/contact';
import { buildMailto, emailUi, type EmailContext } from '@/content/emailCta';
import { useLocale } from '@/i18n';
import { Button } from '@/components/ui/Button';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

type EmailCtaProps = {
  context?: EmailContext;
  label?: string;
  subjectOverride?: string;
  theme?: 'dark' | 'light';
  className?: string;
  showAddress?: boolean;
  showHint?: boolean;
  placement?: string;
};

/** Mailto + копируемый адрес; без имитации «заявка отправлена». */
export function EmailCta({
  context = 'general',
  label,
  subjectOverride,
  theme = 'light',
  className,
  showAddress = true,
  showHint = true,
  placement,
}: EmailCtaProps) {
  const locale = useLocale();
  const ui = emailUi[locale];
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const href = buildMailto(locale, context, subjectOverride);
  const buttonLabel = label ?? ui.write;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 2000);
      trackEvent('email_copy', {
        service_id: context,
        lang: locale,
        placement: placement ?? 'email-cta',
      });
    } catch {
      setCopied(false);
      setCopyFailed(true);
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
        onClick={() =>
          trackEvent('email_click', {
            service_id: context,
            lang: locale,
            placement: placement ?? 'email-cta',
          })
        }
      >
        {buttonLabel}
      </Button>
      {showAddress && (
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={href}
            className="font-sans text-sm text-ink-secondary underline-offset-2 hover:underline"
            onClick={() =>
              trackEvent('email_click', {
                service_id: context,
                lang: locale,
                placement: `${placement ?? 'email-cta'}-address`,
              })
            }
          >
            {CONTACT_EMAIL}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] font-sans text-sm font-semibold text-accent transition-colors duration-hover hover:text-accent-deep"
          >
            {copied ? ui.copied : ui.copy}
          </button>
        </div>
      )}
      {copyFailed && (
        <p className="font-sans text-sm text-ink-secondary">
          {locale === 'ru' ? 'Выделите и скопируйте адрес' : 'Select and copy the address'}
        </p>
      )}
      {showHint && <p className="font-sans text-sm text-ink-secondary">{ui.hint}</p>}
    </div>
  );
}
