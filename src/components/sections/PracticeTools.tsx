import { useState } from 'react';
import { managementTools } from '@/content/managementTools';
import { useLocale } from '@/i18n';
import { ChoicePair } from './ScenarioMap';

export function AcquisitionCalculator() {
  const locale = useLocale();
  const ru = locale === 'ru';
  const [choice, setChoice] = useState(0);
  const conversion = [0.1, 0.2][choice];
  const enquiries = 1_000_000 / 2_000;
  const orders = Math.floor(enquiries * conversion);
  const targetCost = Math.ceil(100 / conversion) * 2_000;
  const amount = new Intl.NumberFormat(ru ? 'ru-RU' : 'en-GB').format(targetCost);
  return (
    <section id="acquisition-calculator" className="rad-sheet" aria-labelledby="calc-title">
      <h3 id="calc-title">{ru ? 'Сколько заказов даст прежний бюджет?' : 'How many orders can the original budget cover?'}</h3>
      <p>{ru ? 'На привлечение выделен 1 млн ₽. Одно квалифицированное обращение стоит 2 000 ₽. Этого хватает на 500 обращений.' : 'The acquisition budget is RUB 1 million. At RUB 2,000 per qualified enquiry, it covers 500 enquiries.'}</p>
      <ChoicePair label={ru ? 'Доля обращений, которые завершатся оплатой' : 'Share of enquiries that become paid orders'}
        options={['10%', '20%']} value={choice} onChange={setChoice} />
      <div className="rad-result" role="status">
        <strong>{ru ? `Ожидаемое число заказов — ${orders}` : `Expected paid orders: ${orders}`}</strong>
        <p>{ru ? `Для 100 заказов при тех же условиях потребуется ${amount} ₽.` : `At this rate, 100 orders would cost RUB ${amount}.`}</p>
      </div>
    </section>
  );
}

export function InterestMatrix() {
  const c = managementTools[useLocale()];
  const m = c.interests;
  return (
    <figure id="interest-matrix" className="rad-sheet">
      <figcaption className="rad-caption">{m.caption} · {c.sample}</figcaption>
      <table className="rad-table">
        <caption>{m.title}</caption>
        <thead><tr>{m.headings.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{m.rows.map(([role, interest, evidence]) => <tr key={role}>
          <th scope="row">{role}</th><td>{interest}</td><td>{evidence}</td>
        </tr>)}</tbody>
      </table>
      <p className="rad-note">{m.decision}</p>
    </figure>
  );
}

export function ReviewDashboard() {
  const d = managementTools[useLocale()].dashboard;
  const [period, setPeriod] = useState(1);
  const snapshot = d.periods[period];
  return (
    <section id="review-dashboard" className="rad-sheet" aria-labelledby="review-title">
      <p className="rad-caption">{d.caption}</p><h3 id="review-title">{d.title}</h3>
      <ChoicePair label={d.period} options={d.options} value={period} onChange={setPeriod} />
      <table className="rad-table" aria-labelledby="review-title">
        <thead><tr>{d.headings.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>{d.measures.map((m, i) => <tr key={m}>
          <th scope="row">{m}</th><td>{d.targets[i]}</td><td>{snapshot.values[i]}</td>
        </tr>)}</tbody>
      </table>
      <p className="rad-result" aria-live="polite" aria-atomic="true">{snapshot.decision}</p>
      <p className="rad-note">{d.owner}</p>
    </section>
  );
}

export function ReadinessChecklist() {
  const c = managementTools[useLocale()].onboarding;
  const [selected, setSelected] = useState<boolean[]>([false, false, false]);
  const count = selected.filter(Boolean).length;
  return (
    <section id="readiness-check" className="rad-sheet" aria-labelledby="ready-title">
      <p className="rad-caption">{c.caption}</p><h3 id="ready-title">{c.title}</h3>
      <fieldset className="rad-checks">
        <legend>{c.prompt}</legend>
        {c.tasks.map((task, i) => <label key={i}>
          <input type="checkbox" checked={selected[i]} onChange={e => {
            const checked = e.currentTarget.checked;
            setSelected(prev => prev.map((v, j) => i === j ? checked : v));
          }} /><span>{task}</span>
        </label>)}
      </fieldset>
      <div className="rad-result" aria-live="polite" aria-atomic="true">
        <strong>{c.progress} · {count}/3</strong><p>{count === 3 ? c.ready : c.incomplete}</p>
      </div>
      <p className="rad-note">{c.hr}</p>
    </section>
  );
}

export function AnswerCard() {
  const c = managementTools[useLocale()].knowledge;
  const [choice, setChoice] = useState(0);
  const [title, detail] = c.paths[choice];
  return (
    <section id="answer-card" className="rad-sheet" aria-labelledby="answer-title">
      <p className="rad-caption">{c.caption}</p><h3 id="answer-title">{c.title}</h3>
      <ChoicePair label={c.label} options={c.options} value={choice} onChange={setChoice} />
      <div className="rad-result" aria-live="polite" aria-atomic="true"><strong>{title}</strong><p>{detail}</p></div>
      <p className="rad-note">{c.status}</p>
    </section>
  );
}
