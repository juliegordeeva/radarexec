import { useState } from 'react';
import { Link } from 'react-router-dom';
import { homeServiceLinks } from '@/content/homeExtras';
import { servicePath, type ServiceId } from '@/content/services';
import { localizedTo, useLocale } from '@/i18n';
import './practice-plan.css';

const work = [
  ['market-research', 1, 4, 'Проверить спрос и рассчитать затраты', 'Test demand and estimate costs'],
  ['strategy-facilitation', 3, 6, 'Согласовать бюджет и полномочия', 'Agree on budgets and decision rights'],
  ['employee-onboarding', 5, 11, 'Проверить готовность команды к смене', 'Assess readiness for independent shifts'],
  ['knowledge-management', 7, 12, 'Разобрать сложные случаи из пилота', 'Document exceptions from the pilot'],
] as const satisfies readonly (readonly [ServiceId, number, number, string, string])[];

const copy = {
  ru: {
    label: 'Пример проекта', title: 'Открытие филиала', unit: 'Недели', duration: '12 недель',
    phases: ['Спрос', 'Пилот', 'Запуск'], group: 'Выберите этап проекта',
    review: ['4-я неделя', '8-я неделя', '12-я неделя'],
    question: ['Стоит ли запускать пилот?', 'Что мешает команде работать самостоятельно?', 'Готов ли филиал к открытию?'],
    answer: [
      'Сравниваем число подтверждённых заказов с объёмом, при котором филиал покроет расходы. Если спроса мало, ограничиваем пилот одним районом.',
      'Разбираем обращения, в которых сотрудник ждал решения директора. Уточняем, что можно согласовать на месте, и проверяем это в следующей смене.',
      'Сверяем затраты с бюджетом и проверяем, как команда справляется без наставника. Если сложные запросы всё ещё остаются без ответа, продлеваем пилот.',
    ],
  },
  en: {
    label: 'Illustrative project', title: 'Opening a branch', unit: 'Weeks', duration: '12 weeks',
    phases: ['Demand', 'Pilot', 'Launch'], group: 'Select a project phase',
    review: ['Week 4', 'Week 8', 'Week 12'],
    question: ['Should we run a pilot?', 'What stops the team from working independently?', 'Is the branch ready to open?'],
    answer: [
      'Compare confirmed orders with the volume needed to cover costs. If demand is weak, limit the pilot to one district.',
      'Review requests that had to wait for the director. Agree on what staff can approve locally and test the rule on the next shift.',
      'Compare costs with the budget and see how the team works without a mentor. If complex requests still go unanswered, extend the pilot.',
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
        <div><p className="pp-label">{c.label}</p><h2 id="practice-plan-title">{c.title}</h2></div>
        <span className="pp-duration">{c.duration}</span>
      </div>
      <div className="pp-grid pp-switch">
        <span className="pp-unit">{c.unit}</span>
        <div role="group" aria-label={c.group}>
          {c.phases.map((name,i) => <button key={i} type="button" aria-pressed={i===phase}
            aria-controls="practice-review" onClick={()=>select(i)}>{name}</button>)}
        </div>
      </div>
      <div className="pp-grid pp-scale" aria-hidden="true">
        <div>{Array.from({length:12},(_,i)=><span key={i}>{i+1}</span>)}</div>
      </div>
      {work.map(([id,start,end,ru,en]) => (
        <div className="pp-grid pp-row" key={id}>
          <div className="pp-service">
            <Link to={localizedTo(servicePath(id)+'/',locale)}>
              {homeServiceLinks[locale].items.find(item=>item.id===id)?.label} <span aria-hidden="true">↗</span>
            </Link>
            <p>{locale==='ru'?ru:en}</p>
          </div>
          <div className="pp-track" data-phase={phase}>
            <span className="pp-bar" style={{gridColumn:start+' / '+(end+1)}}>
              <span className="pp-sr">{c.unit} </span>{start}–{end}
            </span>
          </div>
        </div>
      ))}
      <div className="pp-decision" id="practice-review" aria-live="polite" aria-atomic="true">
        <p className="pp-label">{c.review[phase]}</p>
        <h3>{c.question[phase]}</h3><p>{c.answer[phase]}</p>
      </div>
    </section>
  );
}
