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
      'Проверяем, кто готов купить ваш продукт и сколько будет стоить запуск. На стратегической сессии помогаем директорам договориться, кто за что отвечает. Для сотрудников разрабатываем обучение и базы знаний на примерах из их работы.',
    primaryLabel: 'Написать бюро',
    secondaryLabel: 'Открыть инструменты',
    secondaryHref: '#changes',
  },
  en: {
    meta: { id: 'hero' },
    headline: 'We help owners and leadership teams make aligned decisions through change',
    subheadline:
      'We test who will buy your product and what it will cost to launch. In strategy workshops, we help directors agree who will do what. We build training and knowledge bases around the decisions your staff make at work.',
    primaryLabel: 'Email the bureau',
    secondaryLabel: 'Explore the tools',
    secondaryHref: '#changes',
  },
};
