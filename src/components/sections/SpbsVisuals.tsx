import { useMemo, useState } from 'react';
import { spbsVisuals } from '@/content/spbsVisuals';
import { useLocale } from '@/i18n';
import { assetUrl } from '@/lib/utils';
import './figures.css';

type FigureKey = 'market' | 'channel' | 'onboarding' | 'knowledge';

const fileStem: Record<FigureKey, string> = {
  market: 'market-capacity',
  channel: 'channel-choice',
  onboarding: 'onboarding-trial',
  knowledge: 'expert-knowledge',
};

function StrategyFigure({ kind }: { kind: FigureKey }) {
  const locale = useLocale();
  const figure = spbsVisuals[locale][kind];
  const stem = fileStem[kind];
  const wideSrc = assetUrl(`/images/strategy/${locale}/${stem}-wide.svg`);
  const mobileSrc = assetUrl(`/images/strategy/${locale}/${stem}-mobile.svg`);

  return (
    <section id={figure.id} className="mt-10 scroll-mt-[5.5rem]">
      <h3 className="radar-art-title">{figure.title}</h3>
      <figure className="radar-figure" lang={locale}>
        <picture>
          <source
            media="(max-width: 700px)"
            srcSet={mobileSrc}
            width={figure.mobile.w}
            height={figure.mobile.h}
          />
          <img
            src={wideSrc}
            width={figure.wide.w}
            height={figure.wide.h}
            loading="lazy"
            decoding="async"
            alt={figure.alt}
          />
        </picture>
        <figcaption>{figure.caption}</figcaption>
        <details className="radar-data">
          <summary>{figure.tableSummary}</summary>
          <div
            className="radar-table-scroll"
            tabIndex={0}
            role="region"
            aria-label={figure.title}
          >
            <table>
              <caption>{figure.title}</caption>
              <thead>
                <tr>
                  {figure.headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {figure.rows.map((row) => (
                  <tr key={row.join('|')}>
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={cell} scope="row">
                          {cell}
                        </th>
                      ) : (
                        <td key={`${row[0]}-${i}`}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>{figure.afterTable}</p>
        </details>
      </figure>
    </section>
  );
}

export function MarketCapacity() {
  const locale = useLocale();
  const c = spbsVisuals[locale].capacity;
  const [reach, setReach] = useState(80);
  const [capacity, setCapacity] = useState(12);

  const demand = Math.floor(reach * 0.25);
  const contracts = Math.min(demand, capacity);
  const revenue = contracts * 100_000;
  const number = useMemo(
    () => new Intl.NumberFormat(locale === 'ru' ? 'ru-RU' : 'en-GB'),
    [locale],
  );

  const limit =
    demand === capacity ? c.limitMatch : demand < capacity ? c.limitDemand : c.limitTeam;

  const revenueText =
    locale === 'ru' ? `${number.format(revenue)} ₽` : `RUB ${number.format(revenue)}`;

  return (
    <div>
      <StrategyFigure kind="market" />
      <details className="radar-model" lang={locale}>
        <summary>{c.open}</summary>
        <p>{c.intro}</p>
        <div className="radar-controls">
          <label>
            {c.reachLabel}
            <b>{number.format(reach)}</b>
            <input
              type="range"
              min={0}
              max={400}
              step={1}
              value={reach}
              onChange={(e) => setReach(Number(e.target.value))}
            />
          </label>
          <label>
            {c.capacityLabel}
            <b>{number.format(capacity)}</b>
            <input
              type="range"
              min={0}
              max={40}
              step={1}
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
            />
          </label>
        </div>
        <div className="radar-result" role="status" aria-live="polite" aria-atomic="true">
          <dl>
            <div>
              <dt>{c.demandLabel}</dt>
              <dd>{number.format(demand)}</dd>
            </div>
            <div>
              <dt>{c.contractsLabel}</dt>
              <dd>{number.format(contracts)}</dd>
            </div>
            <div>
              <dt>{c.revenueLabel}</dt>
              <dd>{revenueText}</dd>
            </div>
          </dl>
          <p>{limit}</p>
        </div>
        <button
          type="button"
          className="radar-reset"
          onClick={() => {
            setReach(80);
            setCapacity(12);
          }}
        >
          {c.reset}
        </button>
      </details>
    </div>
  );
}

export function ChannelChoice() {
  return <StrategyFigure kind="channel" />;
}

export function OnboardingTrial() {
  return <StrategyFigure kind="onboarding" />;
}

export function ExpertKnowledge() {
  return <StrategyFigure kind="knowledge" />;
}
