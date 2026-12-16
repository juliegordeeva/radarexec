import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { scenarioMap } from '@/content/scenarioMap';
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
      <ChoicePair label={copy.response} options={copy.responseOptions} value={response} onChange={setResponse} />
      <div className="rad-result">
        <p className="rad-caption">{copy.decision}</p>
        <div className="rad-answers" aria-hidden="true">{copy.cases.map(([heading, detail], i) => <div key={heading} aria-hidden={i !== demand * 2 + response}>
          <strong>{heading}</strong><p>{detail}</p>
        </div>)}</div>
        <span className="sr-only" role="status">{title}. {next}</span>
      </div>
      <Link className="rad-link" to={localizedTo('/practices/market-research/#scenario-map', locale)}
        onClick={() => trackEvent('example_open', { service_id: 'market-research', lang: locale, placement: 'home-scenario' })}>
        {copy.link}<span aria-hidden="true"> →</span>
      </Link>
    </figure>
  );
}

export function ScenarioTable() {
  const locale = useLocale();
  const copy = scenarioMap[locale];
  const [active, setActive] = useState(0);
  // Visual order L→R, T→B must be case indices 1, 3, 0, 2 (not array order).
  const gridOrder = [1, 3, 0, 2] as const;

  return (
    <section id="scenario-map" className="rad-sheet scroll-mt-[5.5rem]" aria-labelledby="scenario-title">
      <p className="rad-caption">{copy.label}</p>
      <h2 id="scenario-title">{copy.fullTitle}</h2>
      <p>{copy.thresholds}</p>
      <div
        className="mt-6 grid gap-3 sm:grid-cols-2"
        role="group"
        aria-label={copy.question}
      >
        {gridOrder.map((caseIndex) => {
          const [title, detail] = copy.cases[caseIndex];
          const selected = active === caseIndex;
          return (
            <button
              key={title}
              type="button"
              aria-pressed={selected}
              className={`min-h-[44px] rounded-sm border p-4 text-left transition-colors ${
                selected ? 'border-accent bg-[#F1F6F5]' : 'border-line bg-white hover:border-accent/50'
              }`}
              onClick={() => {
                setActive(caseIndex);
                trackEvent('example_open', {
                  service_id: 'market-research',
                  lang: locale,
                  placement: 'scenario-map-cell',
                });
              }}
            >
              <strong className="font-display text-lg text-ink">{title}</strong>
              <p className="mt-2 font-sans text-sm text-ink-secondary">{detail}</p>
            </button>
          );
        })}
      </div>
      <div className="mt-4" aria-live="polite">
        <p className="rad-caption">{copy.decision}</p>
        <p className="font-sans text-base text-ink">
          <strong>{copy.cases[active][0]}.</strong> {copy.cases[active][1]}
        </p>
      </div>
      <details className="mt-6">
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
