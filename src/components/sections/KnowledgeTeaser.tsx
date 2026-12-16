import { Link } from 'react-router-dom';
import { homeKnowledgeTeaser } from '@/content/homeExtras';
import { localizedTo, useLocale } from '@/i18n';
import { Container } from '@/components/ui/Container';
import { assetUrl } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

function renderQuote(quote: string) {
  const parts = quote.split(/(\*[^*]+\*)/g);
  return parts.map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <em key={i} className="text-accent not-italic" style={{ fontStyle: 'italic', color: '#00635E' }}>
        {part.slice(1, -1)}
      </em>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function KnowledgeTeaser() {
  const locale = useLocale();
  const c = homeKnowledgeTeaser[locale];

  return (
    <section id="knowledge" className="bg-paper py-section-y-sm md:py-section-y-md">
      <Container className="max-w-[1080px]">
        <p className="font-sans text-sm font-semibold uppercase tracking-wide text-accent">{c.eyebrow}</p>
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
          <div>
            <blockquote className="font-display text-[clamp(1.6rem,3vw,2.35rem)] font-medium leading-snug text-ink">
              {renderQuote(c.quote)}
            </blockquote>
            <p className="mt-6 max-w-prose font-sans text-lg text-ink-secondary">{c.question}</p>
            <Link
              to={localizedTo(c.to, locale)}
              className="mt-6 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
              onClick={() =>
                trackEvent('example_open', {
                  service_id: 'knowledge-management',
                  lang: locale,
                  placement: 'home-knowledge',
                })
              }
            >
              {c.linkLabel} →
            </Link>
          </div>
          <figure className="overflow-hidden border border-line bg-paper-surface">
            <img
              src={assetUrl('images/cover.webp')}
              alt={
                locale === 'ru'
                  ? 'Три бумажных профиля, фрагмент чертежа и разомкнутый золотой круг.'
                  : 'Three paper profiles, a fragment of a technical drawing and an open gold circle.'
              }
              width={1536}
              height={1024}
              className="aspect-[3/2] h-auto w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
