import { Link } from 'react-router-dom';
import { insightMaterials } from '@/content/insights';
import { founderCard } from '@/content/founder';
import { localizedTo, useLocale } from '@/i18n';
import { assetUrl } from '@/lib/utils';

export function InsightsByline() {
  const locale = useLocale();
  const materials = insightMaterials[locale];
  const founder = founderCard[locale];

  return (
    <p className="insights-byline font-sans text-sm text-ink-secondary">
      <img
        src={assetUrl(founder.photo)}
        alt=""
        width={63}
        height={63}
      />
      <span>
        <span className="block font-semibold uppercase tracking-[0.06em] text-accent">
          {materials.column}
        </span>
        <Link
          to={`${localizedTo('/experts/', locale)}#yulia-gordeeva`}
          className="font-semibold text-accent underline-offset-2 hover:underline"
        >
          {materials.author}
        </Link>
      </span>
    </p>
  );
}
