import type { Locale } from './types';

type HeroContent = {
  meta: { id: string };
  headline: string;
  subheadline: string;
  primaryLabel: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export const heroContent: Record<Locale, HeroContent> = {
  ru: {
    meta: { id: 'hero' },
    headline: "Стратегический консалтинг для собственников и топ-команд",
    subheadline: "Работаем с собственниками небольших компаний и руководителями международных групп. Вместе решаем, куда инвестировать, какие направления развивать и как подготовить компанию к следующему этапу роста.",
    primaryLabel: "Написать в бюро",
    secondaryLabel: "Посмотреть инструменты",
    secondaryHref: '#changes',
  },
  en: {
    meta: { id: 'hero' },
    headline: "Strategy consulting for business owners and leadership teams",
    subheadline: "We work with owners of small businesses and leaders of multinational groups to decide where to invest, which opportunities to pursue and how to prepare their organisations for the next stage of growth.",
    primaryLabel: "Contact the bureau",
    secondaryLabel: "View the tools",
    secondaryHref: '#changes',
  },
};
