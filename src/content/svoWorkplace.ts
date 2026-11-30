import type { ForumProgram } from './forumPrograms';
import type { Locale } from './types';

/**
 * Программа 01 — обучение руководителей интеграции участников СВО.
 * Источники: Market ППК СВО, ППК 256, soprovoditelnoeESG,
 * Выездная лаборатория, https://hr.radarexec.ru/inclusive-lab.html
 */
export const svoWorkplaceProgram: Record<Locale, ForumProgram> = {
  ru: {
    id: 'svo-workplace',
    slug: 'svo-workplace',
    number: '01',
    title:
      'Обучение руководителей созданию рабочей среды для интеграции вернувшихся с СВО',
    shortTitle: 'Интеграция вернувшихся с СВО',
    summary:
      'Руководитель составляет рабочую карту изменений для своего подразделения. Форматы — выездная лаборатория и программа повышения квалификации.',
    status: 'published',
    facts: [
      { label: 'Выездная лаборатория', value: 'Аудит → 7 дней → месяц сопровождения' },
      { label: 'Программа ПК', value: '256 академических часов' },
      { label: 'Аудитория', value: 'Директора, HR, операционные руководители, ESG' },
      { label: 'Результат', value: 'Рабочая карта руководителя и директорский проект' },
    ],
    audience: [
      'Директора и операционные руководители компаний и холдингов',
      'HR-директора и руководители подразделений',
      'Директора ESG и кадровой устойчивости',
      'Управленческие команды регионов и корпоративных университетов',
    ],
    links: [
      {
        label: 'Выездная лаборатория — подробная HTML-версия',
        href: 'https://hr.radarexec.ru/inclusive-lab.html',
      },
    ],
    sections: [
      {
        heading: 'Зачем эта программа',
        body: [
          'На рынке есть либо отдельные ESG-блоки, либо программы для самих участников СВО и специалистов занятости. Управленческого продукта — как именно руководителю организовать рабочее пространство, распределение задач, цифровую среду и психологический климат коллектива — почти нет.',
          'Программа занимает эту нишу: учит действующих директоров и HR системно интегрировать участников СВО и людей с инвалидностью в корпоративную среду, а не только «включать тему» в повестку.',
        ],
      },
      {
        heading: 'Цель',
        body: [
          'Дать руководителям корпоративного сектора комплексный подход, видение и инструменты для проектирования доступной социальной и рабочей среды — с модулями по доступности, доступному контенту, цифровой поддержке и психологической адаптации.',
        ],
      },
      {
        heading: 'Четыре управленческие задачи',
        body: [
          'Организация рабочего пространства — физическая и средовая адаптация под сотрудников с инвалидностью и участников СВО.',
          'Перераспределение рабочих задач — пересборка ролей и процессов в команде под новый состав.',
          'Цифровое рабочее пространство — доступные цифровые инструменты и документооборот.',
          'Психологический комфорт коллектива — климат команды при появлении новых сотрудников.',
        ],
      },
      {
        heading: 'Что получает руководитель',
        body: [
          'Аудит текущих возможностей и ограничений предприятия.',
          'Рабочую карту — персональный план действий руководителя (в т.ч. горизонт 30/60/90).',
          'Обученную управленческую команду и HR-контур.',
          'Сопровождение внедрения после лаборатории.',
        ],
      },
      {
        heading: 'Формат 1. Выездная лаборатория инклюзивных пространств',
        body: [
          'Выездной продукт на площадке заказчика: обучение переносится в живую среду решений — в конкретные пространства, маршруты, команды и сервисные сценарии компании.',
          'Этап 1 (2 недели) — подготовка и аудит: пространство, процессы, цифровые инструменты, готовность команды.',
          'Этап 2 (7 дней) — 5 дней интенсива по управленческим моделям + 2 дня стратегической сессии со сборкой рабочей карты.',
          'Этап 3 (1 месяц) — сопровождение внедрения рабочей карты.',
          'Для форумов доступна демонстрационная стратегическая сессия: сжатый показ пути от аудита к рабочей карте — практический результат, а не панельная дискуссия.',
        ],
      },
      {
        heading: 'Архитектура 7-дневной лаборатории',
        body: [
          'День 1 — новая управленческая реальность.',
          'День 2 — инклюзивное пространство: аудит и проектирование.',
          'День 3 — команда, коммуникация, психологическая безопасность.',
          'День 4 — инклюзивный сервис и отраслевые кейсы.',
          'День 5 — управленческие решения и модели внедрения.',
          'День 6 — стратегическая сессия на площадке.',
          'День 7 — сборка плана внедрения.',
        ],
      },
      {
        heading: 'Формат 2. Программа повышения квалификации (256 часов)',
        body: [
          'Очно-заочная программа ДПО для директоров и HR: 6 модулей по 42 часа + защита директорского проекта.',
          'Итоговая аттестация — защита проекта «Интеграция участников СВО и сотрудников с инвалидностью в корпоративную и рабочую среду».',
          'По запросу компании возможен дополнительный блок по интеграции иностранных работников.',
          'Образовательная площадка и партнёры программы: Высшая школа корпоративного управления Финансового университета при Правительстве РФ; федеральный партнёр — Агентство стратегических инициатив; партнёр по инклюзии — Медиа Группа РуФилмз.',
        ],
      },
    ],
    curriculumLabel: 'Учебный план программы повышения квалификации',
    curriculumIntro:
      'Шесть модулей закрывают право и экономику инклюзии, HR-контур, психологическую безопасность, доступную среду и контент, цифровой мониторинг и директорский проект внедрения.',
    modules: [
      {
        number: '01',
        title: 'Государственная политика, право и экономика инклюзивного труда',
        hours: '42 часа',
        topics: [
          'Федеральное регулирование: занятость людей с инвалидностью, квоты, ИПРА, спецусловия труда, гарантии участникам СВО',
          'Меры господдержки: субсидии работодателям, региональные программы занятости и поддержки СВО',
          'Экономика инклюзии: текучесть, кадровый резерв, бренд работодателя, ESG-показатели',
          'Риски и ответственность работодателя. Базовая политика компании в сфере инклюзивного труда',
        ],
      },
      {
        number: '02',
        title: 'Управление инклюзивной командой и HR-контур',
        hours: '42 часа',
        topics: [
          'Портрет целевых групп: участники СВО, люди с инвалидностью — сильные стороны и ограничения',
          'Анализ вакансий и рабочих мест: риски, барьеры, «скрытые» требования',
          'Перепроектирование ролей: ДИ, частичная занятость, гибкие графики',
          'Инклюзивный рекрутинг, наставничество и сопровождение на рабочем месте',
        ],
      },
      {
        number: '03',
        title: 'Психологическая адаптация и безопасность',
        hours: '42 часа',
        topics: [
          'Особенности адаптации ветеранов СВО: стресс, травматический опыт, семейная динамика',
          'Психологическая безопасность: принципы, язык, правила обратной связи',
          'Конфликты и стигма: профилактика, вмешательство, медиация',
          'Профилактика выгорания у руководителей и HR. Маршрутизация к специалистам',
        ],
      },
      {
        number: '04',
        title: 'Доступная среда и доступный контент',
        hours: '42 часа',
        topics: [
          'Физическая доступность: навигация, входные группы, рабочие зоны, безопасные маршруты',
          'Универсальный дизайн для офисов и производственных площадок',
          'Доступный контент: аудиодескрипция, субтитры, простой и ясный язык',
          'Адаптация внутренних документов, LMS и корпоративного портала',
        ],
      },
      {
        number: '05',
        title: 'Цифровая поддержка, мониторинг и аналитика',
        hours: '42 часа',
        topics: [
          'Цифровой контур поддержки сотрудника — от найма до устойчивой работы',
          'Индивидуальные траектории в LMS, CRM и HR-системах',
          'KPI: удержание, вовлечённость, производительность, удовлетворённость, репутация',
          'Отчётность перед государством, корпорацией и общественными советами',
        ],
      },
      {
        number: '06',
        title: 'Директорский проект и защита',
        hours: '46 часов',
        topics: [
          'Исходный аудит: право, HR, психология, среда, цифра',
          'Цели, задачи и KPI. План изменений по блокам: команда, процессы, среда, цифровизация',
          'Бюджет и источники финансирования: госпрограммы, гранты, корпоративные фонды',
          'Риск-анализ, управление изменениями и итоговая защита проекта перед комиссией',
        ],
      },
    ],
  },
  en: {
    id: 'svo-workplace',
    slug: 'svo-workplace',
    number: '01',
    title:
      'Training leaders to create a workplace for integrating people returning from military service',
    shortTitle: 'Workplace integration after service',
    summary:
      'Managers leave with an action plan for their own workplace. Formats — on-site lab and a professional development programme.',
    status: 'published',
    facts: [
      { label: 'On-site lab', value: 'Audit → 7 days → 1 month support' },
      { label: 'PD program', value: '256 academic hours' },
      { label: 'Audience', value: 'Directors, HR, operations, ESG leads' },
      { label: 'Outcome', value: 'Leader action map and director project' },
    ],
    audience: [
      'Directors and operations leaders of companies and holdings',
      'HR directors and unit heads',
      'ESG and workforce resilience directors',
      'Regional management teams and corporate universities',
    ],
    links: [
      {
        label: 'Field lab details (in Russian)',
        href: 'https://hr.radarexec.ru/inclusive-lab.html',
      },
    ],
    sections: [
      {
        heading: 'About the field lab',
        body: [
          'In the field lab, managers examine an actual workplace, identify barriers and map changes to tasks or the employee’s route through the workplace. They then use this map to plan follow-up with their team. Detailed lab materials linked below are currently available in Russian.',
        ],
      },
      {
        heading: 'Why this program',
        body: [
          'The market offers either isolated ESG modules or programs for veterans and employment specialists. A management product — how a leader should organize workspace, task allocation, digital tools, and team climate — is almost missing.',
          'This program fills that gap: it trains sitting directors and HR to integrate veterans and people with disabilities into the corporate environment systemically — not just add the topic to the agenda.',
        ],
      },
      {
        heading: 'Goal',
        body: [
          'Give corporate leaders a complete approach, vision, and tools for designing accessible social and work environments — covering accessibility, accessible content, digital support, and psychological adaptation.',
        ],
      },
      {
        heading: 'Four management tasks',
        body: [
          'Workspace organization — physical and environmental adaptation.',
          'Task redistribution — rebuilding roles and processes for the new team mix.',
          'Digital workspace — accessible tools and document flow.',
          'Team psychological comfort — climate when new colleagues join.',
        ],
      },
      {
        heading: 'What the leader gets',
        body: [
          'An audit of the company’s current capabilities and constraints.',
          'An action map — a personal leadership plan (including a 30/60/90 horizon).',
          'A trained management team and HR contour.',
          'Implementation support after the lab.',
        ],
      },
      {
        heading: 'Format 1. On-site inclusive spaces lab',
        body: [
          'An on-site product at the client venue: learning moves into a live decision environment — real spaces, routes, teams, and service scenarios.',
          'Stage 1 (2 weeks) — preparation and audit: space, processes, digital tools, team readiness.',
          'Stage 2 (7 days) — 5 intensive days on management models + 2 strategy-session days to build the action map.',
          'Stage 3 (1 month) — implementation support for the action map.',
          'For forums, a demonstration strategy session is available: a compressed path from audit to action map — a practical result, not a panel discussion.',
        ],
      },
      {
        heading: '7-day lab architecture',
        body: [
          'Day 1 — the new management reality.',
          'Day 2 — inclusive space: audit and design.',
          'Day 3 — team, communication, psychological safety.',
          'Day 4 — inclusive service and industry cases.',
          'Day 5 — management decisions and implementation models.',
          'Day 6 — strategy session on site.',
          'Day 7 — assembly of the implementation plan.',
        ],
      },
      {
        heading: 'Format 2. Professional development program (256 hours)',
        body: [
          'A blended PD program for directors and HR: 6 modules of 42 hours plus defense of a director project.',
          'Final assessment — defense of the project “Integrating veterans and employees with disabilities into the corporate work environment.”',
          'On request, a block on integrating foreign workers can be added.',
          'Academic and partner frame: Higher School of Corporate Management, Financial University under the Government of the Russian Federation; federal partner — Agency for Strategic Initiatives; inclusion partner — RuFilms Media Group.',
        ],
      },
    ],
    curriculumLabel: 'Professional development curriculum',
    curriculumIntro:
      'Six modules cover inclusion law and economics, the HR contour, psychological safety, accessible space and content, digital monitoring, and the director implementation project.',
    modules: [
      {
        number: '01',
        title: 'Public policy, law, and economics of inclusive work',
        hours: '42 hours',
        topics: [
          'Federal regulation: disability employment, quotas, special conditions, guarantees for veterans',
          'State support: employer subsidies and regional employment programs',
          'Inclusion economics: retention, talent pool, employer brand, ESG metrics',
          'Employer risks and responsibility. Baseline company policy for inclusive work',
        ],
      },
      {
        number: '02',
        title: 'Inclusive team management and HR contour',
        hours: '42 hours',
        topics: [
          'Target-group profiles: veterans and people with disabilities — strengths and constraints',
          'Vacancy and workplace analysis: risks, barriers, hidden requirements',
          'Role redesign: job descriptions, part-time work, flexible schedules',
          'Inclusive recruiting, mentoring, and on-the-job support',
        ],
      },
      {
        number: '03',
        title: 'Psychological adaptation and safety',
        hours: '42 hours',
        topics: [
          'Veteran adaptation: stress, traumatic experience, family dynamics',
          'Psychological safety: principles, language, feedback rules',
          'Conflict and stigma: prevention, intervention, mediation',
          'Burnout prevention for leaders and HR. Routing to specialists',
        ],
      },
      {
        number: '04',
        title: 'Accessible environment and accessible content',
        hours: '42 hours',
        topics: [
          'Physical accessibility: navigation, entrances, work zones, safe routes',
          'Universal design for offices and production sites',
          'Accessible content: audio description, captions, plain language',
          'Adaptation of internal documents, LMS, and corporate portals',
        ],
      },
      {
        number: '05',
        title: 'Digital support, monitoring, and analytics',
        hours: '42 hours',
        topics: [
          'Digital support contour — from hiring to sustained work',
          'Individual pathways in LMS, CRM, and HR systems',
          'KPIs: retention, engagement, productivity, satisfaction, reputation',
          'Reporting to the state, the corporation, and public boards',
        ],
      },
      {
        number: '06',
        title: 'Director project and defense',
        hours: '46 hours',
        topics: [
          'Baseline audit: law, HR, psychology, environment, digital',
          'Goals, tasks, and KPIs. Change plan across team, processes, space, digitalization',
          'Budget and funding: state programs, grants, corporate funds',
          'Risk analysis, change management, and final project defense',
        ],
      },
    ],
  },
};
