import type { Locale } from './types';

type SeoEntry = { title: string; description: string };

type SeoContent = {
  home: SeoEntry;
  practices: SeoEntry;
  experts: SeoEntry;
  forumPrograms: SeoEntry;
  research: SeoEntry;
  notFound: SeoEntry;
};

export const seoContent: Record<Locale, SeoContent> = {
  ru: {
    home: {
      title: 'РАДАР EXECUTIVE — исследования рынка, стратегия и развитие команд',
      description:
        'Помогаем собственникам и топ-командам исследовать рынок, согласовать стратегию, наладить обучение и сохранить экспертизу в компании.',
    },
    practices: {
      title: 'Практики бюро для бизнеса и топ-команд — РАДАР EXECUTIVE',
      description:
        'Четыре направления и шесть форматов работы. Выберите управленческую задачу, посмотрите состав работ и пример результата.',
    },
    experts: {
      title: 'Эксперты и проектные команды — РАДАР EXECUTIVE',
      description:
        'Кто отвечает за продукт, бизнес-модель, оценку эффективности и обучение. Как собирается команда под задачу.',
    },
    forumPrograms: {
      title: 'Программы Форума Новых Идей для руководителей — РАДАР EXECUTIVE',
      description:
        'Три программы для руководителей: интеграция вернувшихся с СВО, управление территориями и корпоративный мини-МВА.',
    },
    research: {
      title: 'Исследование рынка и разработка бизнес-модели на заказ | РАДАР EXECUTIVE',
      description:
        'Исследуем отрасль, покупателей и экономику вашей компании. Проверяем спрос тестовым запуском и строим бизнес-модель.',
    },
    notFound: {
      title: 'Страница не найдена — РАДАР EXECUTIVE',
      description: 'Запрошенная страница не найдена.',
    },
  },
  en: {
    home: {
      title: 'RADAR EXECUTIVE — Market Research, Strategy and Team Development',
      description:
        'Market research, strategy facilitation, onboarding and knowledge transfer for owners and leadership teams.',
    },
    practices: {
      title: 'Advisory Services for Leadership Teams — RADAR EXECUTIVE',
      description:
        'Explore four advisory services and six engagement formats, with scope and examples for each business need.',
    },
    experts: {
      title: 'Experts and Project Teams — RADAR EXECUTIVE',
      description:
        'Meet the specialists who research demand, model the economics, facilitate workshops and design training. See their experience and the part they play in a project.',
    },
    forumPrograms: {
      title: 'Forum of New Ideas Programmes for Leaders — RADAR EXECUTIVE',
      description:
        'Three leadership programmes: workplace integration after service, territory management and corporate Mini-MBA.',
    },
    research: {
      title: 'Market research and business modelling for market entry | RADAR EXECUTIVE',
      description:
        'Assess sector demand, test buyer behaviour and model launch economics for your business.',
    },
    notFound: {
      title: 'Page not found — RADAR EXECUTIVE',
      description: 'The requested page could not be found.',
    },
  },
};
