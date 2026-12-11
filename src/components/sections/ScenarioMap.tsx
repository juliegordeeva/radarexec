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
  const copy = scenarioMap[useLocale()];
  return (
    <section id="scenario-map" className="rad-sheet" aria-labelledby="scenario-title">
      <p className="rad-caption">{copy.label}</p>
      <h2 id="scenario-title">{copy.fullTitle}</h2>
      <p>{copy.thresholds}</p>
      <table className="rad-table">
        <caption>{copy.question}</caption>
        <thead><tr>{copy.headings.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {copy.cases.map(([title, detail], i) => <tr key={title}>
            <th scope="row">{copy.demandOptions[Math.floor(i / 2)]}</th>
            <td>{copy.responseOptions[i % 2]}</td><td><strong>{title}</strong><br />{detail}</td>
          </tr>)}
        </tbody>
      </table>
      <p className="rad-note">{copy.foot}</p>
    </section>
  );
}
