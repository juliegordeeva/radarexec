import { insightMaterials } from '@/content/insights';
import { useLocale } from '@/i18n';
import './insights.css';

export function ChangeTimeline() {
  const locale = useLocale();
  const chart = insightMaterials[locale].chart;
  return (
    <figure className="insights-chart">
      <figcaption className="insights-chart__head">{chart.title}</figcaption>
      <ol className="review-months">
        {chart.steps.map(([month, question]) => (
          <li key={month}>
            <span className="review-tile">{month}</span>
            <span><small>{locale === 'ru' ? month + '-й месяц' : 'Month ' + month}</small>{question}</span>
          </li>
        ))}
      </ol>
      <p className="insights-chart__note">{locale === 'ru'
        ? 'Предлагаемый график встреч с начала проекта. По итогам каждой встречи можно изменить объём работ.'
        : 'Proposed reviews from the start of the project. The team can revise the scope at each meeting.'}</p>
    </figure>
  );
}
