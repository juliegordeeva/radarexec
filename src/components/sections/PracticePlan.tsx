import { useState } from 'react';
import { Link } from 'react-router-dom';
import { homeServiceLinks } from '@/content/homeExtras';
import { servicePath, type ServiceId } from '@/content/services';
import { localizedTo, useLocale } from '@/i18n';
import './practice-plan.css';

const work = [
  ['market-research', 1, 4, 'Проверить спрос и рассчитать затраты', 'Test demand and estimate costs'],
  ['strategy-facilitation', 3, 6, 'Согласовать бюджет и полномочия', 'Agree on budgets and decision rights'],
  [
    'employee-onboarding',
    5,
    11,
    'Проверить готовность команды к смене',
    'Assess readiness for independent shifts',
  ],
  ['knowledge-management', 7, 12, 'Разобрать сложные случаи из пилота', 'Document exceptions from the pilot'],
] as const satisfies readonly (readonly [ServiceId, number, number, string, string])[];

const copy = {
  ru: {
    label: 'Пример плана · сроки условные',
    title: 'Открытие филиала',
    unit: 'Недели',
    duration: '12 недель',
    phases: ['Спрос', 'Пилот', 'Запуск'],
    group: 'Выберите этап проекта',
    review: ['4-я неделя', '8-я неделя', '12-я неделя'],
    question: [
      'Стоит ли запускать пилот?',
      'Что мешает команде работать самостоятельно?',
      'Готов ли филиал к открытию?',
    ],
    answer: [
      'Сколько заказов покроют постоянные расходы? Считаем по цене за вычетом переменных затрат. При нехватке данных собственник может разрешить ограниченную проверку в пределах бюджета. Если каждый заказ убыточен, сначала меняем условия.',
      'Операционный директор проверяет, кто вправе согласовать исключение и успевает ли команда ответить клиенту. До устранения нарушений пилот не расширяем.',
      'Собственник сверяет оплаченный спрос, маржу, загрузку и качество с условиями запуска. Выбор — открыть филиал, продлить проверку с лимитом расходов и датой решения или остановить проект.',
    ],
  },
  en: {
    label: 'Illustrative project schedule',
    title: 'Opening a branch',
    unit: 'Weeks',
    duration: '12 weeks',
    phases: ['Demand', 'Pilot', 'Launch'],
    group: 'Select a project phase',
    review: ['Week 4', 'Week 8', 'Week 12'],
    question: [
      'Should we run a pilot?',
      'What stops the team from working independently?',
      'Is the branch ready to open?',
    ],
    answer: [
      'How many orders cover fixed costs at the expected contribution per order? If evidence is limited, the owner can fund a capped trial. If orders lose money, revise the terms first.',
      'The COO checks who can approve an exception and whether customers receive a timely reply. Resolve any breaches before widening the trial.',
      'The owner reviews paying demand, margins, capacity and quality against launch criteria. Open, extend the trial with a spending cap and a decision date, or stop.',
    ],
  },
};

export function PracticePlan() {
  const locale = useLocale();
  const c = copy[locale];
  const [phase, select] = useState(0);
  return (
    <section className="practice-plan" aria-labelledby="practice-plan-title">
      <div className="pp-head">
        <div>
          <p className="pp-label">{c.label}</p>
          <h2 id="practice-plan-title">{c.title}</h2>
        </div>
        <span className="pp-duration">{c.duration}</span>
      </div>
      <div className="pp-grid pp-switch">
        <span className="pp-unit">{c.unit}</span>
        <div role="group" aria-label={c.group}>
          {c.phases.map((name, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={i === phase}
              aria-controls="practice-review"
              onClick={() => select(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="pp-grid pp-scale" aria-hidden="true">
        <div>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
      </div>
      {work.map(([id, start, end, ru, en]) => (
        <div className="pp-grid pp-row" key={id}>
          <div className="pp-service">
            <Link to={localizedTo(servicePath(id) + '/', locale)}>
              {homeServiceLinks[locale].items.find((item) => item.id === id)?.label}{' '}
              <span aria-hidden="true">↗</span>
            </Link>
            <p>{locale === 'ru' ? ru : en}</p>
          </div>
          <div className="pp-track" data-phase={phase}>
            <span className="pp-bar" style={{ gridColumn: start + ' / ' + (end + 1) }}>
              <span className="pp-sr">{c.unit} </span>
              {start}–{end}
            </span>
          </div>
        </div>
      ))}
      <div className="pp-decision" id="practice-review" aria-live="polite" aria-atomic="true">
        <p className="pp-label">{c.review[phase]}</p>
        <h3>{c.question[phase]}</h3>
        <p>{c.answer[phase]}</p>
      </div>
    </section>
  );
}
