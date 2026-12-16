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
    subheadline: "Вместе с вами определяем, куда инвестировать, что изменить в работе компании и как подготовить к этому команду.",
    primaryLabel: "Написать в бюро",
    secondaryLabel: "Посмотреть инструменты",
    secondaryHref: '#changes',
  },
  en: {
    meta: { id: 'hero' },
    headline: "Strategy consulting for business owners and leadership teams",
    subheadline: "We help you decide where to invest, what to change in your business and how to prepare your team.",
    primaryLabel: "Contact the bureau",
    secondaryLabel: "View the tools",
    secondaryHref: '#changes',
  },
};
