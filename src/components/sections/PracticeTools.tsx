import { useEffect, useRef, useState } from 'react';
import { managementTools } from '@/content/managementTools';
import { useLocale } from '@/i18n';
import { formatGroupedNumber } from '@/lib/utils';
import { ChoicePair } from './ScenarioMap';

export function AcquisitionCalculator() {
  const locale = useLocale();
  const ru = locale === 'ru';
  const [choice, setChoice] = useState(0);
  const conversion = [0.1, 0.2][choice];
  const enquiries = 1_000_000 / 2_000;
  const orders = Math.floor(enquiries * conversion);
  const targetCost = Math.ceil(100 / conversion) * 2_000;
  const amount = formatGroupedNumber(targetCost, ru ? 'ru' : 'en');
  return (
    <section
      id="acquisition-calculator"
      className="rad-sheet scroll-mt-[5.5rem]"
      aria-labelledby="calc-title"
    >
      <h3 id="calc-title">
        {ru ? 'Сколько заказов даст прежний бюджет?' : 'How many orders can the original budget cover?'}
      </h3>
      <p className="rad-caption">
        {ru ? 'Отдельный пример · экономика рекламной кампании' : 'Separate example · campaign economics'}
      </p>
      <p>
        {ru
          ? 'На привлечение выделен 1 млн ₽. Одно квалифицированное обращение стоит 2 000 ₽. Этого хватает на 500 обращений.'
          : 'The acquisition budget is RUB 1 million. At RUB 2,000 per qualified enquiry, it covers 500 enquiries.'}
      </p>
      <ChoicePair
        label={
          ru ? 'Доля обращений, которые завершатся оплатой' : 'Share of enquiries that become paid orders'
        }
        options={['10%', '20%']}
        value={choice}
        onChange={setChoice}
      />
      <div className="rad-result" role="status">
        <strong>{ru ? `Ожидаемое число заказов — ${orders}` : `Expected paid orders: ${orders}`}</strong>
        <p>
          {ru
            ? 'Расходы на оплаченный заказ — ' + formatGroupedNumber(1_000_000 / orders, locale) + ' ₽.'
            : 'Campaign cost per paid order is RUB ' + formatGroupedNumber(1_000_000 / orders, locale) + '.'}
        </p>
        <p>
          {ru
            ? `Для 100 заказов при тех же условиях потребуется ${amount} ₽.`
            : `At this rate, 100 orders would cost RUB ${amount}.`}
        </p>
      </div>
      <p className="rad-note">
        {ru
          ? 'Если маржа заказа до рекламы составляет 15 000 ₽, при конверсии 10% компания теряет 5 000 ₽ на заказе. При 20% остаётся 5 000 ₽ на покрытие постоянных расходов. Для полной стоимости привлечения нового клиента отдельно учтите расходы продаж и число уникальных новых покупателей.'
          : 'Assume a contribution of RUB 15,000 per order before advertising. At 10% conversion the company loses RUB 5,000 per order. At 20%, RUB 5,000 remains to cover fixed costs. To calculate customer acquisition cost, include sales costs and count distinct new customers.'}
      </p>
    </section>
  );
}

