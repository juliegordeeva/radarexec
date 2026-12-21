import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { scenarioCaseFromFigures, scenarioMap } from '@/content/scenarioMap';
import { localizedTo, useLocale } from '@/i18n';
import { trackEvent } from '@/lib/analytics';
import './strategy-tools.css';

type SwitchProps = {
  label: string;
  options: readonly [string, string];
  value: number;
  onChange: (choice: number) => void;
};

export function ChoicePair({ label, options, value, onChange }: SwitchProps) {
  const name = useId();
  return (
    <fieldset className="rad-choice">
      <legend>{label}</legend>
      <div>
        {options.map((option, index) => (
          <label key={index}>
            <input type="radio" name={name} checked={value === index} onChange={() => onChange(index)} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ScenarioCard() {
  const locale = useLocale();
  const copy = scenarioMap[locale];
  const [demand, setDemand] = useState(1);
  const [response, setResponse] = useState(0);
  const [title, next] = copy.cases[demand * 2 + response];
  return (
    <figure className="rad-exhibit">
      <figcaption>
        <p className="rad-caption">{copy.label}</p>
        <h2>{copy.question}</h2>
        <p className="rad-brief">{copy.brief}</p>
      </figcaption>
      <ChoicePair label={copy.demand} options={copy.demandOptions} value={demand} onChange={setDemand} />
      <ChoicePair
        label={copy.response}
        options={copy.responseOptions}
        value={response}
        onChange={setResponse}
      />
      <div className="rad-result">
        <p className="rad-caption">{copy.decision}</p>
        <div className="rad-answers" aria-hidden="true">
          {copy.cases.map(([heading, detail], i) => (
            <div key={heading} aria-hidden={i !== demand * 2 + response}>
              <strong>{heading}</strong>
              <p>{detail}</p>
            </div>
          ))}
        </div>
        <span className="sr-only" role="status">
          {title}. {next}
        </span>
      </div>
      <Link
        className="rad-link"
        to={localizedTo('/practices/market-research/#scenario-map', locale)}
        onClick={() =>
          trackEvent('example_open', {
            service_id: 'market-research',
            lang: locale,
            placement: 'home-scenario',
          })
        }
      >
        {copy.link}
        <span aria-hidden="true"> →</span>
      </Link>
    </figure>
  );
}

function parseOptionalInt(raw: string, min: number, max: number): number | null {
  if (raw === '') return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < min || n > max) return null;
  return n;
}

export function ScenarioTable() {
  const locale = useLocale();
  const copy = scenarioMap[locale];
  // Bottom-right cell «Проверить один район» / Test one district
  const [active, setActive] = useState(2);
  const [confirmations, setConfirmations] = useState('3');
  const [visits, setVisits] = useState('4');
  // Visual order L→R, T→B must be case indices 1, 3, 0, 2 (not array order).
  const gridOrder = [1, 3, 0, 2] as const;

  const confNum = parseOptionalInt(confirmations, 0, 10);
  const visitNum = parseOptionalInt(visits, 0, 5);

  let checkMessage: string = copy.needBoth;
  if ((confirmations !== '' && confNum === null) || (visits !== '' && visitNum === null)) {
    checkMessage =
      locale === 'ru'
        ? 'Введите целые числа от 0 до 10 и от 0 до 5.'
        : 'Enter whole numbers from 0 to 10 and 0 to 5.';
  } else if (confNum !== null && visitNum !== null) {
    checkMessage = `${copy.basedOn} — ${copy.cases[scenarioCaseFromFigures(confNum, visitNum)][0]}`;
  } else if (confirmations === '' && visits !== '') {
    checkMessage = copy.needConfirm;
  } else if (confirmations !== '' && visits === '') {
    checkMessage = copy.needVisits;
  }

  const applyFigures = (nextConf: string, nextVisits: string) => {
    setConfirmations(nextConf);
    setVisits(nextVisits);
    const a = parseOptionalInt(nextConf, 0, 10);
    const b = parseOptionalInt(nextVisits, 0, 5);
    setActive(a !== null && b !== null ? scenarioCaseFromFigures(a, b) : -1);
  };

  return (
    <section id="scenario-map" className="rad-sheet scroll-mt-[5.5rem]" aria-labelledby="scenario-title">
      <p className="rad-caption">{copy.label}</p>
      <h2 id="scenario-title">{copy.fullTitle}</h2>
      <p>{copy.thresholds}</p>
      <p className="scenario-baseline">
        {locale === 'ru'
          ? 'Исходный расчёт предполагал, что одна бригада обслужит весь регион. Цена устроила 3 из 10 компаний. Бригада уложилась в четыре часа в 4 из 5 случаев. Сначала проверим один район и пересчитаем затраты на его обслуживание.'
          : 'The original model assumed that one crew could cover the entire region. Three of ten companies confirmed interest, but the crew arrived on time on only four of five visits. Test one district first and recalculate the cost of serving it.'}
      </p>

      <p className="rad-note">
        {locale === 'ru'
          ? 'Выбор ячейки подставит условные числа для этого сценария. Свои значения можно ввести под картой.'
          : 'Choosing a cell loads an example for that outcome. Enter your own figures below the matrix.'}
      </p>
      <div className="mt-6" role="group" aria-label={copy.question}>
        <p className="mb-1 font-sans text-xs font-semibold text-ink-secondary sm:hidden">
          {copy.axisY} · {copy.axisX}
        </p>
        <div className="mb-2 grid grid-cols-2 gap-2 sm:grid-cols-[4.5rem_1fr_1fr]">
          <span className="hidden sm:block sm:self-end sm:text-right sm:text-xs sm:font-semibold sm:text-ink-secondary">
            {copy.axisY}
          </span>
          {copy.colLabels.map((label) => (
            <p
              key={label}
              className="text-center font-sans text-xs font-semibold text-ink-secondary sm:text-sm"
            >
              {label}
            </p>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-[4.5rem_1fr_1fr] sm:gap-3">
          {copy.rowLabels.map((rowLabel, rowIndex) => (
            <div key={rowLabel} className="contents">
              <p className="col-span-2 mb-1 font-sans text-xs font-semibold text-ink-secondary sm:col-span-1 sm:mb-0 sm:flex sm:items-center sm:justify-end sm:pr-1 sm:text-right sm:text-sm">
                {rowLabel}
              </p>
              {([0, 1] as const).map((colIndex) => {
                const caseIndex = gridOrder[rowIndex * 2 + colIndex];
                const [title] = copy.cases[caseIndex];
                const fill = copy.fills[caseIndex];
                const selected = active === caseIndex;
                return (
                  <button
                    key={title}
                    type="button"
                    aria-pressed={selected}
                    className="relative min-h-[72px] rounded-sm p-3 text-left transition-[filter] hover:brightness-[0.97] sm:min-h-[96px] sm:p-4"
                    style={{
                      background: fill.tint,
                      color: fill.shade,
                      boxShadow: selected ? `inset 0 0 0 2.5px ${fill.shade}` : undefined,
                    }}
                    onClick={() => {
                      setActive(caseIndex);
                      setConfirmations(caseIndex >= 2 ? '3' : '1');
                      setVisits(caseIndex % 2 === 1 ? '5' : '4');
                      trackEvent('example_open', {
                        service_id: 'market-research',
                        lang: locale,
                        placement: 'scenario-map-cell',
                      });
                    }}
                  >
                    <strong className="font-display text-base leading-snug sm:text-lg">{title}</strong>
                    {selected && (
                      <span className="absolute right-2 top-2 font-sans text-sm" aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <p className="mt-2 text-center font-sans text-xs font-semibold text-ink-secondary sm:text-sm">
          {copy.axisX}
        </p>
      </div>

      <div className="mt-4 border-l-[3px] border-accent pl-4" aria-live="polite">
        <p className="rad-caption">{copy.decision}</p>
        <p className="font-sans text-base text-ink">
          {active < 0 ? (
            checkMessage
          ) : (
            <>
              <strong>{copy.cases[active][0]}.</strong> {copy.cases[active][1]}
            </>
          )}
        </p>
      </div>

      <details className="mt-6 border-t border-line pt-4">
        <summary className="cursor-pointer font-sans text-sm font-semibold text-accent">
          {copy.checkTitle}
        </summary>
        <p className="mt-3 font-sans text-sm text-ink-secondary">{copy.checkIntro}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="font-sans text-sm text-ink">
            {copy.confirmLabel}
            <input
              type="number"
              inputMode="numeric"
              min={0}
              max={10}
              step={1}
              value={confirmations}
              placeholder={copy.pick}
              className="mt-1 block w-full rounded-sm border border-line bg-white px-3 py-2"
              onChange={(e) => applyFigures(e.target.value, visits)}
            />
          </label>
          <label className="font-sans text-sm text-ink">
            {copy.visitLabel}
            <input
              type="number"
              inputMode="numeric"
              min={0}
              max={5}
              step={1}
              value={visits}
              placeholder={copy.pick}
              className="mt-1 block w-full rounded-sm border border-line bg-white px-3 py-2"
              onChange={(e) => applyFigures(confirmations, e.target.value)}
            />
          </label>
        </div>
        <p className="mt-3 font-sans text-sm text-ink" role="status">
          {checkMessage}
        </p>
      </details>

      <details className="mt-4">
        <summary className="cursor-pointer font-sans text-sm font-semibold text-accent">
          {locale === 'ru' ? 'Таблица для скринридеров' : 'Accessible data table'}
        </summary>
        <table className="rad-table mt-3">
          <caption>{copy.question}</caption>
          <thead>
            <tr>
              {copy.headings.map((h) => (
                <th scope="col" key={h}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {copy.cases.map(([title, detail], i) => (
              <tr key={title}>
                <th scope="row">{copy.demandOptions[Math.floor(i / 2)]}</th>
                <td>{copy.responseOptions[i % 2]}</td>
                <td>
                  <strong>{title}</strong>
                  <br />
                  {detail}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p className="rad-note">{copy.foot}</p>
    </section>
  );
}
