import type { Locale } from './types';
import type { ServiceId } from './services';

type HomeExampleLink = { service: ServiceId; title: string; description: string; to: string };

export const homeExampleLinks: Record<Locale, HomeExampleLink[]> = {
  ru: [
    { service: 'market-research', title: 'Сколько заказов даст прежний бюджет?', description: 'Когда оплачивает каждый десятый, посчитайте, на сколько заказов хватит миллиона рублей.', to: '/practices/market-research/#acquisition-calculator' },
    { service: 'strategy-facilitation', title: 'Что директора изменили на контрольной встрече?', description: 'Посмотрите, почему новые правила скидок ввели только в одном из трёх филиалов.', to: '/practices/strategy-facilitation/#review-dashboard' },
    { service: 'employee-onboarding', title: 'Готов ли новичок работать без наставника?', description: 'Проверьте на одном обращении клиента, готов ли специалист поддержки работать самостоятельно.', to: '/practices/employee-onboarding/#readiness-check' },
    { service: 'knowledge-management', title: 'Что делать, если инструкция не даёт ответа?', description: 'Проследите, кому сотрудник передаёт исключение и кто утверждает новое правило.', to: '/practices/knowledge-management/#answer-card' },
  ],
  en: [
    { service: 'market-research', title: 'How many orders can the original budget cover?', description: 'See how far RUB 1 million goes when one enquiry in ten becomes a paid order.', to: '/practices/market-research/#acquisition-calculator' },
    { service: 'strategy-facilitation', title: 'What did the directors change at the review?', description: 'See why only one of three branches introduced the new discount rules.', to: '/practices/strategy-facilitation/#review-dashboard' },
    { service: 'employee-onboarding', title: 'Can the new employee handle a request independently?', description: 'Use one customer request to see whether a support specialist can work independently.', to: '/practices/employee-onboarding/#readiness-check' },
    { service: 'knowledge-management', title: 'What if the procedure does not cover the case?', description: 'Follow an exception from the first customer request to approval of the revised rule.', to: '/practices/knowledge-management/#answer-card' },
  ],
};

export const homeServiceLinks: Record<
  Locale,
  {
    label: string;
    headline: string;
    editorialNote: string;
    editorialTo: string;
    items: { id: ServiceId; label: string; outcome: string }[];
  }
> = {
  ru: {
    label: 'Направления',
    headline: 'Направления работы',
    editorialNote: 'Обновление действующей базы знаний через Telegram и ИИ можно заказать отдельно.',
    editorialTo: '/practices/knowledge-management/#ai-editorial',
    items: [
      {
        id: 'market-research',
        label: 'Исследование рынка и бизнес-моделирование',
        outcome: 'Сравним затраты и спрос. Покажем, при каких условиях стоит начинать продажи.',
      },
      {
        id: 'strategy-facilitation',
        label: 'Стратегические сессии и фасилитация',
        outcome: 'О чём договорились руководители и что они проверят на контрольной встрече.',
      },
      {
        id: 'employee-onboarding',
        label: 'Адаптация сотрудников и корпоративное обучение',
        outcome: 'Какое задание покажет, что новичок готов работать самостоятельно.',
      },
      {
        id: 'knowledge-management',
        label: 'Базы знаний и передача экспертизы',
        outcome: 'Что делать сотруднику, если инструкция не отвечает на вопрос клиента?',
      },
    ],
  },
  en: {
    label: 'Services',
    headline: 'What we work on',
    editorialNote: 'You can commission Telegram and AI-assisted updates for an existing knowledge base.',
    editorialTo: '/practices/knowledge-management/#ai-editorial',
    items: [
      {
        id: 'market-research',
        label: 'Market research and business modelling',
        outcome: 'Compare costs and demand to see when it makes sense to launch.',
      },
      {
        id: 'strategy-facilitation',
        label: 'Strategy workshops and facilitation',
        outcome: 'What leaders agreed and what they will check at the review meeting.',
      },
      {
        id: 'employee-onboarding',
        label: 'Employee onboarding and corporate learning',
        outcome: 'Which task shows a new hire is ready to work independently.',
      },
      {
        id: 'knowledge-management',
        label: 'Knowledge bases and expertise transfer',
        outcome: 'What should an employee do when the procedure does not cover a customer’s question?',
      },
    ],
  },
};
