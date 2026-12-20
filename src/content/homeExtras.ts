import type { Locale } from './types';
import type { ServiceId } from './services';

export type HomeToolLink = {
  service: ServiceId;
  title: string;
  description: string;
  primaryLabel: string;
  to: string;
  secondaryLabel: string;
  secondaryTo: string;
  thumb: 'scenario' | 'team' | 'onboarding';
};

export const homeToolLinks: Record<Locale, HomeToolLink[]> = {
  ru: [
    {
      service: 'market-research',
      title: 'Открывать ли сервис в новом регионе?',
      description:
        'Спрос подтвердили 3 из 10 компаний. За четыре часа бригада успела в 4 из 5 случаев.',
      primaryLabel: 'Сравнить четыре сценария',
      to: '/practices/market-research/#scenario-map',
      secondaryLabel: 'Сколько заказов даст прежний бюджет?',
      secondaryTo: '/practices/market-research/#acquisition-calculator',
      thumb: 'scenario',
    },
    {
      service: 'strategy-facilitation',
      title: 'Какой проект отложить в интересах холдинга?',
      description:
        'Одна команда инженеров на два дивизиона. За три месяца индекс оценок изменился с 3,1 до 3,7. Исполнено 4 из 6 решений.',
      primaryLabel: 'Разобрать решение топ-команды',
      to: '/practices/strategy-facilitation/#team-alignment',
      secondaryLabel: 'Кто согласует скидку, если директора нет на месте?',
      secondaryTo: '/practices/strategy-facilitation/#review-dashboard',
      thumb: 'team',
    },
    {
      service: 'employee-onboarding',
      title: 'Кого можно поставить в смену без наставника?',
      description:
        '12 сотрудников. На 60-й день готовы 8, план 9. У 3 из 4 оставшихся затруднения с согласованием.',
      primaryLabel: 'Посмотреть план адаптации на 90 дней',
      to: '/practices/employee-onboarding/#onboarding-dashboard',
      secondaryLabel: 'Как оценить ответ клиенту',
      secondaryTo: '/practices/employee-onboarding/#readiness-check',
      thumb: 'onboarding',
    },
  ],
  en: [
    {
      service: 'market-research',
      title: 'Should we launch our service in a new region?',
      description:
        'Demand confirmed by 3 of 10 firms. The crew reached 4 of 5 trial visits within four hours.',
      primaryLabel: 'Compare all four scenarios',
      to: '/practices/market-research/#scenario-map',
      secondaryLabel: 'How many orders can the original budget cover?',
      secondaryTo: '/practices/market-research/#acquisition-calculator',
      thumb: 'scenario',
    },
    {
      service: 'strategy-facilitation',
      title: 'Which project should the group postpone?',
      description:
        'One engineering team for two divisions. Over three months the score index moved from 3.1 to 3.7. 4 of 6 decisions were delivered.',
      primaryLabel: 'Explore the executive team’s decision',
      to: '/practices/strategy-facilitation/#team-alignment',
      secondaryLabel: 'Who can approve a discount when the manager is away?',
      secondaryTo: '/practices/strategy-facilitation/#review-dashboard',
      thumb: 'team',
    },
    {
      service: 'employee-onboarding',
      title: 'Who can work a shift without a mentor?',
      description:
        '12 people. On day 60, 8 are ready; the plan called for 9. Of the 4 remaining, 3 struggle with approvals.',
      primaryLabel: 'Explore the 90-day onboarding plan',
      to: '/practices/employee-onboarding/#onboarding-dashboard',
      secondaryLabel: 'Assess a customer reply',
      secondaryTo: '/practices/employee-onboarding/#readiness-check',
      thumb: 'onboarding',
    },
  ],
};

