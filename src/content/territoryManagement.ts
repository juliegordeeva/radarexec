import type { ForumProgram } from './forumPrograms';
import type { Locale } from './types';

/**
 * Программа 02 — эффективное управление территориями (ГМУ).
 * Источник: V3_ ПП Эффективное управление территорией 2026.docx
 */
export const territoryManagementProgram: Record<Locale, ForumProgram> = {
  ru: {
    id: 'territory-management',
    slug: 'territory-management',
    number: '02',
    title: 'Эффективное управление территориями',
    shortTitle: 'Управление территориями',
    summary:
      'Участник обосновывает приоритет развития территории и необходимые ресурсы. Итог — проект, готовый к внедрению.',
    status: 'published',
    facts: [
      { label: 'Объём', value: '560 академических часов' },
      { label: 'Контактная работа', value: '176 часов' },
      { label: 'Самостоятельная работа', value: '384 часа' },
      { label: 'Форма', value: 'Очно-заочная, с дистанционными технологиями' },
    ],
    audience: [
      'Руководители губернских, городских и районных администраций',
      'Специалисты органов местного самоуправления',
      'Команды, отвечающие за стратегию СЭР, финансы, цифровую трансформацию и социальную политику территории',
    ],
    sections: [
      {
        heading: 'Цель программы',
        body: [
          'Сформировать у руководителей и специалистов администраций компетенции по стратегическому и пространственному планированию, цифровой трансформации, управлению муниципальной экономикой, партисипативным механизмам и проектной деятельности — для устойчивого развития территорий.',
        ],
      },
      {
        heading: 'Четыре темы программы',
        body: [
          'Стратегия — приоритеты развития территории, национальные цели до 2036 года, мастер-план и пространственное планирование.',
          'Экономика — налоговый потенциал, муниципальные финансы, контрактная система, ГЧП и привлечение инвестиций.',
          'Цифра — управление на основе данных, ГИС, цифровой профиль территории, «Умный город» и цифровая безопасность.',
          'Человеческий капитал — социальная политика, партисипативное управление, коммуникации, лидерство и работа с конфликтами.',
        ],
      },
      {
        heading: 'Формат обучения',
        body: [
          'Очно-заочная форма с применением дистанционных технологий: лекции, вебинары, практические занятия и выездные стажировки.',
          'Между модулями слушатели выполняют задания по своей территории — от аудита ресурсной базы до паспорта проектной инициативы.',
          'Итоговая аттестация — защита проекта развития территории, готового к внедрению, с финансово-экономическим обоснованием и оценкой эффектов.',
        ],
      },
      {
        heading: 'Результат для администрации',
        body: [
          'Команда администрации договаривается, кто отвечает за проект, какие правовые и бюджетные ограничения учесть, как сообщать о ходе работ и по каким показателям оценивать результат.',
          'Для своей территории участники готовят анализ ресурсов, план улучшения муниципальных услуг для жителей, аудит процессов и паспорт проекта.',
          'Проект развития территории, связанный с национальными проектами, мастер-планом и оценкой социально-экономической эффективности.',
        ],
      },
    ],
    curriculumLabel: 'Учебно-тематический план',
    curriculumIntro:
      'Шесть модулей — от правовых и экономических основ территории до структуры управления, коммуникаций, изменений и итогового проекта развития.',
    modules: [
      {
        number: '01',
        title: 'Правовые, экономические и цифровые основы управления территорией',
        hours: '100 часов',
        topics: [
          'Стратегическая сессия: приоритеты развития территории и национальные цели до 2036 года',
          'Организация местного самоуправления, разграничение полномочий и модели территориального устройства',
          'KPI муниципалитета, «Муниципальный диалог», оценка социально-экономической эффективности решений',
          'Правовые основы МСУ и градостроительное зонирование: от генплана до ПЗЗ, антикоррупционная экспертиза',
          'Управление на основе данных: статистика, ведомственный мониторинг, ГИС, цифровой профиль территории',
          'Экономика муниципальной сферы и налоговый потенциал. Маркетинг и брендинг территорий, КГС, агротуризм',
          'Бюджетный учёт, муниципальные финансы и управление собственностью. Контрактная система и ГЧП/концессии',
          'Промежуточная аттестация: анализ ресурсной базы и оценка налогового потенциала',
        ],
      },
      {
        number: '02',
        title: 'Социальные аспекты и человеческий капитал',
        hours: '80 часов',
        topics: [
          'Социальный менеджмент и партисипативное управление: клиентоцентричность, публичные слушания, инициативное бюджетирование',
          'Социальная защита и социальное проектирование: социальный контракт, адресная поддержка, оценка программ',
          'Управление занятостью, в том числе содействие занятости участников СВО и членов их семей',
          'Культурно-нравственные аспекты, сохранение наследия. Межрелигиозные и межнациональные коммуникации',
          'Развитие моногородов, агломераций и опорных населённых пунктов: межмуниципальная координация',
          'Управление конфликтами на территории, работа с ТОС, НКО и Общественными палатами',
          'Грантовая поддержка НКО как механизм решения социальных задач',
          'Промежуточная аттестация: дорожная карта клиентоцентричности и общественного участия',
        ],
      },
      {
        number: '03',
        title: 'Организация эффективной структуры управления. Управление исполнением',
        hours: '85 часов',
        topics: [
          'Основы менеджмента и административная реформа: делегирование, регламентация, цифровой контур управления',
          'Принятие решений и оценка эффективности: риск-менеджмент, прогнозирование последствий',
          'Стратегическое и пространственное планирование: стратегия СЭР, мастер-план, развитие агломераций',
          'Контроль персонала: обратная связь, наставничество, KPI подразделений, контроль расходов',
          'Мотивация и стимулирование на госслужбе. Кадровый резерв и работа с выгоранием',
          'Лучшие практики муниципалитетов-лидеров в Agile и бережливых технологиях',
          'Промежуточная аттестация: аудит эффективности управления («бережливое правительство»)',
        ],
      },
      {
        number: '04',
        title: 'Современная деловая и управленческая культура: эффективные коммуникации',
        hours: '60 часов',
        topics: [
          'Коммуникация администрации с жителями: барьеры, соцсети и мессенджеры',
          'Лидерство: стили, управленческая команда, распределённое лидерство',
          'Техники влияния и переговоры с бизнесом и ресурсоснабжающими организациями',
          'Публичные выступления главы/руководителя, ответы на острые вопросы СМИ',
          'Технология эффективного совещания: планёрки, штабы, оперативные форматы',
          'Промежуточная аттестация: assessment коммуникативных навыков',
        ],
      },
      {
        number: '05',
        title: 'Управление изменениями, инновациями и проектами',
        hours: '125 часов',
        topics: [
          'Управление переходом на новую модель МСУ. КРТ: механизмы, риски, практики',
          'Диагностика территории: PESTLE, SWOT, мастер-план (анализ и видение)',
          'Стратегии изменений, сопротивление коллектива, закрепление результатов',
          'Инновации: ИИ в госуправлении, «Умный город», цифровая зрелость и безопасность территории',
          'Лучшие практики регионов. Автоматизация услуг МФЦ и ЭДО',
          'Управление проектами: Agile, Scrum, бережливые технологии, инфраструктурное меню, ГЧП/МЧП',
          'Кейсы КГС, реновации, туристических кластеров, экологического менеджмента',
          'Промежуточные аттестации: анализ изменений, концепция инновации, паспорт проектной инициативы',
        ],
      },
      {
        number: '06',
        title: 'Итоговая работа: проект развития территории',
        hours: '110 часов',
        topics: [
          'Выбор темы и структура проекта: связь с нацпроектами и мастер-планом территории',
          'Содержание проекта: финансово-экономическое обоснование, Agile-дорожная карта, команда',
          'Ожидаемые эффекты, социальный и экономический результат, оценка рисков КРТ',
          'Публичная защита проекта перед комиссией',
        ],
      },
    ],
  },
  en: {
    id: 'territory-management',
    slug: 'territory-management',
    number: '02',
    title: 'Effective territory management',
    shortTitle: 'Territory management',
    summary:
      'Participants justify a development priority and the resources it requires — a project ready for implementation.',
    status: 'published',
    facts: [
      { label: 'Workload', value: '560 academic hours' },
      { label: 'Contact hours', value: '176 hours' },
      { label: 'Independent study', value: '384 hours' },
      { label: 'Format', value: 'Blended, with distance learning' },
    ],
    audience: [
      'Leaders of regional, city, and district administrations',
      'Specialists in local self-government',
      'Teams responsible for socio-economic strategy, finance, digital transformation, and social policy',
    ],
    sections: [
      {
        heading: 'Program goal',
        body: [
          'Build competencies in strategic and spatial planning, digital transformation, municipal economy management, participatory mechanisms, and project work — for sustainable territorial development.',
        ],
      },
      {
        heading: 'Four areas of study',
        body: [
          'Strategy — development priorities, national goals to 2036, master planning and spatial planning.',
          'Economy — tax potential, municipal finance, procurement, PPP, and investment attraction.',
          'Digital — data-driven management, GIS, territory digital profile, Smart City, and digital security.',
          'Human capital — social policy, participatory governance, communications, leadership, and conflict work.',
        ],
      },
      {
        heading: 'Learning format',
        body: [
          'Blended learning with distance technologies: lectures, webinars, practice, and field internships.',
          'Between modules, participants complete assignments for their own territory — from resource-base audit to a project passport.',
          'Final assessment — defense of a ready-to-implement territory development project with financial justification and impact assessment.',
        ],
      },
      {
        heading: 'Outcome for the administration',
        body: [
          'The local government team agrees who owns the project, which legal and budget limits apply, how to report progress and how to measure results.',
          'Participants prepare a local resource assessment, a plan to improve services for residents, a process audit and a project brief.',
          'A territory development project linked to national projects, the master plan, and socio-economic effectiveness.',
        ],
      },
    ],
    curriculumLabel: 'Curriculum',
    curriculumIntro:
      'Six modules — from legal and economic foundations of the territory to management structure, communications, change, and the final development project.',
    modules: [
      {
        number: '01',
        title: 'Legal, economic, and digital foundations of territory management',
        hours: '100 hours',
        topics: [
          'Strategy session: development priorities and national goals to 2036',
          'Local government, the allocation of powers and models of territorial organisation',
          'Municipal KPIs and socio-economic effectiveness of decisions',
          'Legal foundations and zoning: from general plan to land-use rules',
          'Data-driven management: statistics, monitoring, GIS, digital territory profile',
          'Municipal economy and tax potential. Territory branding and comfortable urban environment',
          'Budget accounting, municipal finance, property management. Procurement and PPP',
          'Interim assessment: resource-base analysis and tax-potential evaluation',
        ],
      },
      {
        number: '02',
        title: 'Social dimensions and human capital',
        hours: '80 hours',
        topics: [
          'Social management and participatory governance: customer-centricity and public participation',
          'Social protection and social design: targeted support and program evaluation',
          'Employment management, including support for veterans and their families',
          'Cultural heritage and interethnic / interfaith communications',
          'Monotowns, agglomerations, and anchor settlements: intermunicipal coordination',
          'Conflict management, local communities, NGOs, and public chambers',
          'NGO grant support as a tool for social problem-solving',
          'Interim assessment: customer-centricity and participation roadmap',
        ],
      },
      {
        number: '03',
        title: 'Effective management structure and execution',
        hours: '85 hours',
        topics: [
          'Management foundations and administrative reform: delegation, regulations, digital contour',
          'Decision-making and effectiveness assessment: risk management and forecasting',
          'Strategic and spatial planning: socio-economic strategy, master plan, agglomerations',
          'Staff control: feedback, mentoring, unit KPIs, spending control',
          'Motivation in public service. Talent pool and burnout prevention',
          'Best practices of leading municipalities in Agile and lean methods',
          'Interim assessment: management effectiveness audit (“lean government”)',
        ],
      },
      {
        number: '04',
        title: 'Modern managerial culture: effective communications',
        hours: '60 hours',
        topics: [
          'Administration-to-resident communication: barriers, social media, messengers',
          'Leadership: styles, management team, distributed leadership',
          'Influence techniques and negotiations with business and utilities',
          'Public speaking for leaders and handling tough media questions',
          'Effective meeting design: briefings, headquarters, operational formats',
          'Interim assessment: communication skills assessment',
        ],
      },
      {
        number: '05',
        title: 'Change, innovation, and project management',
        hours: '125 hours',
        topics: [
          'Transition to a new local self-government model. Integrated territory development',
          'Territory diagnosis: PESTLE, SWOT, master-plan analysis and vision',
          'Change strategies, resistance, and locking in results',
          'Innovation: AI in public administration, Smart City, digital maturity and security',
          'Regional best practices. Automation of public services and document flow',
          'Project management: Agile, Scrum, lean methods, infrastructure menu, PPP',
          'Cases in urban environment, renovation, tourism clusters, environmental management',
          'Interim assessments: change analysis, innovation concept, project passport',
        ],
      },
      {
        number: '06',
        title: 'Final assessment: a local development project',
        hours: '110 hours',
        topics: [
          'Topic selection and project structure linked to national projects and the master plan',
          'Project content: financial justification, Agile roadmap, team',
          'Expected social and economic effects, risk assessment',
          'Public defense before the commission',
        ],
      },
    ],
  },
};
