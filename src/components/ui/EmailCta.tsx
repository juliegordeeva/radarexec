import { useCallback, useEffect, useId, useState } from 'react';
import { CONTACT_EMAIL } from '@/lib/contact';
import {
  buildMailto,
  emailUi,
  getEmailCopy,
  type EmailContext,
  type EmailVariant,
} from '@/content/emailCta';
import type { Locale } from '@/content/types';
import { useLocale } from '@/i18n';
import { Button } from '@/components/ui/Button';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

type EmailCtaProps = {
  context?: EmailContext;
  label?: string;
  subjectOverride?: string;
  /** Force UI + mailto language (e.g. portfolio language switch on Experts). */
  localeOverride?: Locale;
  theme?: 'dark' | 'light';
  className?: string;
  showAddress?: boolean;
  showHint?: boolean;
  placement?: string;
  /** Expandable panel under the button (default). Set false for legacy direct mailto. */
  panel?: boolean;
  /** Always show address, actions and SLA (home #contact). */
  inline?: boolean;
  showQuestion?: boolean;
  /** Omit body in mailto (subject only). Default true via buildMailto. */
  omitBody?: boolean;
  /** Optional subject choices inside the panel. */
  variants?: EmailVariant[];
  defaultVariantId?: string;
  /** Open the panel on mount (e.g. after closing the founder portfolio). */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function EmailCta({
  context = 'general',
  label,
  subjectOverride,
  localeOverride,
  theme = 'light',
  className,
  showAddress = true,
  showHint = true,
  placement,
  panel = true,
  inline = false,
  showQuestion = true,
  omitBody = true,
  variants,
  defaultVariantId,
  defaultOpen = false,
  onOpenChange,
}: EmailCtaProps) {
  const pageLocale = useLocale();
  const locale = localeOverride ?? pageLocale;
  const ui = emailUi[locale];
  const panelId = useId();
  const triggerId = `${panelId}-trigger`;
  const [open, setOpen] = useState(defaultOpen || inline);

  const setPanelOpen = useCallback(
    (next: boolean) => {
      if (inline) return;
      setOpen(next);
      onOpenChange?.(next);
      if (next) {
        trackEvent('example_open', {
          service_id: context,
          lang: localeOverride ?? pageLocale,
          placement: `${placement ?? 'email-cta'}-panel-open`,
        });
      }
    },
    [inline, onOpenChange, context, localeOverride, pageLocale, placement],
  );
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [activeVariant, setActiveVariant] = useState(
    defaultVariantId ?? variants?.[0]?.id ?? context,
  );

  const active =
    variants?.find((v) => v.id === activeVariant) ??
    ({ id: context, label: '', context } satisfies EmailVariant);

  const activeContext = active.context;
  const href = buildMailto(locale, activeContext, subjectOverride, { omitBody });
  const subject = subjectOverride ?? getEmailCopy(locale, activeContext).subject;
  const buttonLabel = label ?? ui.write;
  const question = getEmailCopy(locale, activeContext).question;

  useEffect(() => {
    if (!open || inline) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPanelOpen(false);
        document.getElementById(triggerId)?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, triggerId, inline, setPanelOpen]);

  useEffect(() => {
    if (!open || placement !== 'header') return;
    const trigger = document.getElementById(triggerId);
    const panel = document.getElementById(panelId);
    const dismissOutside = (event: Event) => {
      const target = event.target;
      if (target instanceof Node && !trigger?.contains(target) && !panel?.contains(target)) {
        setPanelOpen(false);
      }
    };
    const breakpoint = window.matchMedia('(min-width: 1024px)');
    const closeOnResize = () => setPanelOpen(false);
    breakpoint.addEventListener('change', closeOnResize);
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    return () => {
      breakpoint.removeEventListener('change', closeOnResize);
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('focusin', dismissOutside);
    };
  }, [open, placement, triggerId, panelId, setPanelOpen]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 2000);
      trackEvent('email_copy', {
        service_id: activeContext,
        lang: locale,
        placement: placement ?? 'email-cta',
      });
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  const trackClick = (suffix = '') =>
    trackEvent('email_click', {
      service_id: activeContext,
      lang: locale,
      placement: `${placement ?? 'email-cta'}${suffix}`,
    });

  const actionsBlock = (
    <div
      id={panelId}
      className={cn(
        'w-full max-w-md rounded-sm border border-line bg-[#F1F6F5] p-4',
        inline && 'mt-0',
        placement === 'header' &&
          'absolute right-0 top-full mt-3 max-h-[calc(100dvh-6rem)] min-w-[28rem] overflow-y-auto shadow-md',
      )}
      role="region"
      aria-label={buttonLabel}
    >
      {inline && showQuestion && question && (
        <p className="mb-3 font-sans text-sm text-ink-secondary">{question}</p>
      )}
      {showAddress && (
        <p className="font-sans text-sm text-ink">
          <a
            href={href}
            className="font-semibold text-accent underline-offset-2 hover:underline"
            onClick={() => trackClick(inline ? '-inline-address' : '-panel-address')}
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      )}
      <p className="mt-2 font-sans text-sm text-ink-secondary">
        <span className="font-semibold text-ink">{ui.subjectLabel}: </span>
        {subject}
      </p>

      {variants && variants.length > 1 && (
        <fieldset className="mt-3">
          <legend className="sr-only">{ui.subjectLabel}</legend>
          <div className="flex flex-col gap-1">
            {variants.map((variant) => (
              <label
                key={variant.id}
                className="flex min-h-[44px] cursor-pointer items-center gap-2 font-sans text-sm text-ink"
              >
                <input
                  type="radio"
                  name={`${panelId}-variant`}
                  checked={activeVariant === variant.id}
                  onChange={() => setActiveVariant(variant.id)}
                />
                {variant.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-4 flex flex-wrap gap-3">
        <Button variant="primary" theme={theme} href={href} onClick={() => trackClick()}>
          {ui.openMail}
        </Button>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
        >
          {copied ? ui.copied : ui.copy}
        </button>
        {!inline && (
          <button
            type="button"
            onClick={() => {
              setPanelOpen(false);
              document.getElementById(triggerId)?.focus();
            }}
            className="inline-flex min-h-[44px] items-center font-sans text-sm text-ink-secondary"
          >
            {ui.close}
          </button>
        )}
      </div>

      {(copyFailed || showHint) && (
        <p className="mt-3 font-sans text-sm text-ink-secondary" role="status" aria-live="polite">
          {copyFailed ? ui.copyFailed : showHint ? ui.hint : null}
        </p>
      )}
      {copied && !copyFailed && (
        <p className="mt-2 font-sans text-sm text-accent" role="status" aria-live="polite">
          {ui.copied}
        </p>
      )}
    </div>
  );

  if (inline) {
    return <div className={cn('flex flex-col items-start gap-3', className)}>{actionsBlock}</div>;
  }

  if (!panel) {
    return (
      <div className={cn('flex flex-col items-start gap-3', className)}>
        <Button
          variant="primary"
          theme={theme}
          href={href}
          data-email-context={activeContext}
          data-placement={placement}
          onClick={() => trackClick()}
        >
          {buttonLabel}
        </Button>
        {showAddress && (
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={href}
              className="font-sans text-sm text-ink-secondary underline-offset-2 hover:underline"
              onClick={() => trackClick('-address')}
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
        {copyFailed && <p className="font-sans text-sm text-ink-secondary">{ui.copyFailed}</p>}
        {showHint && <p className="font-sans text-sm text-ink-secondary">{ui.hint}</p>}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col items-start gap-3', className)}>
      <Button
        id={triggerId}
        variant="primary"
        theme={theme}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        data-email-context={activeContext}
        data-placement={placement}
        onClick={() => setPanelOpen(!open)}
      >
        {buttonLabel}
      </Button>

      {open && actionsBlock}
    </div>
  );
}
