import type { Locale } from './types';

type HeroContent = {
  meta: { id: string };
  headline: string;
  subheadline: string;
  body?: string;
  primaryLabel: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export const heroContent: Record<Locale, HeroContent> = {
  ru: {
    meta: { id: 'hero' },
    headline:
      'Помогаем собственникам и топ-командам принимать согласованные решения в период изменений',
    subheadline:
      'Помогаем решить, сколько вложить в новое направление, о чём должна договориться топ-команда и как сохранить знания при изменениях. Исследуем рынок и бизнес-модель, ведём стратегические сессии и выстраиваем обучение под задачи конкретных команд.',
    primaryLabel: 'Обсудить задачу',
    secondaryLabel: 'Посмотреть примеры',
    secondaryHref: '#changes',
  },
  en: {
    meta: { id: 'hero' },
    headline: 'We help owners and leadership teams make aligned decisions through change',
    subheadline:
      'We help leadership teams decide how much to invest in a new market, where to align priorities and how to keep critical knowledge inside the business. We combine market research, business modelling, strategy facilitation and role-specific learning.',
    primaryLabel: 'Discuss your challenge',
    secondaryLabel: 'View examples',
    secondaryHref: '#changes',
  },
};
