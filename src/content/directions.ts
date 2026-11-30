export type DirectionItem = {
  id: string;
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
};

type DirectionsContent = {
  meta: { id: string; label: string };
  headline: string;
  intro: string;
  items: DirectionItem[];
};

/** Четыре направления RADAR Bureau (RU-архитектура главной). */
export const directionsContent: Record<'ru', DirectionsContent> = {
  ru: {
    meta: { id: 'directions', label: 'Направления' },
    headline: 'Направления работы',
    intro:
      'Четыре контура работы с собственниками и топ-командами — от исследования до программ для руководителей.',
    items: [
      {
        id: 'research',
        number: '01',
        title: 'Корпоративные исследования',
        description:
          'Исследуем рынок, клиентов, конкурентов, управленческие процессы и сценарии развития. Отделяем подтвержденные данные от гипотез и переводим выводы в вопросы, которые должна решить топ-команда.',
        ctaLabel: 'Обсудить исследование',
        href: '/research',
      },
      {
        id: 'strategy-sessions',
        number: '02',
        title: 'Стратегические сессии',
        description:
          'Проектируем и проводим сессии для собственников и руководителей. Помогаем договориться о приоритетах, решениях, ответственности и следующем цикле действий.',
        ctaLabel: 'Обсудить стратегическую сессию',
        href: '/practices/strategy-facilitation',
      },
      {
        id: 'corporate-change',
        number: '03',
        title: 'Корпоративные изменения',
        description:
          'Помогаем восстановить координацию после реструктуризации, пересобрать роли, правила взаимодействия и управленческие процессы.',
        ctaLabel: 'Описать ситуацию',
        href: '/practices/employee-onboarding',
      },
      {
        id: 'leadership-development',
        number: '04',
        title: 'Развитие руководителей',
        description:
          'Создаем корпоративные программы и практические модули для руководителей с учетом бизнес-задачи, уровня участников и контекста компании.',
        ctaLabel: 'Обсудить программу',
        href: '/forum-programs',
      },
    ],
  },
};
