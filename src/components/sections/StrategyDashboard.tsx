import { useState } from 'react';
import {
  strategyDashboardContent,
  strategyDashboardMetrics,
} from '@/content/strategyDashboard';
import { useLocale } from '@/i18n';

const STATUS_COLORS = ['#20594B', '#B88339', '#A14430'] as const;

function Ring() {
  const { onTrack, atRisk, overdue } = strategyDashboardMetrics;
  const total = onTrack + atRisk + overdue;
  const segments = [
    ...Array.from({ length: onTrack }, () => STATUS_COLORS[0]),
    ...Array.from({ length: atRisk }, () => STATUS_COLORS[1]),
    ...Array.from({ length: overdue }, () => STATUS_COLORS[2]),
  ];
  const r = 42;
  const stroke = 10;
  const c = 2 * Math.PI * r;
  const gap = 1.5;
  const unit = (c - gap * total) / total;
  let offset = 0;

  return (
    <svg viewBox="0 0 120 120" className="h-36 w-36" aria-hidden="true">
      <g transform="rotate(-90 60 60)">
        {segments.map((color, i) => {
          const dash = `${unit} ${c - unit}`;
          const el = (
            <circle
              key={i}
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke={color}
              strokeWidth={stroke}
              strokeDasharray={dash}
              strokeDashoffset={-offset}
            />
          );
          offset += unit + gap;
          return el;
        })}
      </g>
    </svg>
  );
}

function ScaleRow({ filled, label, accent }: { filled: number; label: string; accent?: boolean }) {
  const total = strategyDashboardMetrics.planSlots;
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-3">
      <div>
        <p className={`font-sans text-sm ${accent ? 'text-[#A14430]' : 'text-ink-secondary'}`}>{label}</p>
        <div className="mt-2 flex gap-1" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-3 flex-1 rounded-sm ${i < filled ? (accent ? 'bg-[#A14430]' : 'bg-[#20594B]') : 'bg-line'}`}
            />
          ))}
        </div>
      </div>
      <span className="font-display text-2xl text-ink">{filled}</span>
    </div>
  );
}

export function StrategyDashboard() {
  const locale = useLocale();
  const c = strategyDashboardContent[locale];
  const [phase, setPhase] = useState<'before' | 'after'>('before');

  return (
    <aside
      id="strategy-dashboard"
      className="rounded-sm border border-line border-t-[4px] border-t-accent bg-white p-4 md:p-7"
      style={{ backgroundColor: '#fff', boxShadow: '0 0 0 1px transparent' }}
    >
      <div className="rounded-sm" style={{ backgroundColor: '#FAF8F3', margin: '-1rem', padding: '1rem' }}>
        <div className="md:p-3">
          <p className="font-sans text-xs font-semibold uppercase tracking-wide text-ink-secondary">
            {c.type} · {c.slice}
          </p>
          <h3 className="mt-2 font-display text-[1.7rem] font-medium leading-tight text-ink md:text-[2.2rem]">
            {c.title}
          </h3>

          <div className="mt-5 grid gap-5 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="relative mx-auto flex items-center justify-center">
              <Ring />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display text-2xl text-ink">12</span>
                <span className="font-sans text-xs text-ink-secondary">{c.center.replace(/^\d+\s*/, '')}</span>
              </div>
            </div>
            <ul className="space-y-2 font-sans text-[0.95rem] text-ink" aria-label={c.center}>
              <li className="flex items-center gap-2">
                <i className="inline-block h-3 w-3 rounded-sm" style={{ background: STATUS_COLORS[0] }} aria-hidden />
                {c.legendOnTrack}
              </li>
              <li className="flex items-center gap-2">
                <i className="inline-block h-3 w-3 rounded-sm" style={{ background: STATUS_COLORS[1] }} aria-hidden />
                {c.legendAtRisk}
              </li>
              <li className="flex items-center gap-2">
                <i className="inline-block h-3 w-3 rounded-sm" style={{ background: STATUS_COLORS[2] }} aria-hidden />
                {c.legendOverdue}
              </li>
            </ul>
          </div>

          <div className="mt-6 border-t border-line pt-5">
            <p className="font-display text-lg text-ink">{c.initiative}</p>
            <p className="mt-1 font-sans text-sm text-ink-secondary">{c.checkpoint}</p>
            <p className="mt-1 font-sans text-sm font-semibold text-[#A14430]">{c.status}</p>
            <div className="mt-4 space-y-3">
              <ScaleRow filled={strategyDashboardMetrics.planSlots} label={c.planScale} />
              <ScaleRow filled={strategyDashboardMetrics.actualSlots} label={c.actualScale} accent />
            </div>
          </div>

          <fieldset className="mt-6">
            <legend className="font-sans text-sm font-semibold text-ink">{c.decisionGroup}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-line bg-white px-3 font-sans text-sm">
                <input
                  type="radio"
                  name="strategy-dashboard-phase"
                  checked={phase === 'before'}
                  onChange={() => setPhase('before')}
                />
                {c.beforeLabel}
              </label>
              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-line bg-white px-3 font-sans text-sm">
                <input
                  type="radio"
                  name="strategy-dashboard-phase"
                  checked={phase === 'after'}
                  onChange={() => setPhase('after')}
                />
                {c.afterLabel}
              </label>
            </div>
          </fieldset>

          <div className="mt-4 min-h-[5.5rem]" aria-live="polite">
            {phase === 'before' ? (
              <p className="font-display text-[1.2rem] leading-snug text-ink md:text-[1.4rem]">{c.beforeQuestion}</p>
            ) : (
              <div className="space-y-2">
                <p className="font-display text-[1.2rem] leading-snug text-ink md:text-[1.4rem]">{c.afterDecision}</p>
                <p className="font-sans text-sm text-ink-secondary">{c.nextCheck}</p>
              </div>
            )}
          </div>

          <p className="mt-4 font-sans text-sm leading-relaxed text-ink-secondary">{c.sampleNote}</p>
        </div>
      </div>
    </aside>
  );
}