export function InterestMatrix() {
  const c = managementTools[useLocale()];
  const m = c.interests;
  return (
    <figure id="interest-matrix" className="rad-sheet scroll-mt-[5.5rem]">
      <figcaption className="rad-caption">
        {m.caption} · {c.sample}
      </figcaption>
      <table className="rad-table">
        <caption>{m.title}</caption>
        <thead>
          <tr>
            {m.headings.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {m.rows.map(([role, interest, evidence]) => (
            <tr key={role}>
              <th scope="row">{role}</th>
              <td>{interest}</td>
              <td>{evidence}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="rad-note">{m.decision}</p>
    </figure>
  );
}

export function ReviewDashboard() {
  const locale = useLocale();
  const d = managementTools[locale].dashboard;
  const [period, setPeriod] = useState(1);
  const snapshot = d.periods[period];
  return (
    <section id="review-dashboard" className="rad-sheet scroll-mt-[5.5rem]" aria-labelledby="review-title">
      <p className="rad-caption">{d.caption}</p>
      <h3 id="review-title">{d.title}</h3>
      <p className="mt-2 font-sans text-sm text-ink-secondary">
        {locale === 'ru'
          ? 'Предмет решения — согласование скидок, когда директора филиала нет на месте.'
          : 'The decision concerns discount approval when a branch manager is away.'}
      </p>
      <ChoicePair label={d.period} options={d.options} value={period} onChange={setPeriod} />
      <table className="rad-table" aria-labelledby="review-title">
        <thead>
          <tr>
            {d.headings.map((h) => (
              <th scope="col" key={h}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {d.measures.map((m, i) => (
            <tr key={m}>
              <th scope="row">{m}</th>
              <td>{d.targets[i]}</td>
              <td>{snapshot.values[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="rad-result" aria-live="polite" aria-atomic="true">
        {snapshot.decision}
      </p>
      <p className="rad-note">{d.owner}</p>
    </section>
  );
}

export function ReadinessChecklist({ collapsed = false }: { collapsed?: boolean }) {
  const locale = useLocale();
  const c = managementTools[locale].onboarding;
  const [selected, setSelected] = useState<boolean[]>([false, false, false]);
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const count = selected.filter(Boolean).length;

  const sheetNote =
    locale === 'ru'
      ? 'Лист проверяет три действия в одном обращении. Для решения о самостоятельной смене отдельно проверяют, как сотрудник записал результат в системе.'
      : 'This checklist covers three actions on a single request. Before assigning a solo shift, the manager also checks how the outcome was recorded.';

  const reset = () => setSelected([false, false, false]);

  useEffect(() => {
    const el = detailsRef.current;
    if (!el) return;
    const onToggle = () => {
      if (el.open) reset();
    };
    el.addEventListener('toggle', onToggle);
    return () => el.removeEventListener('toggle', onToggle);
  }, []);

  const body = (
    <>
      <p className="rad-caption">{c.caption}</p>
      <h3 id="ready-title">{c.title}</h3>
      <fieldset className="rad-checks">
        <legend>{c.prompt}</legend>
        {c.tasks.map((task, i) => (
          <label key={i}>
            <input
              type="checkbox"
              checked={selected[i]}
              onChange={(e) => {
                const checked = e.currentTarget.checked;
                setSelected((prev) => prev.map((v, j) => (i === j ? checked : v)));
              }}
            />
            <span>{task}</span>
          </label>
        ))}
      </fieldset>
      <div className="rad-result" aria-live="polite" aria-atomic="true">
        <strong>
          {c.progress} · {count}/3
        </strong>
        <p>{count === 3 ? c.ready : c.incomplete}</p>
      </div>
      <p className="rad-note">{sheetNote}</p>
      <p className="rad-note">{c.hr}</p>
      <button
        type="button"
        className="mt-3 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
        onClick={reset}
      >
        {locale === 'ru' ? 'Очистить отметки' : 'Clear checklist'}
      </button>
    </>
  );

  if (!collapsed) {
    return (
      <section id="readiness-check" className="rad-sheet scroll-mt-[5.5rem]" aria-labelledby="ready-title">
        {body}
      </section>
    );
  }

  return (
    <details
      ref={detailsRef}
      id="readiness-check"
      className="rad-sheet scroll-mt-[5.5rem] border-y border-line py-4"
    >
      <summary className="cursor-pointer font-display text-xl font-medium text-ink">{c.title}</summary>
      <div className="mt-4">{body}</div>
    </details>
  );
}

export function AnswerCard() {
  const c = managementTools[useLocale()].knowledge;
  const [choice, setChoice] = useState(0);
  const [title, detail] = c.paths[choice];
  return (
    <section id="answer-card" className="rad-sheet scroll-mt-[5.5rem]" aria-labelledby="answer-title">
      <p className="rad-caption">{c.caption}</p>
      <h3 id="answer-title">{c.title}</h3>
      <ChoicePair label={c.label} options={c.options} value={choice} onChange={setChoice} />
      <div className="rad-result" aria-live="polite" aria-atomic="true">
        <strong>{title}</strong>
        <p>{detail}</p>
      </div>
      <p className="rad-note">{c.status}</p>
    </section>
  );
}
