import type { Locale } from './types';
import type { ServiceId } from './services';

export type HomeExampleLink = {
  title: string;
  description: string;
  to: string;
  sampleNote: string;
  readerSees: string;
};

export const homeExampleLinks: Record<Locale, HomeExampleLink[]> = {
  ru: [
    {
      title: 'Как изменился бюджет пилота',
      description: 'Одно допущение о спросе и пересчёт лимита привлечения.',
      readerSees: 'Пересчёт бюджета привлечения после теста конверсии.',
      to: '/practices/market-research/#example',
      sampleNote: 'Образец. Условные данные',
    },
    {
      title: 'Что пересмотрели на контрольной встрече',
      description: 'Одна инициатива до и после сверки полномочий.',
      readerSees: 'Строка протокола и решение на сверке.',
      to: '/practices/strategy-facilitation/#example',
      sampleNote: 'Образец. Условные данные',
    },
    {
      title: 'Как руководитель принимает самостоятельную работу новичка',
      description: 'Маршрут, задание на допуск и критерий менеджера.',
      readerSees: 'Задание новичка и критерии руководителя.',
      to: '/practices/employee-onboarding/#example',
      sampleNote: 'Образец. Условные данные',
    },
  ],
  en: [
    {
      title: 'How a pilot budget changes',
      description: 'One demand assumption and a revised acquisition cap.',
      readerSees: 'Acquisition budget recalculated after a conversion test.',
      to: '/practices/market-research/#example',
      sampleNote: 'Illustrative example. Acquisition costs only.',
    },
    {
      title: 'What a review meeting changes',
      description: 'One initiative before and after checking authority.',
      readerSees: 'One protocol line and the decision at the review.',
      to: '/practices/strategy-facilitation/#example',
      sampleNote: 'Illustrative example.',
    },
    {
      title: 'How a manager signs off independent work',
      description: 'Onboarding route, sign-off task and manager criteria.',
      readerSees: 'New-hire task and manager acceptance criteria.',
      to: '/practices/employee-onboarding/#example',
      sampleNote: 'Illustrative example.',
    },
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
    editorialNote: 'Отдельный заказ: редакция базы знаний через Telegram и ИИ',
    editorialTo: '/practices/knowledge-management/#ai-editorial',
    items: [
      {
        id: 'market-research',
        label: 'Исследование рынка и бизнес-моделирование',
        outcome: 'Сколько вложить в запуск и какое допущение проверить первым.',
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
        outcome: 'Как коллега находит проверенный ответ и решает новый рабочий вопрос.',
      },
    ],
  },
  en: {
    label: 'Services',
    headline: 'What we work on',
    editorialNote: 'Separate engagement: Telegram and AI knowledge-base editorial',
    editorialTo: '/practices/knowledge-management/#ai-editorial',
    items: [
      {
        id: 'market-research',
        label: 'Market research and business modelling',
        outcome: 'How much to invest in a launch and which assumption to test first.',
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
        outcome: 'How a colleague finds an approved answer and handles a new case.',
      },
    ],
  },
};

/** Мини-образец бюджета на первом экране. */
export const heroBudgetSample: Record<
  Locale,
  {
    kicker: string;
    title: string;
    caption: string;
    planLabel: string;
    planValue: string;
    testLabel: string;
    testValue: string;
    finding: string;
    linkLabel: string;
    to: string;
  }
> = {
  ru: {
    kicker: 'Образец. Условные данные',
    title: 'Как тест меняет бюджет пилота',
    caption: 'Бюджет привлечения для 100 оплаченных заказов при цене обращения 2 000 ₽.',
    planLabel: 'План · конверсия 20%',
    planValue: '1 млн ₽',
    testLabel: 'После теста · конверсия 10%',
    testValue: '2 млн ₽',
    finding:
      'Команда оставляет лимит в 1 млн ₽ и планирует 50 заказов. Следующий тест — в другом канале.',
    linkLabel: 'Посмотреть расчёт',
    to: '/practices/market-research/#example',
  },
  en: {
    kicker: 'Illustrative example. Acquisition costs only.',
    title: 'How a test changes the pilot budget',
    caption: 'Acquisition budget for 100 paid orders at 2,000 ₽ per qualified lead.',
    planLabel: 'Plan · 20% conversion',
    planValue: '1M ₽',
    testLabel: 'After test · 10% conversion',
    testValue: '2M ₽',
    finding: 'The team keeps the 1M ₽ cap and plans for 50 orders. Next test: another channel.',
    linkLabel: 'View the calculation',
    to: '/practices/market-research/#example',
  },
};
