import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  averageTenths,
  formatScore,
  teamSessionCases,
  teamSessionCopy,
  teamSessionSeries,
} from '@/content/teamSession';
import { useLocale } from '@/i18n';

type Priority = 'contracts' | 'launch';
type Stage = 0 | 1 | 2;

function ScoreChart({ mode }: { mode: 'pre' | 'post' }) {
  const locale = useLocale();
  const score = (n: number) => (locale === 'ru' ? formatScore(n).replace('.', ',') : formatScore(n));
  const t = teamSessionCopy[locale];
  const beforeOnly = mode === 'pre';

  return (
    <section className="rounded-sm border border-line bg-white p-4 md:p-5">
      <h3 className="font-display text-xl text-ink">{t.diagnosis}</h3>
      <p className="mt-2 font-sans text-sm text-ink-secondary">
        {beforeOnly ? t.unit.split('. ').slice(0, 2).join('. ') + '.' : t.unit}
      </p>
      {!beforeOnly && (
        <p className="alignment-index">
          <b>
            {t.index} · {score(averageTenths(teamSessionSeries.map((row) => row[0])))} →{' '}
            {score(averageTenths(teamSessionSeries.map((row) => row[1])))}
          </b>
          <br />
          {locale === 'ru'
            ? 'Среднее шести оценок по пятибалльной шкале. Исполнение договорённостей проверяем отдельно.'
            : 'The mean of six ratings on a five-point scale. We check delivery against commitments separately.'}
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-4 font-sans text-xs text-ink-secondary">
        <span className="inline-flex items-center gap-2">
          <i className="inline-block h-2.5 w-2.5 rounded-full bg-[#205747]" aria-hidden />
          {t.before}
        </span>
        {!beforeOnly && (
          <span className="inline-flex items-center gap-2">
            <i className="inline-block h-2.5 w-2.5 rounded-full bg-[#AD7A29]" aria-hidden />
            {t.after}
          </span>
        )}
      </div>
      <ul className="mt-5 space-y-4">
        {teamSessionSeries.map(([a, b], i) => {
          const start = ((a - 10) / 40) * 100;
          const end = ((b - 10) / 40) * 100;
          return (
            <li
              key={t.measures[i]}
              className="grid gap-2 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto] sm:items-center"
            >
              <span className="font-sans text-sm text-ink">{t.measures[i]}</span>
              <span className="score-scale relative h-2 rounded-full bg-[#e6efe9]" aria-hidden>
                <span
                  className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#205747]"
                  style={{ left: `calc(${start}% - 6px)` }}
                />
                {!beforeOnly && (
                  <span
                    className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#AD7A29]"
                    style={{
                      left: `calc(${end}% - 6px)`,
                      ...(a === b ? { background: 'transparent', boxShadow: '0 0 0 2px #ad7a29' } : {}),
                    }}
                  />
                )}
              </span>
              <span className="font-sans text-sm tabular-nums text-ink">
                <span>{score(a)}</span>
                {!beforeOnly && (
                  <>
                    <span aria-hidden className="mx-1 text-ink-secondary">
                      →
                    </span>
                    <strong>{score(b)}</strong>
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function TeamAlignment() {
  const locale = useLocale();
  const score = (n: number) => (locale === 'ru' ? formatScore(n).replace('.', ',') : formatScore(n));
  const t = teamSessionCopy[locale];
  const { hash } = useLocation();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const [stage, setStage] = useState<Stage>(1);
  const [priority, setPriority] = useState<Priority>('contracts');
  const [ledgerOpen, setLedgerOpen] = useState(false);

  useEffect(() => {
    if (hash === '#team-alignment' && detailsRef.current) {
      detailsRef.current.open = true;
      setStage(1);
    }
  }, [hash]);

  const contracts = priority === 'contracts';
  const beforeAvg = score(averageTenths(teamSessionSeries.map(([a]) => a)));
  const doneCount = teamSessionCases.filter((pair) => pair.every(Boolean)).length;

  return (
    <details ref={detailsRef} id="team-alignment" className="scroll-mt-[5.5rem] border-y border-line py-4">
      <summary className="cursor-pointer list-none">
        <span className="practice-toggle">
          {locale === 'ru' ? 'Разобрать решение топ-команды по этапам' : 'Review the decision stage by stage'}
        </span>
      </summary>

      <div className="mt-8">
        <p className="font-sans text-xs font-semibold uppercase tracking-wide text-ink-secondary">{t.tag}</p>
        <h3 className="mt-2 font-display text-[1.7rem] font-medium text-ink md:text-[2rem]">{t.head}</h3>

        <div className="mt-6 grid grid-cols-3 gap-1" role="group" aria-label={t.nav}>
          {t.stages.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={stage === i}
              className={`min-h-[44px] px-2 py-2 font-sans text-sm font-semibold transition-colors md:text-base ${
                stage === i
                  ? 'bg-[#205747] text-white'
                  : 'border-b-2 border-line bg-[#eff1eb] text-[#3c554b] hover:bg-[#e2ebe4]'
              }`}
              onClick={() => setStage(i as Stage)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-8" role="region" aria-label={t.stages[stage]}>
          {stage === 2 && priority === 'launch' && (
            <p className="mb-4 font-sans text-sm text-ink-secondary">{t.altBody}</p>
          )}

          {stage === 0 && (
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <ScoreChart mode="pre" />
              <aside>
                <h4 className="font-display text-xl text-ink">{t.introA}</h4>
                <p className="mt-3 font-sans text-base text-ink-secondary">{t.introB}</p>
                <p className="mt-4 font-sans text-xs font-semibold uppercase text-ink-secondary">{t.qrole}</p>
                <blockquote className="mt-2 border-l-[3px] border-accent pl-4 font-display text-lg text-ink">
                  {t.quote}
                </blockquote>
                <h4 className="mt-6 font-display text-lg text-ink">{t.input}</h4>
                <p className="mt-2 font-sans text-sm text-ink-secondary">{t.inputBody}</p>
              </aside>
              <div className="lg:col-span-2">
                <h4 className="font-sans text-sm font-semibold text-ink">{t.gaps}</h4>
                <p className="mt-2 font-sans text-sm text-ink-secondary">{t.preText}</p>
                <details className="mt-4">
                  <summary className="cursor-pointer font-sans text-sm font-semibold text-accent">
                    {t.prompt}
                  </summary>
                  <ul className="mt-3 space-y-3">
                    {t.measures.map((measure, i) => (
                      <li key={measure} className="border-t border-line pt-3 font-sans text-sm">
                        <strong className="text-ink">{measure}</strong>
                        <p className="mt-1 text-ink-secondary">{t.questions[i]}</p>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </div>
          )}

          {stage === 1 && (
            <div className="grid gap-6 lg:grid-cols-2">
              <section className="rounded-sm border border-line bg-white p-4 md:p-5">
                <p className="font-sans text-xs font-semibold uppercase text-ink-secondary">{t.day1}</p>
                <h4 className="mt-2 font-display text-xl text-ink">{t.s1}</h4>
                <p className="mt-3 font-sans text-sm text-ink-secondary">{t.shortage}</p>
                <p className="mt-4 font-sans text-sm font-semibold text-ink">{t.choose}</p>
                <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={t.choose}>
                  {(
                    [
                      ['contracts', t.options[0]],
                      ['launch', t.options[1]],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={priority === id}
                      className={`min-h-[44px] rounded-sm border px-3 font-sans text-sm ${
                        priority === id
                          ? 'border-accent bg-[#F1F6F5] text-ink'
                          : 'border-line bg-white text-ink-secondary'
                      }`}
                      onClick={() => setPriority(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <table className="mt-5 w-full border-collapse font-sans text-sm" aria-label={t.resource}>
                  <thead>
                    <tr className="border-b border-line text-left">
                      <th scope="col" className="py-2 pr-2" />
                      {t.periods.map((period) => (
                        <th key={period} scope="col" className="py-2 pr-2 font-semibold text-ink">
                          {period}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.options.map((project, i) => (
                      <tr key={project} className="border-b border-line">
                        <th scope="row" className="py-2 pr-2 text-left font-medium text-ink">
                          {project}
                        </th>
                        {t.periods.map((period, j) => {
                          const assigned = contracts ? i === j : i !== j;
                          return (
                            <td
                              key={`${project}-${period}`}
                              className={`py-2 pr-2 ${assigned ? 'font-semibold text-accent' : 'text-ink-secondary'}`}
                            >
                              {assigned ? t.scheduled : t.released}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <h4 className="mt-5 font-display text-lg text-ink">{t.tradeOff}</h4>
                <p className="mt-2 font-sans text-sm text-ink-secondary">{contracts ? t.riskA : t.riskB}</p>
              </section>

              <section className="rounded-sm border border-line bg-[#F9F7F2] p-4 md:p-5" aria-live="polite">
                <p className="font-sans text-xs font-semibold uppercase text-ink-secondary">{t.day2}</p>
                <h4 className="mt-2 font-display text-xl text-ink">{contracts ? t.s2 : t.s2Alt}</h4>
                <h5 className="mt-4 font-sans text-sm font-semibold text-ink">{t.value}</h5>
                <p className="mt-2 font-sans text-sm text-ink-secondary">
                  {contracts ? t.valueBody : t.valueAlt}
                </p>
                <ul className="mt-4 space-y-3">
                  {(contracts ? t.agreement : t.agreementAlt).map(([title, body]) => (
                    <li key={title} className="border-t border-line pt-3">
                      <strong className="font-sans text-sm text-ink">{title}</strong>
                      <p className="mt-1 font-sans text-sm text-ink-secondary">{body}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="lg:col-span-2 space-y-4">
                <div className="border-l-[3px] border-accent pl-4">
                  <p className="font-sans text-xs font-semibold uppercase text-ink-secondary">{t.notice}</p>
                  <p className="mt-2 font-sans text-sm text-ink">{t.noticeBody}</p>
                  <p className="method-note">
                    {locale === 'ru'
                      ? 'Сначала уточните, какие сроки клиенты готовы пересмотреть. При наличии выбора сравните денежный эффект обеих очередностей и стоимость привлечения специалистов со стороны. Проверьте, какую часть проекта можно выполнить меньшей командой без риска для качества.'
                      : 'Check which deadlines customers are willing to change. Compare the cash impact of each sequence and the cost of bringing in outside specialists. Check whether a smaller team can deliver a reduced scope without compromising quality.'}
                  </p>
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-ink">
                    {contracts ? t.check : t.checkAlt}
                  </h4>
                  <p className="mt-2 font-sans text-sm text-ink-secondary">
                    {contracts
                      ? t.checkBody
                      : locale === 'ru'
                        ? 'Если клиенты согласятся на перенос, на следующей встрече проверим новые сроки по каждому договору и затраты на уступки. Через три месяца в этом примере показан только исходный вариант с приоритетом поставок.'
                        : 'If customers accept the delay, review each revised deadline and the cost of the concessions at the next meeting. The three-month follow-up only covers the original delivery-first decision.'}
                  </p>
                </div>
                <details>
                  <summary className="cursor-pointer font-sans text-sm font-semibold text-accent">
                    {t.notes}
                  </summary>
                  <ul className="mt-3 space-y-3">
                    {t.games.map(([name, body]) => (
                      <li key={name} className="border-t border-line pt-3 font-sans text-sm">
                        <strong className="text-ink">{name}</strong>
                        <p className="mt-1 text-ink-secondary">{body}</p>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </div>
          )}

          {stage === 2 && (
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <ScoreChart mode="post" />
              <aside>
                <h4 className="font-display text-xl text-ink">{t.monitor}</h4>
                <p className="mt-3 font-display text-3xl font-medium text-ink">
                  {doneCount} {locale === 'ru' ? 'из' : 'of'} {teamSessionCases.length}{' '}
                  <span className="text-lg font-normal text-ink-secondary">{t.noun}</span>
                </p>
                <div className="mt-3 flex gap-1" aria-hidden>
                  {teamSessionCases.map((pair, i) => (
                    <span
                      key={t.names[i]}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border text-sm ${
                        pair.every(Boolean)
                          ? 'border-accent bg-[#e6efe9] text-accent'
                          : 'border-line bg-white text-ink-secondary'
                      }`}
                    >
                      {pair.every(Boolean) ? '✓' : '–'}
                    </span>
                  ))}
                </div>
                <p className="mt-4 font-sans text-sm text-ink-secondary">{t.facts}</p>
                <h4 className="mt-5 font-display text-lg text-ink">{t.amend}</h4>
                <p className="mt-2 font-sans text-sm text-ink-secondary">{t.amendBody}</p>
              </aside>
              <div className="lg:col-span-2">
                <h4 className="font-sans text-sm font-semibold text-ink">{t.insight}</h4>
                <p className="mt-2 font-sans text-sm text-ink-secondary">{t.postText}</p>
                <button
                  type="button"
                  className="mt-4 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
                  onClick={() => setLedgerOpen((v) => !v)}
                  aria-expanded={ledgerOpen}
                >
                  {t.ledger}
                </button>
                {ledgerOpen && (
                  <table className="mt-3 w-full border-collapse font-sans text-sm" aria-label={t.ledgerTitle}>
                    <thead>
                      <tr className="border-b border-line text-left">
                        {t.cols.map((col) => (
                          <th key={col} scope="col" className="py-2 pr-3 font-semibold text-ink">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {teamSessionCases.map((pair, i) => (
                        <tr key={t.names[i]} className="border-b border-line">
                          <th scope="row" className="py-2 pr-3 text-left font-medium text-ink">
                            {t.names[i]}
                          </th>
                          {pair.map((flag, j) => (
                            <td
                              key={`${t.names[i]}-${j}`}
                              className={`py-2 pr-3 ${flag ? 'text-ink' : 'font-semibold text-[#813e2b]'}`}
                            >
                              {flag ? t.yes : t.no}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}
        </div>

        <details className="mt-8">
          <summary className="cursor-pointer font-sans text-sm font-semibold text-accent">{t.method}</summary>
          <p className="mt-3 font-sans text-sm text-ink-secondary">{t.basis}</p>
          <ol className="rating-items">
            {(locale === 'ru'
              ? [
                  'Я могу назвать общий результат квартала.',
                  'Мы одинаково понимаем, что приоритетно при нехватке ресурсов.',
                  'Другие подразделения вовремя сообщают об изменениях планов.',
                  'Я могу открыто обсуждать риски своего подразделения.',
                  'До принятия решения мы сравниваем последствия для обоих проектов.',
                  'При конфликте целей мы учитываем интересы группы в целом.',
                ]
              : [
                  'I can state the shared outcome for this quarter.',
                  'We agree on priorities when resources are scarce.',
                  'Other units alert us to changes in time.',
                  'I can speak openly about risks to my division.',
                  'We compare consequences for both projects before deciding.',
                  'When objectives conflict, we consider the interests of the group as a whole.',
                ]
            ).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          {stage !== 2 && (
            <>
              <p className="mt-3 font-sans text-sm text-ink">
                <strong>
                  {t.index} · {beforeAvg}
                </strong>
              </p>
              <p className="mt-2 font-sans text-sm text-ink-secondary">{t.indexNote}</p>
            </>
          )}
        </details>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="font-sans text-sm text-ink-secondary">{t.draft}</p>
          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
          >
            {locale === 'ru' ? 'Обсудить свою сессию ↓' : 'Discuss your workshop ↓'}
          </a>
        </div>
      </div>
    </details>
  );
}
