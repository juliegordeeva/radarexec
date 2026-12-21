import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  canvasAreaByIndex,
  canvasBlockOrder,
  marketBasis,
  marketCanvas,
} from '@/content/marketCanvas';
import { useLocale } from '@/i18n';
import './business-model-canvas.css';

export function BusinessModelCanvas() {
  const locale = useLocale();
  const copy = marketCanvas[locale];
  const basis = marketBasis[locale];
  const { hash } = useLocation();
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (hash === '#business-model' && detailsRef.current) {
      detailsRef.current.open = true;
    }
  }, [hash]);

  return (
    <div className="mt-2">

      <details
        ref={detailsRef}
        id="business-model"
        className="scroll-mt-[5.5rem] border-y border-line py-4"
      >
        <summary className="cursor-pointer font-display text-2xl font-medium text-ink">{copy.see}</summary>

        <div className="canvas-head mt-6 max-w-4xl">
          <p className="font-sans text-sm font-semibold text-accent">{copy.source}</p>
          <h3 className="mt-2 font-display text-[1.6rem] font-medium text-ink md:text-3xl">{copy.board}</h3>
          <p className="mt-3 font-sans text-base text-ink-secondary">{copy.note}</p>
        </div>

        <div className="bmc-grid mt-6 gap-2">
          {canvasBlockOrder.map((index) => {
            const name = copy.names[index];
            const [asIs, toBe] = copy.prompts[index];
            const area = canvasAreaByIndex[index];
            return (
              <article
                key={name}
                className="bmc-block min-w-0 border border-line border-t-[3px] border-t-accent bg-white p-3.5"
                style={{ gridArea: area }}
              >
                <h4 className="font-sans text-base font-semibold text-accent md:text-lg">{name}</h4>
                <dl className="mt-2 space-y-3">
                  <div>
                    <dt className="font-sans text-xs font-bold uppercase tracking-wide text-ink-secondary">
                      {copy.when[0]}
                    </dt>
                    <dd className="mt-1 font-sans text-sm leading-snug text-ink md:text-base">{asIs}</dd>
                  </div>
                  <div>
                    <dt className="font-sans text-xs font-bold uppercase tracking-wide text-ink-secondary">
                      {copy.when[1]}
                    </dt>
                    <dd className="mt-1 font-sans text-sm leading-snug text-ink md:text-base">{toBe}</dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>

        <p className="mt-6">
          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
          >
            {copy.return} ↑
          </a>
        </p>
      </details>

      <div className="mt-10 max-w-3xl">
        <h3 className="font-display text-2xl font-medium text-ink">{basis.heading}</h3>
        <p className="mt-4 font-sans text-base text-ink-secondary">{locale==='ru'?'Оценим спрос и затраты на запуск или перезапуск продукта, автоматизацию и цифровизацию направления. Сначала разберём, что меняется в отрасли, затем проверим, как это скажется на вашей марже.':'We assess demand and costs for a launch, a relaunch or an investment in automation or digitalisation. We examine industry trends and calculate their impact on your margins.'}</p>
        <p className="mt-4 font-sans text-base text-ink-secondary">{basis.market}</p>
        <p className="mt-4 font-sans text-base text-ink-secondary">{basis.economics}</p>
        <p className="method-note">{locale==='ru'?'Операционная безубыточность показывает, сколько продаж за период покроют постоянные расходы. Для окупаемости запуска отдельно считаем первоначальные вложения, оборотный капитал и денежный поток по месяцам.':'Operating break-even tells us how many sales cover fixed costs for the period. To estimate when the investment pays back, we model upfront spending, working capital and monthly cash flows.'}</p>
      </div>
    </div>
  );
}
