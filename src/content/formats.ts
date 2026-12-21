import type { FormatItem, Locale } from './types';

// Форматы работы бюро. Полный список — на странице «Практики»,
// подмножество (featuredFormatIds) — на главной.

type FormatsContent = {
  meta: { id: string; label: string };
  headline: string;
  intro: string;
  items: FormatItem[];
};

export const formatsContent: Record<Locale, FormatsContent> = {
  ru: {
    meta: { id: 'practices', label: 'Практики' },
    headline: 'Консалтинговые практики бюро',
    intro:
      'Одной команде нужно решить, стоит ли выходить на новый рынок. Другой — договориться, какой из двух проектов отложить. С какого вопроса начинается ваша работа?',
    items: [
      {
        id: 'unified-top-team',
        number: '01',
        title: 'Топ-команда как единый управленческий контур',
        situation:
          'Каждый директор отвечает за свой участок. Когда решение касается двух подразделений, оба ждут, что первый шаг сделает коллега.',
        whatWeDo:
          'На сессии руководители выбирают общие приоритеты, распределяют полномочия и договариваются, когда проверят исполнение.',
        format: 'Трёхдневная стратегическая сессия',
        forWhom: 'Собственники и топ-команды',
        cta: { label: 'Обсудить сессию топ-команды', variant: 'secondary' },
      },
      {
        id: 'strategic-sessions',
        number: '02',
        title: 'Стратегические модули антикризисной трансформации',
        situation:
          'Команда предложила несколько антикризисных мер. Теперь нужно выбрать первые, назначить ответственных и проверить, хватит ли людей и времени.',
        whatWeDo:
          'Помогаем выбрать первые действия и записать сроки. На сверке руководители сопоставляют план с фактической нагрузкой и решают, что изменить.',
        format: 'Двухнедельные стратегические модули',
        forWhom: 'Собственники, директора, топ-команды',
        cta: { label: 'Обсудить стратегические модули', variant: 'secondary' },
      },
      {
        id: 'knowledge-management',
        number: '03',
        title: 'Оценка систем управления знаниями',
        situation:
          'Сотрудники обращаются за одним и тем же ответом к одному эксперту. Если он в отпуске, работа останавливается.',
        whatWeDo:
          'За 30 дней проверим, как сотрудники ищут инструкции и кто умеет разбирать исключения. Предложим, что записать в базе и чему нужно научить коллег.',
        format: 'Тридцатидневная диагностика',
        forWhom: 'Компании, которые теряют экспертизу',
        cta: { label: 'Обсудить сохранение экспертизы', variant: 'secondary' },
      },
      {
        id: 'redistributed-teams',
        number: '04',
        title: 'Перераспределённые команды после реструктуризации',
        situation:
          'После слияния у руководителя больше сотрудников. У двух прежних команд разные правила согласования одной и той же работы.',
        whatWeDo:
          'Разбираем, какие задачи перешли между отделами, кто подтверждает результат и у кого стало слишком много работы. Вместе с руководителем меняем порядок передачи задач.',
        format: 'Практический курс',
        forWhom: 'Руководители изменившихся команд',
        cta: { label: 'Обсудить работу после реорганизации', variant: 'secondary' },
      },
      {
        id: 'multigen-teams',
        number: '05',
        title: 'Мультипоколенческие команды',
        situation:
          'Один сотрудник считает задачу переданной после сообщения в чате. Коллега ждёт личного подтверждения. Из-за этого оба теряют время.',
        whatWeDo:
          'Коуч (ICF) разбирает с командой спорный случай. Участники договариваются, кто передаёт задачу, как коллега подтверждает приём и когда нужен руководитель.',
        format: 'Обучающий корпоративный проект',
        forWhom: 'Смешанные по возрасту команды',
        cta: { label: 'Обсудить обучение команды', variant: 'secondary' },
      },
      {
        id: 'radar-races',
        number: '06',
        title: 'ГОНКИ РАДАР (RADAR Races) + стратегическая сессия',
        situation: 'У команды есть привычные правила. Во время гонки видно, какие из них участники используют, когда времени мало.',
        whatWeDo:
          'В первый день наблюдаем, кто принимает решение в гонке и как передаёт его команде. На следующий день участники разбирают один эпизод и договариваются, какое правило изменят в работе.',
        format: 'Двухдневный формат',
        forWhom: 'Лидеры и топ-команды',
        cta: { label: 'Запросить формат ГОНКИ РАДАР', variant: 'secondary' },
      },
    ],
  },
  en: {
    meta: { id: 'practices', label: 'Practices' },
    headline: 'Our consulting services',
    intro:
      'One team needs to decide whether to enter a new market. Another has to choose which project to put on hold. What decision is your team facing?',
    items: [
      {
        id: 'unified-top-team',
        number: '01',
        title: 'A leadership team that works as one',
        situation:
          'Each director is responsible for one function. When a decision involves two departments, each waits for the other to act.',
        whatWeDo:
          'In the workshop, directors agree on priorities, decide who has authority to act and set a date to review progress.',
        format: 'Three-day strategy session',
        forWhom: 'Owners and leadership teams',
        cta: { label: 'Discuss a leadership workshop', variant: 'secondary' },
      },
      {
        id: 'strategic-sessions',
        number: '02',
        title: 'Strategic modules for turnaround and transformation',
        situation:
          'The team has proposed several turnaround measures. It now needs to decide which come first, who will lead them and whether there is enough time and staff.',
        whatWeDo:
          'We help the team choose its first actions and set deadlines. At the review, directors compare the plan with the actual workload and decide what to change.',
        format: 'Two-week strategic modules',
        forWhom: 'Owners, directors, leadership teams',
        cta: { label: 'Discuss the strategy programme', variant: 'secondary' },
      },
      {
        id: 'knowledge-management',
        number: '03',
        title: 'Assessing knowledge management systems',
        situation:
          'Colleagues rely on the same expert for an answer. When that person is away, the work stops.',
        whatWeDo:
          'Over 30 days, we check how staff find instructions and who can handle exceptions. We recommend what to document and what colleagues need to practise.',
        format: 'Thirty-day assessment',
        forWhom: 'Companies losing expertise',
        cta: { label: 'Discuss knowledge retention', variant: 'secondary' },
      },
      {
        id: 'redistributed-teams',
        number: '04',
        title: 'Redistributed teams after restructuring',
        situation:
          'After a merger, a manager has more people to lead. The former teams still use different approval rules for the same work.',
        whatWeDo:
          'We trace which tasks have moved between teams, who approves the work and where people are overloaded. We help the manager revise the handover.',
        format: 'Applied course',
        forWhom: 'Leaders of reshaped teams',
        cta: { label: 'Discuss the team after restructuring', variant: 'secondary' },
      },
      {
        id: 'multigen-teams',
        number: '05',
        title: 'Multigenerational teams',
        situation:
          'One colleague thinks a chat message completes a handover. The other is waiting for confirmation. Both lose time.',
        whatWeDo:
          'An ICF coach helps the team review a disputed handover. Colleagues agree who passes on the work, how the recipient confirms it and when to involve a manager.',
        format: 'Corporate learning project',
        forWhom: 'Age-diverse teams',
        cta: { label: 'Discuss team training', variant: 'secondary' },
      },
      {
        id: 'radar-races',
        number: '06',
        title: 'RADAR Races + strategy session',
        situation:
          'Teams have established ways of making decisions. A race shows which ones they use under time pressure.',
        whatWeDo:
          'On day one, we observe who makes decisions during the race and how the team hears about them. On day two, participants review one incident and agree on a rule to change at work.',
        format: 'Two-day format',
        forWhom: 'Leaders and leadership teams',
        cta: { label: 'Request the RADAR Races format', variant: 'secondary' },
      },
    ],
  },
};

