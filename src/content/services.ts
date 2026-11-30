import type { Locale } from './types';

export type ServiceId =
  | 'market-research'
  | 'strategy-facilitation'
  | 'employee-onboarding'
  | 'knowledge-management';

export type ServiceBlock = {
  heading: string;
  body: string[];
};

export type ServiceExample = {
  label: string;
  title: string;
  body: string[];
  note: string;
};

export type ServicePage = {
  id: ServiceId;
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  blocks: ServiceBlock[];
  example: ServiceExample;
  related: { label: string; to: string }[];
  emailKey: ServiceId | 'knowledge-editorial';
  ctaLabel: string;
  secondaryCta?: { label: string; emailKey: 'knowledge-editorial'; anchor: string };
};

export type ServiceCard = {
  id: ServiceId;
  title: string;
  situation: string;
  linkLabel: string;
};

type ServicesCatalog = {
  label: string;
  headline: string;
  cards: ServiceCard[];
};

export const servicesCatalog: Record<Locale, ServicesCatalog> = {
  ru: {
    label: 'Направления',
    headline: 'Направления работы',
    cards: [
      {
        id: 'market-research',
        title: 'Исследование рынка и бизнес-моделирование',
        situation:
          'Нужно понять, есть ли рынок и сможет ли компания на нём заработать, прежде чем выделять бюджет на запуск.',
        linkLabel: 'Состав работ и пример',
      },
      {
        id: 'strategy-facilitation',
        title: 'Стратегические сессии и фасилитация',
        situation:
          'Финансы, продажи и операции защищают разные приоритеты — команде нужно договориться и проверить решение.',
        linkLabel: 'Состав работ и пример',
      },
      {
        id: 'employee-onboarding',
        title: 'Адаптация сотрудников и корпоративное обучение',
        situation:
          'Новичок прошёл курсы, но руководителю ещё нужно понять, можно ли передать ему самостоятельную работу.',
        linkLabel: 'Состав работ и пример',
      },
      {
        id: 'knowledge-management',
        title: 'Базы знаний и передача экспертизы',
        situation:
          'Ответ на сложный вопрос может дать только один эксперт — работа команды зависит от его доступности.',
        linkLabel: 'Состав работ и пример',
      },
    ],
  },
  en: {
    label: 'Services',
    headline: 'Our services',
    cards: [
      {
        id: 'market-research',
        title: 'Market research and business modelling',
        situation:
          'Before committing budget, you need to know whether buyers will pay and whether your business can serve them profitably.',
        linkLabel: 'Scope and example',
      },
      {
        id: 'strategy-facilitation',
        title: 'Strategy workshops and facilitation',
        situation:
          'Sales, finance and operations defend different priorities — the team needs a decision and a way to review it.',
        linkLabel: 'Scope and example',
      },
      {
        id: 'employee-onboarding',
        title: 'Employee onboarding and corporate learning',
        situation:
          'Completing a course says little about whether a new hire can handle the next customer request independently.',
        linkLabel: 'Scope and example',
      },
      {
        id: 'knowledge-management',
        title: 'Knowledge bases and expertise transfer',
        situation:
          'When only one person can resolve an exception, the team has to wait for that expert.',
        linkLabel: 'Scope and example',
      },
    ],
  },
};