/** @deprecated kept for any residual imports; prefer homeToolLinks */
export const homeExampleLinks = homeToolLinks;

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
    editorialNote: 'Отдельная услуга — обновление базы знаний через Telegram и ИИ',
    editorialTo: '/practices/knowledge-management/#ai-editorial',
    items: [
      {
        id: 'market-research',
        label: 'Исследование рынка и бизнес-модель',
        outcome:
          'Расчёт затрат на запуск, прогноз спроса и условия, при которых окупятся вложения.',
      },
      {
        id: 'strategy-facilitation',
        label: 'Стратегические сессии',
        outcome: 'Решения по ключевым проектам, ответственные и график контрольных встреч.',
      },
      {
        id: 'employee-onboarding',
        label: 'Адаптация и обучение',
        outcome: 'Программа для конкретной должности с заданиями и критериями оценки.',
      },
      {
        id: 'knowledge-management',
        label: 'Корпоративные базы знаний',
        outcome:
          'Разборы проектов, решения опытных руководителей и рекомендации для следующих команд.',
      },
    ],
  },
  en: {
    label: 'Services',
    headline: 'What we work on',
    editorialNote: 'Separate service: knowledge base updates via Telegram and AI',
    editorialTo: '/practices/knowledge-management/#ai-editorial',
    items: [
      {
        id: 'market-research',
        label: 'Market research and business models',
        outcome:
          'Launch costs, a demand forecast and the sales volume needed to recover your investment.',
      },
      {
        id: 'strategy-facilitation',
        label: 'Strategy workshops',
        outcome: 'Agreed priorities for key projects, who is responsible and when to review progress.',
      },
      {
        id: 'employee-onboarding',
        label: 'Onboarding and training',
        outcome: 'A role-specific programme with practical assignments and assessment criteria.',
      },
      {
        id: 'knowledge-management',
        label: 'Corporate knowledge bases',
        outcome:
          'Project reviews that explain why experienced managers made key decisions and how other teams can apply them.',
      },
    ],
  },
};

export const homeKnowledgeTeaser: Record<
  Locale,
  { eyebrow: string; quote: string; question: string; linkLabel: string; to: string }
> = {
  ru: {
    eyebrow: 'Пример запроса в бюро',
    quote: 'Вся наша проектная экспертиза держится на нескольких людях. *Это наш «золотой круг».*',
    question: 'Что мы потеряем, если завтра из этого круга уйдут хотя бы двое?',
    linkLabel: 'Как сохранить опыт проектных команд',
    to: '/practices/knowledge-management/#request',
  },
  en: {
    eyebrow: 'Example client enquiry',
    quote:
      'A handful of people hold most of our project know-how. *We call them our “golden circle”.*',
    question: 'What would we lose if just two of those people left tomorrow?',
    linkLabel: 'How to retain project expertise',
    to: '/practices/knowledge-management/#request',
  },
};

export const homeInternational: Record<Locale, { headline: string; body: string }> = {
  ru: {
    headline: 'Работа с международными командами',
    body: 'Проводим сессии на русском, английском и французском языках. Работали с командами в странах СНГ, на Ближнем Востоке, в Северной Африке, Латинской Америке и Юго-Восточной Азии.',
  },
  en: {
    headline: 'Working with international teams',
    body: 'We run workshops in English, Russian and French. Our team has worked across the CIS, the Middle East and North Africa, Latin America and Southeast Asia.',
  },
};

export const homeContact: Record<Locale, { headline: string; body: string; subject: string }> = {
  ru: {
    headline: 'Написать в бюро',
    body: 'Какое решение предстоит принять вашей команде? Если срок уже известен, укажите его в письме.',
    subject: 'Задача для РАДАР EXECUTIVE',
  },
  en: {
    headline: 'Contact the bureau',
    body: 'What decision does your team need to make? If you have a deadline, please include it in your email.',
    subject: 'Enquiry for RADAR EXECUTIVE',
  },
};

export const homeToolsHeading: Record<Locale, string> = {
  ru: 'Инструменты для решений руководителя',
  en: 'Tools for executive decisions',
};