/** Главная: форматы 01, 02, 04, 06 — без пропусков в подборке. */
export const featuredFormatIds = [
  'unified-top-team',
  'strategic-sessions',
  'redistributed-teams',
  'radar-races',
];

/** Предметный пример и якорь на странице услуги (аудит 11.12). */
export const formatCatalogExtras: Record<
  string,
  Record<Locale, { example: string; serviceAnchor: string }>
> = {
  'unified-top-team': {
    ru: {
      example:
        'Как ответить покупателю до конца дня и сохранить маржу? Продажи, финансы и операционный директор согласуют правила.',
      serviceAnchor: '/practices/strategy-facilitation/#interest-matrix',
    },
    en: {
      example:
        'How can staff respond by the end of the day and protect margin? Sales, finance and operations agree on the rules.',
      serviceAnchor: '/practices/strategy-facilitation/#interest-matrix',
    },
  },
  'strategic-sessions': {
    ru: {
      example:
        'Можно ли передать филиалам право согласовывать скидки? Директора проверяют полномочия и разбирают две заявки.',
      serviceAnchor: '/practices/strategy-facilitation/#review-dashboard',
    },
    en: {
      example:
        'Can branches approve discounts? Directors check their authority and review two requests.',
      serviceAnchor: '/practices/strategy-facilitation/#review-dashboard',
    },
  },
  'knowledge-management': {
    ru: {
      example:
        'Клиент просит нестандартную скидку. Где заканчиваются полномочия менеджера и кто утверждает исключение?',
      serviceAnchor: '/practices/knowledge-management/#answer-card',
    },
    en: {
      example:
        'A customer wants a non-standard discount. What can the account manager approve, and who decides on an exception?',
      serviceAnchor: '/practices/knowledge-management/#answer-card',
    },
  },
  'redistributed-teams': {
    ru: {
      example:
        'На запросе клиента проверим, какой отдел отвечает и кто может согласовать исключение.',
      serviceAnchor: '/practices/employee-onboarding/#team-route',
    },
    en: {
      example:
        'Use a customer request to check which team responds and who can approve an exception.',
      serviceAnchor: '/practices/employee-onboarding/#team-route',
    },
  },
  'multigen-teams': {
    ru: {
      example: 'Две команды по-разному понимают, когда задача передана. Согласуем правило и проверим его на следующем запросе.',
      serviceAnchor: '/practices/employee-onboarding/#handover-learning',
    },
    en: {
      example: 'Two teams disagree on when a handover is complete. Agree a rule and test it on the next request.',
      serviceAnchor: '/practices/employee-onboarding/#handover-learning',
    },
  },
  'radar-races': {
    ru: {
      example:
        'День 1 — наблюдение под давлением. День 2 — какое правило принятия решений команда пересмотрела.',
      serviceAnchor: '/practices/strategy-facilitation/#race-review',
    },
    en: {
      example:
        'Day 1 — observation under pressure. Day 2 — which decision rule the team revised.',
      serviceAnchor: '/practices/strategy-facilitation/#race-review',
    },
  },
};

/** Короткая фраза о результате для главной (без номеров). */
export const featuredFormatOutcomes: Record<string, Record<Locale, string>> = {
  'unified-top-team': {
    ru: 'Общая повестка, роли и правила решений для топ-команды.',
    en: 'Shared agenda, roles and decision rules for the leadership team.',
  },
  'strategic-sessions': {
    ru: 'Что изменить первым, кто за это отвечает и когда директора проверят результат.',
    en: 'What comes first, who will do it and when the directors will review progress.',
  },
  'redistributed-teams': {
    ru: 'Кто принимает работу, которую раньше выполнял другой отдел.',
    en: 'Who signs off work that used to belong to another department.',
  },
  'radar-races': {
    ru: 'В гонке видно, кто решает, когда времени мало. На следующий день команда разбирает этот эпизод.',
    en: 'The race shows who makes a call under time pressure. The team reviews that moment the next day.',
  },
};
