import type { Locale } from './types';
import type { ServiceId } from './services';

export type HomeExampleLink = {
  title: string;
  description: string;
  to: string;
  sampleNote: string;
};

export const homeExampleLinks: Record<Locale, HomeExampleLink[]> = {
  ru: [
    {
      title: 'Как изменился бюджет пилота',
      description: 'Одно допущение о спросе и пересчёт лимита привлечения.',
      to: '/practices/market-research#example',
      sampleNote: 'Образец',
    },
    {
      title: 'Что пересмотрели на контрольной встрече',
      description: 'Одна инициатива до и после сверки полномочий.',
      to: '/practices/strategy-facilitation#example',
      sampleNote: 'Образец',
    },
    {
      title: 'Как руководитель принимает самостоятельную работу новичка',
      description: 'Маршрут, задание на допуск и критерий менеджера.',
      to: '/practices/employee-onboarding#example',
      sampleNote: 'Образец',
    },
  ],
  en: [
    {
      title: 'How a pilot budget changes',
      description: 'One demand assumption and a revised acquisition cap.',
      to: '/practices/market-research#example',
      sampleNote: 'Illustrative example',
    },
    {
      title: 'What a review meeting changes',
      description: 'One initiative before and after checking authority.',
      to: '/practices/strategy-facilitation#example',
      sampleNote: 'Illustrative example',
    },
    {
      title: 'How a manager signs off independent work',
      description: 'Onboarding route, sign-off task and manager criteria.',
      to: '/practices/employee-onboarding#example',
      sampleNote: 'Illustrative example',
    },
  ],
};

export const homeServiceLinks: Record<
  Locale,
  { label: string; headline: string; items: { id: ServiceId; label: string }[] }
> = {
  ru: {
    label: 'Направления',
    headline: 'Четыре направления работы',
    items: [
      { id: 'market-research', label: 'Исследование рынка и бизнес-моделирование' },
      { id: 'strategy-facilitation', label: 'Стратегические сессии и фасилитация' },
      { id: 'employee-onboarding', label: 'Адаптация и корпоративное обучение' },
      { id: 'knowledge-management', label: 'Базы знаний и передача экспертизы' },
    ],
  },
  en: {
    label: 'Services',
    headline: 'Four advisory services',
    items: [
      { id: 'market-research', label: 'Market research and business modelling' },
      { id: 'strategy-facilitation', label: 'Strategy workshops and facilitation' },
      { id: 'employee-onboarding', label: 'Employee onboarding and corporate learning' },
      { id: 'knowledge-management', label: 'Knowledge bases and expertise transfer' },
    ],
  },
};
