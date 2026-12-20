import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  onboardingDashboardCopy,
  onboardingDashboardMetrics,
} from '@/content/onboardingDashboard';
import { useLocale } from '@/i18n';

function readyCount(dayIndex: number) {
  return onboardingDashboardMetrics.skills[dayIndex].filter((row) => row === '1111').length;
}

function skillTotals(dayIndex: number) {
  const rows = onboardingDashboardMetrics.skills[dayIndex];
  return [0, 1, 2, 3].map((col) => rows.reduce((sum, row) => sum + Number(row[col] === '1'), 0));
}

export function OnboardingDashboard({
  initialDay = 1,
  collapsed = true,
}: {
  initialDay?: 0 | 1 | 2;
  collapsed?: boolean;
}) {
  const locale = useLocale();
  const c = onboardingDashboardCopy[locale];
  const { hash } = useLocation();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const [day, setDay] = useState(initialDay);
  const [view, setView] = useState<'team' | 'person'>('team');
  const ready = readyCount(day);
  const plan = onboardingDashboardMetrics.plan[day];
  const skills = skillTotals(day);
  const focusSkills = onboardingDashboardMetrics.skills[day][onboardingDashboardMetrics.focus];
  const selfSkills = onboardingDashboardMetrics.self[day];

  useEffect(() => {
    if (hash === '#onboarding-dashboard') {
      if (detailsRef.current) detailsRef.current.open = true;
      setDay(1);
      setView('team');
    }
  }, [hash]);

  const chartRows = useMemo(
    () =>
      onboardingDashboardMetrics.days.map((_labelDay, dayIndex) => {
        const actual = readyCount(dayIndex);
        const planned = onboardingDashboardMetrics.plan[dayIndex];
        const showActual = dayIndex <= day;
        return {
          label: c.days[dayIndex],
          dayIndex,
          planned,
          actual: showActual ? actual : null,
          cells: Array.from({ length: 12 }, (_, i) => {
            if (i < planned) {
              if (showActual) return i < actual ? 'actual' : 'plan';
              return 'plan';
            }
            return 'empty';
          }),
        };
      }),
    [c.days, day],
  );

  const body = (
    <>
      <p className="font-sans text-xs font-semibold uppercase tracking-wide text-ink-secondary">{c.sample}</p>
      <h3 className="mt-2 font-display text-[1.7rem] font-medium leading-tight text-ink md:text-[2rem]">
        {c.title}
      </h3>
      <p className="mt-3 max-w-3xl font-sans text-base text-ink-secondary md:text-lg">{c.intro}</p>

      <fieldset className="mt-6">
        <legend className="font-sans text-sm font-semibold text-ink">{c.choose}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {c.days.map((label, index) => (
            <label
              key={label}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-line bg-white px-3 font-sans text-sm"
            >
              <input
                type="radio"
                name="onboarding-day"
                checked={day === index}
                onChange={() => {
                  setDay(index as 0 | 1 | 2);
                  setView('team');
                }}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {view === 'team' ? (
        <div className="mt-6 flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="order-1">
            <div className="space-y-4" aria-hidden="true">
              {chartRows.map((row) => (
                <div key={row.label}>
                  <div className="mb-1 flex items-baseline justify-between gap-3 font-sans text-sm">
                    <span className={row.dayIndex === day ? 'font-semibold text-accent' : 'text-ink'}>
                      {row.label}
                    </span>
                    <span className="text-ink-secondary">
                      <span className="text-[#AD7A29]">{c.plan} {row.planned}</span>
                      {row.actual !== null && (
                        <>
                          {' · '}
                          <span className="text-[#205747]">
                            {c.actual} {row.actual}
                          </span>
                        </>
                      )}
                    </span>
                  </div>
                  <div className="grid grid-cols-12 gap-1">
                    {row.cells.map((kind, i) => (
                      <span
                        key={`${row.label}-${i}`}
                        className={`aspect-square rounded-sm ${
                          kind === 'actual'
                            ? 'bg-[#205747]'
                            : kind === 'plan'
                              ? 'bg-[#AD7A29]/40'
                              : 'bg-line'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="sr-only">
              {c.actual} {ready}, {c.plan} {plan}
            </p>

            <div className="mt-6">
              <h4 className="font-sans text-sm font-semibold text-ink">{c.skillHead}</h4>
              <ul className="mt-3 space-y-2">
                {c.skills.map((label, i) => (
                  <li key={label} className="flex items-center justify-between gap-3 font-sans text-sm text-ink">
                    <span>{label}</span>
                    <strong>{skills[i]}/12</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="order-2">
            <h4 className="font-display text-xl text-ink">{c.decision}</h4>
            <p className="mt-3 font-sans text-base text-ink-secondary">{c.note[day]}</p>
            <p className="mt-4 font-sans text-sm font-semibold text-ink">
              {Array.isArray(c.nextHead) ? c.nextHead[day] ?? c.nextHead[0] : c.nextHead}
            </p>
            <p className="mt-2 font-sans text-sm text-ink-secondary">{c.next[day]}</p>
            <p className="mt-4 font-sans text-sm text-ink-secondary">{c.hr[day]}</p>
            <button
              type="button"
              className="mt-6 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
              onClick={() => setView('person')}
            >
              {c.details} →
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6">
          <button
            type="button"
            className="inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
            onClick={() => setView('team')}
          >
            ← {c.back}
          </button>
          <h4 className="mt-4 font-display text-xl text-ink">{c.personTitle}</h4>
          <p className="mt-2 font-sans text-sm text-ink-secondary">{c.personLead}</p>
          <table className="mt-4 w-full border-collapse font-sans text-sm">
            <thead>
              <tr className="border-b border-line text-left">
                {c.roles.map((role) => (
                  <th key={role} className="py-2 pr-3 font-semibold text-ink">
                    {role}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.skills.map((skill, i) => (
                <tr key={skill} className="border-b border-line">
                  <td className="py-2 pr-3 text-ink">{skill}</td>
                  <td className="py-2 pr-3 text-ink-secondary">
                    {selfSkills[i] === '1' ? c.yes : c.help}
                  </td>
                  <td className="py-2 text-ink-secondary">
                    {focusSkills[i] === '1' ? c.yes : c.help}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 font-sans text-sm text-ink-secondary">
            {Array.isArray(c.observation) ? c.observation[day] ?? c.observation[0] : c.observation}
          </p>
          <p className="mt-2 font-sans text-sm text-ink-secondary">
            {Array.isArray(c.assignment) ? c.assignment[day] ?? c.assignment[0] : c.assignment}
          </p>
          <a
            href="#readiness-check"
            className="mt-4 inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
          >
            {c.sheetGo} →
          </a>
        </div>
      )}
    </>
  );

  if (!collapsed) {
    return (
      <section id="onboarding-dashboard" className="mt-8 scroll-mt-[5.5rem]">
        {body}
      </section>
    );
  }

  return (
    <details
      ref={detailsRef}
      id="onboarding-dashboard"
      className="mt-8 scroll-mt-[5.5rem] border-y border-line py-4"
    >
      <summary className="cursor-pointer font-display text-xl font-medium text-ink md:text-2xl">
        {locale === 'ru'
          ? 'Первые 90 дней в службе поддержки. Кого можно поставить в смену без наставника?'
          : 'First 90 days in support. Who can work a shift without a mentor?'}
      </summary>
      <div className="mt-6">{body}</div>
    </details>
  );
}
