import { useState } from 'react';
import { spbsVisuals } from '@/content/spbsVisuals';
import { useLocale } from '@/i18n';
import { assetUrl, formatGroupedNumber } from '@/lib/utils';
import './figures.css';

type FigureKey = 'market' | 'channel' | 'onboarding';

const fileStem: Record<FigureKey, string> = {
  market: 'market-capacity',
  channel: 'channel-choice',
  onboarding: 'onboarding-trial',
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
          <div className="radar-table-scroll" tabIndex={0} role="region" aria-label={figure.title}>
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
  const format = (value: number) => formatGroupedNumber(value, locale);

  const limit = demand === capacity ? c.limitMatch : demand < capacity ? c.limitDemand : c.limitTeam;

  const revenueText = locale === 'ru' ? `${format(revenue)} ₽` : `RUB ${format(revenue)}`;

  return (
    <div>
      <StrategyFigure kind="market" />
      <div className="choice-brief">
        <h4>{locale === 'ru' ? 'Стоит ли удваивать команду?' : 'Should we double capacity?'}</h4>
        <p>
          {locale === 'ru'
            ? 'Если из 80 компаний договор подпишут 12, нынешняя команда справится. При 20 договорах нам не хватит 160 человеко-дней. Что выгоднее — нанять сотрудников, привлечь партнёра или расширять команду по мере поступления заказов?'
            : 'If 12 of the 80 prospects sign, the current team can handle the work. At 20 contracts, we are short of 160 staff days. Should we hire, bring in a partner or expand as contracts are secured?'}
        </p>
        <p>
          {locale === 'ru'
            ? 'При конверсии 25% восемь дополнительных договоров дадут 800 000 ₽ до вычета затрат. Чтобы понять, оправдан ли найм, вычтем переменные затраты и стоимость расширения за год. При конверсии 15% дополнительных заказов для новой команды не будет.'
            : 'At 25% conversion, the eight additional contracts are worth RUB 800,000 before costs. Deduct variable expenses and the annual cost of extra capacity. At 15%, the current team can handle all 12 contracts.'}
        </p>
      </div>
      <details className="radar-model" lang={locale}>
        <summary>{c.open}</summary>
        <p>{c.intro}</p>
        <div className="radar-controls">
          <label>
            {c.reachLabel}
            <b>{format(reach)}</b>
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
            <b>{format(capacity)}</b>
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
              <dd>{format(demand)}</dd>
            </div>
            <div>
              <dt>{c.contractsLabel}</dt>
              <dd>{format(contracts)}</dd>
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
  const ru = useLocale() === 'ru';
  return (
    <>
      <StrategyFigure kind="channel" />
      <div className="choice-brief">
        <h4>
          {ru ? 'Что изменится, если партнёр повысит комиссию?' : 'What if the partner raises its fee?'}
        </h4>
        <p>
          {ru
            ? 'Партнёр опережает прямой канал на 0,20 балла. Потеря одного балла по марже уменьшит итог на 0,45. Уточните комиссию. Согласуйте, какой марже в рублях соответствуют 2 и 3 балла и за сколько дней нужно заключить первую сделку, чтобы получить 5 баллов. Сравните прибыль при одинаковом объёме.'
            : 'The partner leads by 0.20 points. Losing one margin point costs 0.45 in total. Confirm the fee. Define the cash margins that merit scores of 2 and 3, and the number of days to a first sale that merits a 5. Compare profit at the same volume.'}
        </p>
        <p>
          {ru
            ? 'Если договор ограничивает доступ к клиентам, сначала решите, приемлемо ли это условие для компании.'
            : 'If the contract restricts customer access, decide whether that restriction is acceptable before scoring.'}
        </p>
      </div>
    </>
  );
}

export function OnboardingTrial() {
  return <StrategyFigure kind="onboarding" />;
}

export function ExpertKnowledge() {
  const ru = useLocale() === 'ru';
  const checks = ru
    ? [
        'Ценность. Сколько времени и денег экономит разбор спорного счёта за одну проверку? Сверяем срок и стоимость с обычным порядком.',
        'Редкость. Сравнения с двумя командами мало, чтобы судить обо всей отрасли.',
        'Сложность воспроизведения. Оцениваем, сколько времени и средств уйдёт на восстановление архива решений и обучение.',
        'Организация. Кто вправе применять метод, кто обучает сотрудников и проверяет результат?',
      ]
    : [
        'Value. How much time and money does resolving a disputed invoice in one review save compared with the usual process?',
        'Rarity. Two other teams are too small a basis for a sector-wide conclusion.',
        'Imitability. Estimate the time and cost to recreate the decision archive and train staff.',
        'Organisation. Who can use the method, train colleagues and check the outcome?',
      ];
  return (
    <section id="expert-knowledge" className="choice-brief">
      <h4>
        {ru
          ? 'Спорные счета умеет разбирать один эксперт. Есть ли здесь конкурентное преимущество?'
          : 'One expert handles disputed invoices. Is that a competitive advantage?'}
      </h4>
      <p>
        {ru
          ? 'Пример проверки по модели VRIO. Зависимость от одного человека уже видна. Чтобы оценить преимущество компании, нужны ещё четыре ответа.'
          : 'Illustrative VRIO review. We can see the reliance on one person. Assessing competitive advantage takes four further checks.'}
      </p>
      <ol className="rating-items">
        {checks.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ol>
    </section>
  );
}
