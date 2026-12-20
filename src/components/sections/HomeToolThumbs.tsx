import { Link } from 'react-router-dom';
import { localizedTo, useLocale } from '@/i18n';
import { cn } from '@/lib/utils';

const caption = { ru: 'Данные условные', en: 'Illustrative data' } as const;

function Frame({
  to,
  children,
  className,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
}) {
  const locale = useLocale();
  return (
    <Link
      to={localizedTo(to, locale)}
      className={cn(
        'mt-4 block w-full max-w-sm rounded-sm border border-line bg-white p-3 no-underline md:mt-0',
        className,
      )}
      aria-hidden={false}
    >
      {children}
      <p className="mt-2 font-sans text-[0.7rem] text-ink-secondary">{caption[locale]}</p>
    </Link>
  );
}

/** Миниатюра сценарной карты 2×2 — выделен «Проверить один район». */
export function ScenarioThumb({ to }: { to: string }) {
  const locale = useLocale();
  const cells =
    locale === 'ru'
      ? [
          { label: 'Изменить предложение', hot: false },
          { label: 'Открыть продажи', hot: false },
          { label: 'Отложить запуск', hot: false },
          { label: 'Проверить один район', hot: true },
        ]
      : [
          { label: 'Revise the offer', hot: false },
          { label: 'Start selling', hot: false },
          { label: 'Postpone the launch', hot: false },
          { label: 'Test one district', hot: true },
        ];

  return (
    <Frame to={to}>
      <p className="font-sans text-[0.7rem] text-ink-secondary">
        {locale === 'ru'
          ? 'Спрос подтвердили 3 из 10 · Выезды 4 из 5'
          : 'Demand confirmed 3 of 10 · Visits 4 of 5'}
      </p>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {cells.map((cell) => (
          <div
            key={cell.label}
            className={cn(
              'rounded-sm border px-2 py-2 font-sans text-[0.65rem] leading-snug',
              cell.hot
                ? 'border-accent bg-[#E8F2EF] font-semibold text-accent'
                : 'border-line bg-[#F7F6F2] text-ink-secondary',
            )}
          >
            {cell.label}
          </div>
        ))}
      </div>
    </Frame>
  );
}

/** Миниатюра решения холдинга: сдвиг оценок и 4 из 6. */
export function TeamThumb({ to }: { to: string }) {
  const locale = useLocale();
  return (
    <Frame to={to}>
      <p className="font-sans text-[0.7rem] text-ink-secondary">
        {locale === 'ru'
          ? 'Одна команда инженеров на два дивизиона'
          : 'One engineering team for two divisions'}
      </p>
      <div className="mt-2 flex items-end gap-3">
        <div>
          <p className="font-display text-2xl leading-none text-ink">
            {locale === 'ru' ? '3,1 → 3,7' : '3.1 → 3.7'}
          </p>
          <p className="mt-1 font-sans text-[0.65rem] text-ink-secondary">
            {locale === 'ru' ? 'Индекс за 3 месяца' : 'Index over 3 months'}
          </p>
        </div>
        <div className="ml-auto text-right">
          <p className="font-display text-2xl leading-none text-accent">4 / 6</p>
          <p className="mt-1 font-sans text-[0.65rem] text-ink-secondary">
            {locale === 'ru' ? 'Решений исполнено' : 'Decisions delivered'}
          </p>
        </div>
      </div>
      <div className="mt-3 flex gap-0.5" aria-hidden="true">
        {[1, 1, 1, 1, 0, 0].map((done, i) => (
          <span
            key={i}
            className={cn('h-2 flex-1 rounded-sm', done ? 'bg-accent' : 'bg-line')}
          />
        ))}
      </div>
    </Frame>
  );
}

/** Миниатюра адаптации: 12 человек, день 60. */
export function OnboardingThumb({ to }: { to: string }) {
  const locale = useLocale();
  const cells = Array.from({ length: 12 }, (_, i) => {
    if (i < 8) return 'ready';
    if (i < 9) return 'plan';
    return 'gap';
  });

  return (
    <Frame to={to}>
      <p className="font-sans text-[0.7rem] text-ink-secondary">
        {locale === 'ru'
          ? '12 сотрудников · 60-й день: готовы 8, план 9'
          : '12 people · Day 60: 8 ready, plan 9'}
      </p>
      <div className="mt-2 grid grid-cols-12 gap-0.5" aria-hidden="true">
        {cells.map((state, i) => (
          <span
            key={i}
            className={cn(
              'aspect-square rounded-[2px]',
              state === 'ready' && 'bg-accent',
              state === 'plan' && 'bg-[#B88339]',
              state === 'gap' && 'bg-[#A14430]/30',
            )}
          />
        ))}
      </div>
      <p className="mt-2 font-sans text-[0.65rem] text-ink-secondary">
        {locale === 'ru'
          ? 'У 3 из 4 оставшихся затруднения с согласованием'
          : '3 of 4 remaining struggle with approvals'}
      </p>
    </Frame>
  );
}
