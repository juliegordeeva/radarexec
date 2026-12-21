import type { Locale } from './types';
import type { ForumProgram } from './forumPrograms';

/** Учебная программа «Корпоративный мини-МВА» по УТП «Эффективный руководитель» / ЕМВА. */
export const corporateMiniMbaProgram: Record<Locale, ForumProgram> = {
  ru: {
    id: 'corporate-mini-mba',
    slug: 'corporate-mini-mba',
    number: '03',
    title: 'Корпоративный мини-МВА',
    shortTitle: 'Корпоративный мини-МВА',
        summary:
          'Итог — защита проекта развития действующего бизнеса. Вопрос бизнеса → расчёт → решение, которое можно взять в работу.',
    status: 'published',
    facts: [
      { label: 'Вид образования', value: 'Профессиональная переподготовка' },
      { label: 'Аттестация', value: 'Защита выпускной квалификационной работы' },
    ],
    audience: [
      'Руководители департаментов и отделов',
      'Менеджеры среднего звена',
      'Ведущие специалисты и кадровый резерв компании',
    ],
    sections: [
      {
        heading: 'Цель программы',
        body: [
          'Формирование у руководителей, менеджеров среднего звена и ведущих специалистов системных компетенций в области стратегического, операционного, финансового и кадрового менеджмента — с адаптацией под специфику отрасли и задачи компании.',
        ],
      },
      {
        heading: 'Формат обучения',
        body: [
          'Корпоративный мини-МВА строится как программа профессиональной переподготовки: аудиторные занятия (лекции и практика) сочетаются с самостоятельной работой и подготовкой выпускного проекта.',
          'Итоговая аттестация — защита выпускной квалификационной работы: проект развития действующего направления бизнеса компании (повышение эффективности процессов, запуск сервиса, оптимизация операционной модели и др.).',
        ],
      },
    ],
    curriculumLabel: 'Учебно-тематический план',
    curriculumIntro:
      'Программа объединяет управленческие дисциплины мини-МВА: от контура управления и HR до стратегии, переговоров, процессов, проектов, права и информационных систем.',
    modules: [
      {
        number: '01',
        title: 'Эффективное управление',
        topics: [
          'Основные роли и функции менеджера. Контур управления. Делегирование полномочий и ответственности. Управление временем',
          'Власть, политика, стиль руководства. Лидерские навыки менеджера',
          'Как руководитель сравнивает варианты и выбирает решение',
          'Планирование, мониторинг, контроль, предоставление обратной связи подчинённым',
          'Организационная культура и её влияние на стиль и методы управления',
          'Мотивация и стимулирование труда персонала. Принципы хорошо организованной работы',
          'Управление различиями. Конфликт: источники, этапы, стратегии управления',
          'Рабочие группы и факторы их эффективности',
          'Управление организационными изменениями',
        ],
      },
      {
        number: '02',
        title: 'Управление человеческими ресурсами',
        topics: [
          'Система УЧР в организации. Особенности человеческих ресурсов. Управление ЧР как стратегическая функция. HR-стратегия',
          'Отбор и найм персонала. Подходы к закрытию вакансии, источники поиска, типичные ошибки. Адаптация новичков',
          'Оценка персонала. Качественные и количественные методы. KPI, связь с должностной инструкцией и моделью компетенций',
          'Обучение и развитие персонала. Четыре стадии обучения. Методы развития. Наставничество',
        ],
      },
      {
        number: '03',
        title: 'Маркетинг и управление взаимоотношениями с потребителем',
        topics: [
          'Потребитель, его потребности и поведение',
          'Маркетинговые исследования',
          'Маркетинговый комплекс 7P. Анализ продукта — основная выгода, сам продукт и дополнительный сервис. Жизненный цикл товара. Матрица БКГ. Стратегия «Голубого океана». Бренд и его ценность',
          'Цена и ценообразование в маркетинге',
          'Коммуникации в маркетинге',
        ],
      },
      {
        number: '04',
        title: 'Финансовый менеджмент для нефинансистов',
        topics: [
          'Бухгалтерский и управленческий учёт для менеджеров. Формы отчётности. Налоговые системы. ЦФО. Бюджетирование',
          'Финансовый менеджмент. Методики финансового анализа. CVP-анализ. Управление задолженностями и запасами. Дисконтирование',
          'Управленческая экономика. Факторы внешней и внутренней среды. Микро- и макроэкономическое равновесие',
        ],
      },
      {
        number: '05',
        title: 'Стратегия организации',
        topics: [
          'Стратегический анализ внешней среды: СТЭЭП-анализ, 5 сил Портера, ключевые факторы успеха, карта стратегических групп',
          'Анализ внутренней среды: ресурсы и способности организации, цепочка создания ценности',
          'SWOT-анализ',
          'Разработка стратегии: матрица Ансоффа, матрица Портера',
          'Стратегический выбор и реализация стратегии: сопротивления, риски',
          'Промежуточная защита стратегического проекта',
        ],
      },
      {
        number: '06',
        title: 'Эффективные переговоры: правила и приёмы',
        topics: [
          'Переговоры как форма деловых коммуникаций. Гарвардская модель. «Мягкие» и «жёсткие» переговоры',
          'Подготовка к переговорам. Сбор информации о партнёре. Потребности, интересы и позиции. Презентация предложения с позиции выгод партнёра',
          'Сложные переговоры: тактика, приёмы воздействия, манипуляции',
          'Противостояние жёстким переговорам. Управление возражениями. Выход из тупиковых ситуаций',
          'Заключительный этап переговоров. Действия при согласии и отказе партнёра',
        ],
      },
      {
        number: '07',
        title: 'Управление бизнес-процессами',
        topics: [
          'Сущность операционного менеджмента. Цепочка создания ценности. Стратегические цели операций',
          'Проектирование процесса. Планировка и потоки. Управление мощностями, спросом, очередями и цепочкой поставок',
          'Совершенствование операций: непрерывное улучшение, TQM, бережливое производство, автоматизация',
        ],
      },
      {
        number: '08',
        title: 'Управление проектами',
        topics: [
          'Определение проекта и проектного управления. Ключевые характеристики. Жизненные циклы проектов',
          'Планирование содержания. Основные документы. Структурная декомпозиция работ',
          'Планирование бюджетов проектов. Сметы и резервы затрат',
          'Управление выполнением проекта и коммуникации. Проектная отчётность. Метод освоенного объёма',
          'Управление рисками в проектах: идентификация, оценка, реагирование и контроль',
        ],
      },
      {
        number: '09',
        title: 'Правовые основы ведения бизнеса',
        topics: [
          'Понятие и признаки юридического лица',
          'Порядок создания и прекращения деятельности юридических лиц',
          'Виды юридических лиц, классификация и гражданско-правовое значение',
          'Коммерческие организации: законодательство и практика',
          'Некоммерческие организации: правовые нормы и практика',
          'Правовой аспект управления собственностью',
          'Внутрифирменное управление. Контракты и регуляторные требования',
        ],
      },
      {
        number: '10',
        title: 'Управление информационными системами в бизнесе',
        topics: [
          'Основы управления ИТ-инфраструктурой предприятия (ERP, системы учёта и документооборота)',
          'Применение информационных систем для регламентации деятельности',
          'Управление по целям и показателям с применением информационных систем. Дашборды для руководителей',
          'Организационное моделирование и автоматизация бизнес-процессов',
        ],
      },
      {
        number: '11',
        title: 'Итоговая аттестация',
        topics: [
          'Подготовка и защита выпускной квалификационной работы — проекта развития действующего направления бизнеса компании',
        ],
      },
    ],
  },
  en: {
    id: 'corporate-mini-mba',
    slug: 'corporate-mini-mba',
    number: '03',
    title: 'Corporate Mini-MBA',
    shortTitle: 'Corporate Mini-MBA',
        summary:
          'Participants defend a development proposal for an operating business — from a business question to a workable decision.',
    status: 'published',
    facts: [
      { label: 'Education type', value: 'Professional retraining' },
      { label: 'Assessment', value: 'Final qualification project defense' },
    ],
    audience: [
      'Department and unit heads',
      'Mid-level managers',
      'Leading specialists and the company’s talent pool',
    ],
    sections: [
      {
        heading: 'Program goal',
        body: [
          'To build systemic competencies in strategic, operational, financial, and people management for leaders, mid-level managers, and leading specialists — adapted to the company’s industry and priorities.',
        ],
      },
      {
        heading: 'Learning format',
        body: [
          'Corporate Mini-MBA is delivered as a professional retraining program: classroom lectures and practice combined with independent study and a final project.',
          'Final assessment is the defense of a qualification project: a development initiative for an existing business line (process efficiency, new service launch, operating-model optimization, and similar).',
        ],
      },
    ],
    curriculumLabel: 'Curriculum',
    curriculumIntro:
      'The program covers Mini-MBA management disciplines: from the management loop and HR to strategy, negotiations, operations, projects, law, and information systems.',
    modules: [
      {
        number: '01',
        title: 'Effective management',
        topics: [
          'Manager roles and functions. Management loop. Delegation and time management',
          'Power, politics, leadership style. Managerial leadership skills',
          'How managers compare options and reach a decision',
          'Planning, monitoring, control, and feedback to employees',
          'Organizational culture and its effect on management style and methods',
          'Motivation and incentives. Principles of well-organized work',
          'Managing differences. Conflict: sources, stages, management strategies',
          'Work groups and effectiveness factors',
          'Managing organizational change',
        ],
      },
      {
        number: '02',
        title: 'Human resource management',
        topics: [
          'HR system in the organization. People as a strategic resource. HR strategy',
          'Recruitment and hiring. Vacancy approaches, candidate sources, common mistakes. Onboarding',
          'People assessment. Qualitative and quantitative methods. KPIs linked to job descriptions and competency models',
          'Learning and development. Four stages of learning. Development methods. Mentoring',
        ],
      },
      {
        number: '03',
        title: 'Marketing and customer relationship management',
        topics: [
          'The customer, needs, and behavior',
          'Marketing research',
          'Marketing mix 7P. Core benefit, actual product and augmented offering. Product life cycle. BCG matrix. Blue Ocean strategy. Brand value',
          'Pricing in marketing',
          'Marketing communications',
        ],
      },
      {
        number: '04',
        title: 'Finance for non-financial managers',
        topics: [
          'Accounting and management accounting for managers. Reporting forms. Tax systems. Responsibility centers. Budgeting',
          'Financial management. Analysis methods. CVP analysis. Receivables and inventory. Discounting',
          'Managerial economics. External and internal factors. Micro- and macroeconomic equilibrium',
        ],
      },
      {
        number: '05',
        title: 'Organizational strategy',
        topics: [
          'External strategic analysis: STEEP, Porter’s five forces, critical success factors, strategic group map',
          'Internal analysis: resources and capabilities, value chain',
          'SWOT analysis',
          'Strategy design: Ansoff matrix, Porter matrix',
          'Strategic choice and implementation: resistance and risks',
          'Interim defense of the strategic project',
        ],
      },
      {
        number: '06',
        title: 'Effective negotiations',
        topics: [
          'Negotiations as business communication. Harvard model. Soft and hard negotiations',
          'Preparation. Partner research. Needs, interests, and positions. Benefit-based proposals',
          'Difficult negotiations: tactics, influence techniques, manipulations',
          'Countering hard negotiations. Objection handling. Breaking deadlocks',
          'Closing stage. Actions after yes and after no',
        ],
      },
      {
        number: '07',
        title: 'Business process management',
        topics: [
          'Operations management. Value chain. Strategic operations goals',
          'Process design. Layout and flows. Capacity, demand, queues, and supply chain',
          'Operations improvement: continuous improvement, TQM, lean, automation',
        ],
      },
      {
        number: '08',
        title: 'Project management',
        topics: [
          'Project and project management definitions. Key characteristics. Project life cycles',
          'Scope planning. Core documents. Work breakdown structure',
          'Project budgeting. Estimates and cost reserves',
          'Project execution and communications. Reporting. Earned value',
          'Project risk management: identify, assess, respond, control',
        ],
      },
      {
        number: '09',
        title: 'Legal foundations of business',
        topics: [
          'Legal entities: concept and features',
          'Creation and termination of legal entities',
          'Types of legal entities and civil-law implications',
          'Commercial organizations: law and practice',
          'Non-profit organizations: norms and practice',
          'Legal aspects of property management',
          'Internal governance. Contracts and regulatory requirements',
        ],
      },
      {
        number: '10',
        title: 'Information systems in business',
        topics: [
          'IT infrastructure management (ERP, accounting and document systems)',
          'Using information systems to regulate activity',
          'Management by objectives and KPIs with information systems. Executive dashboards',
          'Organizational modeling and process automation',
        ],
      },
      {
        number: '11',
        title: 'Final assessment',
        topics: [
          'Preparation and defense of the final qualification project — a development initiative for an existing business line',
        ],
      },
    ],
  },
};
