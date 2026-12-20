import { useEffect, useId, useRef, useState, type ReactElement } from 'react';
import { founderCard, founderPortfolio } from '@/content/founder';
import type { Locale } from '@/content/types';
import type { PortfolioBlock } from '@/content/founderPortfolio';
import { useLocale } from '@/i18n';
import { assetUrl, cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { EmailCta } from '@/components/ui/EmailCta';

function ChapterBlocks({ blocks }: { blocks: PortfolioBlock[] }) {
  return (
    <div className="mt-4 space-y-5">
      {blocks.map((block) => {
        if (block.type === 'publication') {
          return (
            <div key={block.url} className="border-t border-line pt-5">
              <h4 className="font-sans text-sm font-semibold text-ink">{block.heading}</h4>
              <a
                href={block.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block font-sans text-body-mobile text-accent underline-offset-2 hover:underline md:text-body"
              >
                {block.title}
              </a>
              <p className="mt-2 font-sans text-sm text-ink-secondary">{block.note}</p>
            </div>
          );
        }

        return (
          <div key={`${block.title}-${block.body.slice(0, 24)}`}>
            <h4 className="font-sans text-sm font-semibold text-ink">{block.title}</h4>
            <p className="mt-1.5 font-sans text-body-mobile text-ink-secondary md:text-body">
              {block.body}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export function FounderCard() {
  const pageLocale = useLocale();
  const card = founderCard[pageLocale];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const portfolioBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(true);
  const titleId = useId();
  const [dialogLang, setDialogLang] = useState<Locale>(pageLocale);
  const [emailKey, setEmailKey] = useState(0);
  const [emailDefaultOpen, setEmailDefaultOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState(card.emailSubject);
  const [emailLocale, setEmailLocale] = useState<Locale>(pageLocale);

  const portfolio = founderPortfolio[dialogLang];

  useEffect(() => {
    setDialogLang(pageLocale);
    setContactSubject(founderCard[pageLocale].emailSubject);
    setEmailLocale(pageLocale);
  }, [pageLocale]);

  const openPortfolio = () => {
    setDialogLang(pageLocale);
    const dialog = dialogRef.current;
    if (!dialog) return;
    restoreFocusRef.current = true;
    dialog.showModal();
    dialog.scrollTop = 0;
    closeBtnRef.current?.focus();
  };

  const closePortfolio = (returnFocus = true) => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    restoreFocusRef.current = returnFocus;
    dialog.close();
  };

  const openContactFromPortfolio = () => {
    setContactSubject(founderCard[dialogLang].emailSubject);
    setEmailLocale(dialogLang);
    setEmailDefaultOpen(true);
    setEmailKey((k) => k + 1);
    closePortfolio(false);
    requestAnimationFrame(() => {
      document
        .querySelector<HTMLElement>('[data-placement="founder-card"]')
        ?.focus();
    });
  };

  const goToChapter = (id: string) => {
    const chapter = dialogRef.current?.querySelector<HTMLElement>(`#${id}`);
    if (!chapter) return;
    chapter.scrollIntoView({ behavior: 'smooth', block: 'start' });
    chapter.focus();
  };

  const langButtons = (['ru', 'en'] as const).flatMap((lang, index): ReactElement[] => {
    const button = (
      <button
        key={lang}
        type="button"
        data-portfolio-language={lang}
        aria-pressed={dialogLang === lang}
        className={cn(
          'min-h-[44px] px-2 font-semibold uppercase',
          dialogLang === lang ? 'text-accent' : 'text-ink-secondary hover:text-ink',
        )}
        onClick={() => setDialogLang(lang)}
      >
        {lang.toUpperCase()}
      </button>
    );
    if (index === 0) return [button];
    return [
      <span key={`sep-${lang}`} className="text-ink-secondary" aria-hidden="true">
        /
      </span>,
      button,
    ];
  });

  return (
    <article
      id="yulia-gordeeva"
      className="scroll-mt-[5.5rem] grid grid-cols-1 gap-5 border-b border-line pb-8 md:grid-cols-[minmax(0,39fr)_minmax(0,55fr)] md:gap-x-[6%] md:gap-y-5"
      aria-labelledby={titleId}
    >
      <div className="md:col-start-2 md:row-start-1">
        <p className="font-sans text-sm font-semibold uppercase tracking-[0.065em] text-accent">
          {card.role}
        </p>
        <h2
          id={titleId}
          className="mt-2 font-display text-[clamp(2.04rem,6vw,2.52rem)] font-medium text-pretty text-ink md:text-[clamp(2.15rem,3.2vw,3.55rem)]"
        >
          {card.name}
        </h2>
      </div>

      <div className="md:col-start-1 md:row-span-2 md:row-start-1">
        <div className="aspect-[1/1.12] max-w-[420px] overflow-hidden border border-line bg-paper-surface sm:aspect-square md:aspect-[3/4] md:max-w-none">
          <img
            src={assetUrl(card.photo)}
            alt={card.photoAlt}
            width={682}
            height={1024}
            className="h-full w-full object-cover object-[50%_40%]"
            loading="lazy"
          />
        </div>
      </div>

      <div className="min-w-0 md:col-start-2 md:row-start-2">
        <div className="flex flex-col items-start gap-1.5 border-y border-line border-t-accent py-4 sm:flex-row sm:items-center sm:gap-5">
          <strong className="whitespace-nowrap font-display text-[2.9rem] font-normal leading-[1.07] tracking-[-0.04em] text-accent md:text-[clamp(2.4rem,3vw,3.25rem)]">
            {card.experienceHighlight}
          </strong>
          <span className="font-sans text-[1.15rem] leading-[1.36] text-ink">
            {card.experienceContinuation}
          </span>
        </div>

        <p className="mt-5 font-sans text-body-mobile leading-[1.46] text-ink-secondary md:text-body">
          {card.bio}
        </p>

        <p className="mt-5 font-sans text-sm font-bold uppercase tracking-[0.065em] text-accent">
          {card.expertiseLabel}
        </p>
        <ul className="mt-2.5 space-y-1.5">
          {card.expertise.map((item) => (
            <li
              key={item}
              className="relative pl-[23px] font-sans text-body-mobile leading-[1.35] text-ink before:absolute before:left-0 before:top-[0.66em] before:h-0.5 before:w-3 before:bg-[#ab7226] md:text-body"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col flex-wrap items-stretch gap-2 sm:flex-row sm:items-center sm:gap-x-[26px] sm:gap-y-2.5">
          <button
            ref={portfolioBtnRef}
            type="button"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-transparent bg-accent px-5 py-2.5 font-sans text-cta font-semibold text-white transition-colors duration-hover hover:bg-accent-deep sm:w-auto"
            aria-haspopup="dialog"
            aria-controls="founder-folio"
            onClick={openPortfolio}
          >
            {card.portfolioLabel}
          </button>
          <div className="w-full sm:w-auto">
            <EmailCta
              key={emailKey}
              context="founder"
              label={card.contactLabel}
              subjectOverride={contactSubject}
              localeOverride={emailLocale}
              theme="light"
              placement="founder-card"
              panel
              omitBody
              showHint
              defaultOpen={emailDefaultOpen}
              onOpenChange={(open) => {
                if (!open) {
                  setEmailDefaultOpen(false);
                  setEmailLocale(pageLocale);
                  setContactSubject(founderCard[pageLocale].emailSubject);
                }
              }}
              className="[&>button]:w-full sm:[&>button]:w-auto"
            />
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="founder-folio"
        lang={dialogLang}
        aria-labelledby="founder-folio-title"
        className="fixed inset-0 m-auto h-[92dvh] max-h-full w-[min(1140px,96vw)] max-w-full overflow-y-auto overscroll-contain border-0 bg-white p-0 text-ink open:flex open:flex-col [&::backdrop]:bg-[#071d2bc4]"
        onClose={() => {
          if (restoreFocusRef.current) {
            portfolioBtnRef.current?.focus();
          }
          restoreFocusRef.current = true;
        }}
      >
        <div className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b border-line bg-white px-5 py-3 md:px-8">
          <strong className="mr-auto font-sans text-base font-semibold text-ink">
            {portfolio.title}
          </strong>
          <div className="flex items-center gap-1 font-sans text-sm" role="group" aria-label="Язык / Language">
            {langButtons}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="inline-flex min-h-[44px] items-center gap-2 font-sans text-sm font-semibold text-ink-secondary hover:text-ink"
            aria-label={dialogLang === 'ru' ? 'Закрыть портфолио' : 'Close portfolio'}
            onClick={() => closePortfolio(true)}
          >
            {portfolio.closeLabel}
            <span aria-hidden="true" className="text-xl leading-none">
              ×
            </span>
          </button>
        </div>

        <div className="px-5 py-6 md:px-8 md:py-8">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.065em] text-accent">
            {portfolio.eyebrow}
          </p>
          <h2
            id="founder-folio-title"
            className="mt-2 font-display text-section-mobile font-medium text-ink md:text-section-desktop"
          >
            {portfolio.name}
          </h2>
          {portfolio.summary.map((paragraph) => (
            <p
              key={paragraph.slice(0, 48)}
              className="mt-4 max-w-prose font-sans text-body-mobile text-ink-secondary md:text-body"
            >
              {paragraph}
            </p>
          ))}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {portfolio.figures.map((figure) => (
              <div key={figure.label} className="border border-line px-4 py-3">
                <p className="font-display text-2xl font-medium text-accent">{figure.value}</p>
                <p className="mt-1 font-sans text-sm text-ink-secondary">{figure.label}</p>
              </div>
            ))}
          </div>

          <nav
            className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-y border-line py-3"
            aria-label={portfolio.tocLabel}
          >
            {portfolio.toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent underline-offset-2 hover:underline"
                onClick={(e) => {
                  e.preventDefault();
                  goToChapter(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-8 space-y-10">
            {portfolio.chapters.map((chapter) => (
              <section
                key={chapter.id}
                id={chapter.id}
                tabIndex={-1}
                className="scroll-mt-20 outline-none"
              >
                <h3 className="font-display text-subheadline-mobile font-medium text-ink md:text-subheadline">
                  {chapter.title}
                </h3>
                <ChapterBlocks blocks={chapter.blocks} />
              </section>
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-3 border-t border-line px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p className="font-sans text-sm text-ink-secondary">
            {founderCard[dialogLang].replyNote}
          </p>
          <Button type="button" variant="primary" theme="light" onClick={openContactFromPortfolio}>
            {portfolio.contactLabel}
          </Button>
        </div>
      </dialog>
    </article>
  );
}