export const servicesContent: Record<Locale, Record<ServiceId, ServicePage>> = {
  ru: {
    'market-research': {
      id: 'market-research',
      path: '/practices/market-research',
      title: 'Исследование рынка и разработка бизнес-модели на заказ | РАДАР EXECUTIVE',
      description:
        'Исследуем отрасль, покупателей и экономику вашей компании. Проверяем спрос тестовым запуском и строим бизнес-модель. Модель можно заказать отдельно.',
      h1: 'Исследование рынка и бизнес-моделирование',
      intro:
        'Прежде чем выделить деньги на запуск, нужно понять две вещи: есть ли рынок и сможет ли именно ваша компания на нём заработать. Мы изучаем отрасль и проверяем выводы на вашей бизнес-модели. В итоге у руководителя есть расчёт, в котором видно, от чего зависит решение о запуске.',
      blocks: [
        {
          heading: 'Что влияет на решение о запуске',
          body: [
            'Начинаем с вопроса заказчика. В какой сегмент выходить? Какую цену выдержит покупатель? Хватит ли действующих каналов, команды и мощностей? Договариваемся, какое решение предстоит принять и какие данные способны его изменить.',
            'На макроуровне разбираем отраслевой спрос, регулирование, импорт и товары-заменители там, где они меняют картину рынка. На микроуровне изучаем покупателей, конкурентов, поставщиков, каналы продаж и условия сделки. Затем сверяем рыночные выводы с внутренней экономикой компании: маржой, загрузкой, стоимостью привлечения и ресурсом на запуск.',
          ],
        },
        {
          heading: 'Как проверяем расчёт',
          body: [
            'Выбираем критичное допущение. Например, продажи планируют продать через партнёров по новой цене. Согласуем, какое действие покупателя будет достаточным сигналом, проводим тестовый запуск и пересчитываем сценарии. В модели отделяем наблюдаемые данные от предположений и указываем, при каком результате стоит менять объём вложений.',
          ],
        },
        {
          heading: 'Что можно заказать отдельно',
          body: [
            'Если данные уже собраны, разработаем бизнес-модель по вашим вводным. Покажем, кто платит за продукт, как формируется выручка, какие ресурсы нужны для поставки и при каком объёме продаж окупятся затраты. Уточним пробелы и передадим логику расчёта, сценарии и параметры, которые ваша команда сможет менять. Если руководители по-разному трактуют результаты, вынесем спорные допущения на стратегическую сессию.',
          ],
        },
      ],
      example: {
        label: 'Образец. Условные данные',
        title: 'Как проверка спроса меняет бюджет пилота',
        body: [
          'Предположим, заказчик планирует получить 100 оплаченных заказов. Допустимая цена одного квалифицированного обращения — 2 000 ₽. При ожидаемой конверсии в оплату 20% нужно 500 обращений, бюджет привлечения — 1 млн ₽.',
          'В тесте из 100 обращений оплатили 10. Если такая конверсия сохранится, для тех же 100 заказов потребуется 1 000 обращений и бюджет 2 млн ₽.',
          'Решение в образце — сохранить лимит 1 млн ₽, пересмотреть ориентир до 50 заказов и проверить другой канал следующим тестом. В расчёте показан только бюджет привлечения.',
        ],
        note: 'Учитываются только затраты на привлечение. Цифры условные.',
      },
      related: [
        { label: 'Стратегические сессии', to: '/practices/strategy-facilitation' },
        { label: 'Эксперты', to: '/experts' },
        { label: 'Корпоративный мини-МВА', to: '/forum-programs/corporate-mini-mba' },
      ],
      emailKey: 'market-research',
      ctaLabel: 'Обсудить исследование или бизнес-модель',
    },
    'strategy-facilitation': {
      id: 'strategy-facilitation',
      path: '/practices/strategy-facilitation',
      title: 'Стратегическая сессия для топ-команды и фасилитация | РАДАР EXECUTIVE',
      description:
        'Готовим и ведём сессии по сложным управленческим вопросам. Разрабатываем сценарий для вашего ведущего и сопровождаем команду в контрольных точках.',
      h1: 'Стратегические сессии и фасилитация для собственников и топ-команд',
      intro:
        'У финансов, продаж и операций могут быть веские причины защищать разные приоритеты. Мы помогаем вынести на общую встречу вопрос, по которому команде предстоит договориться, и заранее определить, как она проверит принятое решение.',
      blocks: [
        {
          heading: 'Что стоит вынести на сессию',
          body: [
            'В индивидуальных интервью собираем позиции участников, выделяем спорные допущения и готовим записку к обсуждению. Уточняем, кто имеет полномочия принять решение, какую информацию нужно принести и что должно остаться у команды после встречи.',
          ],
        },
        {
          heading: 'Что происходит после встречи',
          body: [
            'Вместе фиксируем решение по каждой выбранной инициативе: ответственный, первые действия, доступный ресурс и контрольная точка. По согласованным точкам организуем постсессионную поддержку. Команда проверяет, что удалось выполнить, и решает, нужно ли изменить объём работ, срок или ресурс. Состав поддержки согласуем при проектировании сессии.',
            'При сценарном планировании заранее записываем условие пересмотра. Например, если пилот не подтверждает спрос в выбранном канале, на контрольной встрече команда выбирает, продолжить тест или пересчитать сценарий.',
          ],
        },
        {
          heading: 'Если у вас свой ведущий',
          body: [
            'Можно заказать сценарий сессии, бизнес-модель для обсуждения или модель фасилитации под сложный вопрос. У внутреннего ведущего будет последовательность обсуждения, способ работы с разногласиями и форма фиксации решения.',
          ],
        },
      ],
      example: {
        label: 'Образец. Условные данные',
        title: 'Одна инициатива до и после контрольной встречи',
        body: [
          'До встречи: «Директор по операциям запускает единый порядок согласования скидок в трёх филиалах. На первой контрольной встрече проверяем, кто принимает решение в отсутствие руководителя».',
          'На сверке выясняется, что для двух филиалов полномочия заместителя ещё не оформлены.',
          'Новое решение: «Запускаем в одном филиале. Операционный директор согласует полномочия заместителей к следующей встрече. К расширению вернёмся после двух заявок, проведённых по новому порядку».',
        ],
        note: 'Ситуация и формулировки условные — для демонстрации метода.',
      },
      related: [
        { label: 'Исследование рынка', to: '/practices/market-research' },
        { label: 'Форматы в каталоге', to: '/practices' },
      ],
      emailKey: 'strategy-facilitation',
      ctaLabel: 'Обсудить задачу для стратегической сессии',
    },
    'employee-onboarding': {
      id: 'employee-onboarding',
      path: '/practices/employee-onboarding',
      title: 'Адаптация сотрудников и корпоративное обучение под должность | РАДАР EXECUTIVE',
      description:
        'Проектируем отраслевые маршруты адаптации, задания на допуск, обучение в вашей LMS и оценку вовлечённости. Развиваем внутренних наставников и лидеров.',
      h1: 'Адаптация сотрудников и корпоративное обучение',
      intro:
        'Когда новичок прошёл все курсы, руководителю ещё предстоит понять, можно ли передать ему самостоятельную работу. Мы выстраиваем адаптацию вокруг реальных задач должности и конкретной команды. Вместе с руководителем определяем, что сотрудник должен уметь и как проверить его прогресс, сохраняя вовлечённость в первые недели.',
      blocks: [
        {
          heading: 'Маршрут для новичка и его команды',
          body: [
            'Для каждой роли описываем первые задачи, действия наставника, учебные ситуации и задание для допуска. Готовим отдельные сценарии проверки для новичка, нанимающего менеджера и HR. После реорганизации в маршрут добавляем новые зоны ответственности и проверяем передачу задачи между функциями.',
          ],
        },
        {
          heading: 'Обучение в вашей системе',
          body: [
            'Создаём материалы в действующей системе управления обучением (LMS) заказчика. Помогаем настроить и развить собственную LMS на базе коробочного решения. Внешние специалисты дают отраслевую экспертизу, а ваши руководители превращают опыт компании в упражнения, разборы и правила работы. В формате «Лидеры учат лидеров» внутренние эксперты учатся вести занятия и развивать программу своими силами.',
          ],
        },
        {
          heading: 'Вовлечённость и eNPS',
          body: [
            'Подбираем российские и международные методики, которые применимы в вашей отрасли. Вместе с международными методологами и бизнес-психологами бюро проектируем систему оценки вовлечённости. Для eNPS отдельно согласуем, у кого и когда спрашиваем о готовности рекомендовать компанию как работодателя. Для руководителя определяем, какой сигнал требует разговора или изменения маршрута.',
          ],
        },
      ],
      example: {
        label: 'Образец. Условные данные',
        title: 'Как руководитель принимает самостоятельную работу новичка',
        body: [
          'Первая неделя: новичок разбирает обращения вместе с наставником и отмечает случаи, требующие согласования. Вторая неделя: самостоятельно обрабатывает типовой запрос и одну нестандартную ситуацию.',
          'Задание на допуск: клиент просит изменить условия обслуживания. Новичок находит актуальный порядок, определяет свои полномочия и объясняет следующий шаг клиенту.',
          'Менеджер принимает работу по этим трём действиям. HR отдельно уточняет, где потребовалась помощь и что скорректировать в маршруте.',
        ],
        note: 'Маршрут и критерии условные — для демонстрации метода.',
      },
      related: [
        { label: 'Базы знаний', to: '/practices/knowledge-management' },
        { label: 'Корпоративный мини-МВА', to: '/forum-programs/corporate-mini-mba' },
      ],
      emailKey: 'employee-onboarding',
      ctaLabel: 'Обсудить адаптацию и обучение',
    },
    'knowledge-management': {
      id: 'knowledge-management',
      path: '/practices/knowledge-management',
      title: 'Корпоративная база знаний и передача экспертизы | РАДАР EXECUTIVE',
      description:
        'Проектируем базы знаний под рабочие задачи и развиваем внутреннюю экспертизу. Отдельная услуга — автоматизация редакции базы через Telegram и ИИ.',
      h1: 'Корпоративные базы знаний и передача экспертизы',
      intro:
        'Если ответ на сложный вопрос может дать только один эксперт, работа команды зависит от его доступности. Мы проектируем базу знаний вокруг задач сотрудников: какой ответ нужен на смене, как найти актуальную версию и кто отвечает за её обновление.',
      blocks: [
        {
          heading: 'Что следует за диагностикой',
          body: [
            'За 30 дней диагностики разбираем, где теряются знания, кто их хранит и какими системами пользуется команда. Согласуем дальнейшие работы: структуру базы, доработку доступного коробочного решения, порядок редактирования и передачу компетенций внутренним владельцам. Проверяем решение на сотрудниках, которым предстоит им пользоваться.',
          ],
        },
        {
          heading: 'Как передать опыт',
          body: [
            'Из реальных проектов заказчика создаём учебные кейсы, сценарии рабочих ситуаций и задания для оценки компетенций (assessment). Обучаем внутренних сотрудников проводить фасилитации и сессии по развитию системы управления знаниями. Владелец базы получает правила поиска и обновления ответа. Руководитель проверяет на новой рабочей ситуации, может ли коллега применить опыт самостоятельно.',
          ],
        },
      ],
      example: {
        label: 'Образец. Условные данные',
        title: 'Проверка рабочего ответа',
        body: [
          'Сотрудник ищет порядок согласования нестандартной скидки, находит утверждённую инструкцию и применяет её к новому запросу.',
          'Владелец проверяет решение и обновляет материал, если условие сформулировано неоднозначно.',
        ],
        note: 'Ситуация условная — для демонстрации метода.',
      },
      related: [
        { label: 'Адаптация и обучение', to: '/practices/employee-onboarding' },
        { label: 'Эксперты', to: '/experts' },
      ],
      emailKey: 'knowledge-management',
      ctaLabel: 'Обсудить базу знаний и передачу экспертизы',
      secondaryCta: {
        label: 'Обсудить редакцию базы знаний',
        emailKey: 'knowledge-editorial',
        anchor: 'ai-editorial',
      },
    },
  },
  en: {
    'market-research': {
      id: 'market-research',
      path: '/practices/market-research',
      title: 'Market research and business modelling for market entry | RADAR EXECUTIVE',
      description:
        'Assess sector demand, test buyer behaviour and model launch economics for your business. Commission a market study, a pilot launch or a standalone business model.',
      h1: 'Market research and business modelling',
      intro:
        'Before committing to a launch, you need to know whether buyers will pay and whether your business can serve them profitably. We combine a sector study with an assessment of your channels, costs and capacity. The model shows which assumptions matter to the investment decision.',
      blocks: [
        {
          heading: 'What changes the investment decision?',
          body: [
            'For a company assessing a market in MENA or the CIS, we first agree on the country, customer segment, channel and decision to be made. A regional average can conceal important differences in purchasing practices, distribution margins and delivery costs.',
            'We examine demand, imports, substitutes and relevant regulatory conditions. We then study buyers, suppliers, competitors and terms of sale. We test the findings against the resources available to your company, including staffing, capacity and the cost of reaching a customer.',
          ],
        },
        {
          heading: 'From a market assumption to a pilot',
          body: [
            'We identify an assumption that could change the decision. If the plan depends on distributors accepting a price, we agree on what counts as evidence and run a pilot. We use the response to revise the model, document the assumptions and show the conditions for a wider launch.',
          ],
        },
        {
          heading: 'A standalone business model',
          body: [
            'If you already have the research, we can build the model from your data. It shows who pays, how the business earns revenue, what it takes to deliver and what sales volume covers the costs. Your team receives a set of scenarios, editable assumptions and an explanation of the inputs that drive the result. If the findings lead to different conclusions across functions, we can design a strategy workshop around that decision.',
          ],
        },
      ],
      example: {
        label: 'Illustrative example. Hypothetical data',
        title: 'How a demand test changes the pilot budget',
        body: [
          'The plan assumes 100 paid orders, a cost of RUB 2,000 per qualified enquiry and a 20% conversion rate. That implies 500 enquiries and RUB 1 million in acquisition costs.',
          'In the pilot, 10 of 100 enquiries converted. At 10%, the same target would cost RUB 2 million.',
          'The team keeps its original spending cap, revises the target to 50 orders and tests another channel.',
        ],
        note: 'Acquisition costs only. Figures are illustrative.',
      },
      related: [
        { label: 'Strategy facilitation', to: '/practices/strategy-facilitation' },
        { label: 'Experts', to: '/experts' },
        { label: 'Corporate Mini-MBA', to: '/forum-programs/corporate-mini-mba' },
      ],
      emailKey: 'market-research',
      ctaLabel: 'Discuss market research or a business model',
    },
    'strategy-facilitation': {
      id: 'strategy-facilitation',
      path: '/practices/strategy-facilitation',
      title: 'Executive strategy workshops and facilitation | RADAR EXECUTIVE',
      description:
        'Turn a disputed question into a leadership decision. Commission workshop design, facilitation or a plan for your own facilitator, with follow-up at agreed milestones.',
      h1: 'Strategy workshops and facilitation for leadership teams',
      intro:
        'A regional sales lead and a group finance director may read the same opportunity differently. We help the people with decision-making authority identify where they disagree, what evidence they need and what they will review after the workshop.',
      blocks: [
        {
          heading: 'Prepare the decision',
          body: [
            'We interview participants individually and summarise the issues that require a decision from the group. Before the meeting, we agree on the remit of local and group leaders, the data they need and how the decision will be recorded.',
          ],
        },
        {
          heading: 'Review what happened in practice',
          body: [
            'For each initiative, the team records an owner, the first action, available resources and a review point. We offer follow-up at the milestones agreed with the client. At each review, the team looks at actual progress and decides whether to change scope, timing or resources.',
            'In a scenario-planning workshop, we also record the condition that would trigger a change of course. This gives the leadership team a decision rule it can use after the meeting.',
          ],
        },
        {
          heading: 'Work with your own facilitator',
          body: [
            'You can commission a workshop script, a business model to support the discussion, or a facilitation design for a specific issue. Your facilitator receives the sequence of questions, a way to address disagreement and a decision record.',
          ],
        },
      ],
      example: {
        label: 'Illustrative example. Hypothetical data',
        title: 'One initiative before and after a milestone review',
        body: [
          'The operations director plans to introduce a discount-approval process at three branches. At the first review, the team discovers that two branches have no authorised deputy.',
          'It launches at one branch, assigns the operations director to agree delegated authority and defers expansion until the team has processed two requests under the new rule.',
        ],
        note: 'Situation and wording are illustrative.',
      },
      related: [
        { label: 'Market research', to: '/practices/market-research' },
        { label: 'Engagement formats', to: '/practices' },
      ],
      emailKey: 'strategy-facilitation',
      ctaLabel: 'Discuss a strategy workshop',
    },
    'employee-onboarding': {
      id: 'employee-onboarding',
      path: '/practices/employee-onboarding',
      title: 'Employee onboarding and corporate learning design | RADAR EXECUTIVE',
      description:
        'Build role-specific onboarding, practical assessments and learning materials in your LMS. Equip managers to track progress, engagement and readiness for independent work.',
      h1: 'Role-specific employee onboarding and corporate learning',
      intro:
        'Completing a course tells you little about how a new employee will handle the next customer request, shift or handover. We design onboarding around a specific role and team. The hiring manager gets a clear way to decide when the employee is ready to work independently.',
      blocks: [
        {
          heading: 'Make progress visible to each person',
          body: [
            'We map early tasks, mentoring and practice to the demands of the role. New employees, hiring managers and HR each get a review guide for their part of the process. For teams working across locations, the route also sets out who can sign off a task locally and when group input is needed.',
          ],
        },
        {
          heading: 'Keep learning capability in the business',
          body: [
            'We create materials in your learning management system (LMS) and help tailor an off-the-shelf platform to your own learning processes. External specialists contribute sector knowledge. Your experts turn internal practice into exercises and cases. Through a leaders-teaching-leaders approach, managers learn to facilitate sessions and maintain the programme themselves.',
          ],
        },
        {
          heading: 'Track engagement and employee advocacy',
          body: [
            'Our international learning designers and business psychologists draw on sector-tested methods from Russia and other markets. We design engagement checks at meaningful points in the employee journey and use employee Net Promoter Score (eNPS) where appropriate. Managers get guidance on how to act on the findings.',
          ],
        },
      ],
      example: {
        label: 'Illustrative example. Hypothetical data',
        title: 'Signing off a new employee for independent work',
        body: [
          'In week one, a B2B support specialist reviews enquiries with a mentor and identifies when approval is needed. In week two, the employee handles a routine request and an exception.',
          'For sign-off, a client asks to change service terms. The employee must find the current procedure, check their authority and explain the next step to the client.',
          'The manager reviews all three actions. HR asks where support was needed and updates the onboarding route.',
        ],
        note: 'Route and criteria are illustrative.',
      },
      related: [
        { label: 'Knowledge management', to: '/practices/knowledge-management' },
        { label: 'Corporate Mini-MBA', to: '/forum-programs/corporate-mini-mba' },
      ],
      emailKey: 'employee-onboarding',
      ctaLabel: 'Discuss onboarding and learning',
    },
    'knowledge-management': {
      id: 'knowledge-management',
      path: '/practices/knowledge-management',
      title: 'Knowledge base design and expertise transfer | RADAR EXECUTIVE',
      description:
        'Build a knowledge base around real work, transfer expert know-how and train internal facilitators. Commission a Telegram and AI editorial workflow as a separate service.',
      h1: 'Corporate knowledge bases and expertise transfer',
      intro:
        'When only one person can resolve an exception, the team has to wait. We design knowledge bases around the questions employees face on the job. Staff can find the approved answer, see who owns it and ask for an update when the situation changes.',
      blocks: [
        {
          heading: 'Start with a knowledge diagnostic',
          body: [
            'Our 30-day diagnostic examines where critical knowledge sits, how people find it and what happens when the expert is absent. We then agree the work needed to adapt an existing platform, organise the content and put your team in charge of maintenance. Employees test the system against tasks they actually perform.',
          ],
        },
        {
          heading: 'Transfer expertise through practice',
          body: [
            'We use completed projects to build learning cases, workplace scenarios and assessment exercises. We train internal facilitators to run knowledge-management workshops. Managers can check whether a colleague can apply a lesson to a new case without the original expert.',
          ],
        },
      ],
      example: {
        label: 'Illustrative example. Hypothetical data',
        title: 'Checking a workplace answer',
        body: [
          'An employee handling a non-standard discount finds the approved procedure and applies it to a new request.',
          'The content owner checks the decision and revises an ambiguous instruction.',
        ],
        note: 'Situation is illustrative.',
      },
      related: [
        { label: 'Onboarding and learning', to: '/practices/employee-onboarding' },
        { label: 'Experts', to: '/experts' },
      ],
      emailKey: 'knowledge-management',
      ctaLabel: 'Discuss knowledge management',
      secondaryCta: {
        label: 'Discuss the editorial workflow',
        emailKey: 'knowledge-editorial',
        anchor: 'ai-editorial',
      },
    },
  },
};

export const SERVICE_IDS: ServiceId[] = [
  'market-research',
  'strategy-facilitation',
  'employee-onboarding',
  'knowledge-management',
];

export function getService(locale: Locale, id: string): ServicePage | undefined {
  if (!SERVICE_IDS.includes(id as ServiceId)) return undefined;
  return servicesContent[locale][id as ServiceId];
}

export function servicePath(id: ServiceId): string {
  return `/practices/${id}`;
}
