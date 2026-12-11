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
        'Изучаем покупателей, каналы продаж и возможности вашей компании. В расчёте видно, при какой цене, стоимости привлечения и доле оплаченных заказов запуск укладывается в ваш бюджет.',
      blocks: [
        {
          heading: 'Что влияет на решение о запуске',
          body: [
            'Начинаем с вопроса заказчика. В какой сегмент выходить? Какую цену выдержит покупатель? Хватит ли действующих каналов, команды и мощностей? Договариваемся, какое решение предстоит принять и какие данные способны его изменить.',
            'Проверяем, как спрос, импорт, заменители и регулирование повлияют на цену или объём продаж. Смотрим, у кого покупают клиенты, на каких условиях работают поставщики и как товар доходит до покупателя. Затем сверяем результаты с вашей маржой, загрузкой производства, численностью команды и стоимостью привлечения клиента.',
          ],
        },
        {
          heading: 'Как проверяем расчёт',
          body: [
            'Проводим тестовый запуск там, где одно допущение может изменить объём вложений. Например, отдел продаж рассчитывает, что партнёры согласятся на новую цену. До пилота решаем, какое действие подтвердит интерес, и после теста подставляем результат в модель.',
          ],
        },
        {
          heading: 'Что можно заказать отдельно',
          body: [
            'Если данные уже собраны, можно заказать бизнес-модель отдельно. Рассчитаем, кто платит, сколько стоит поставка и при каком объёме продаж окупятся затраты. Покажем, каких данных пока не хватает. В модели ваша команда сможет менять исходные значения и видеть, как меняется результат в каждом сценарии. Спорные допущения можно обсудить на стратегической сессии.',
          ],
        },
      ],
      example: {
        label: 'Учебный пример',
        title: 'Как проверка спроса меняет бюджет пилота',
        body: [
          'Предположим, заказчик планирует получить 100 оплаченных заказов. Допустимая цена одного квалифицированного обращения — 2 000 ₽. При ожидаемой конверсии в оплату 20% нужно 500 обращений, бюджет привлечения — 1 млн ₽.',
          'В тесте оплатой закончились 10 из 100 обращений. При тех же условиях для 100 заказов понадобится 1 000 квалифицированных обращений и 2 млн ₽.',
          'В этом примере команда оставляет лимит в 1 млн ₽, снижает план до 50 оплаченных заказов и в следующем тесте проверяет другой канал.',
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
          heading: 'Что подготовить к обсуждению',
          body: [
            'В индивидуальных интервью собираем позиции участников, выделяем спорные допущения и готовим записку к обсуждению. Уточняем, кто имеет полномочия принять решение, какую информацию нужно принести и что должно остаться у команды после встречи.',
          ],
        },
        {
          heading: 'Что происходит после встречи',
          body: [
            'До сессии договариваемся, какая помощь понадобится после неё. На встрече записываем, кто отвечает за каждую инициативу, с чего начинает и какими ресурсами располагает. Назначаем дату сверки. В этот день команда решает, нужно ли изменить объём работы, срок или ресурсы.',
            'При сценарном планировании заранее записываем условие пересмотра. Например, если пилот не подтверждает спрос в выбранном канале, на контрольной встрече команда выбирает, продолжить тест или пересчитать сценарий.',
          ],
        },
        {
          heading: 'Если у вас свой ведущий',
          body: [
            'Для вашего ведущего подготовим сценарий встречи, бизнес-модель для обсуждения или план фасилитации. В плане укажем вопросы, порядок обсуждения и способ записать решение. Если участники расходятся во мнениях, подберём способ разобрать спорный вопрос.',
          ],
        },
      ],
      example: {
        label: 'Учебный пример',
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
          heading: 'Что делают новичок, наставник и руководитель',
          body: [
            'Для каждой роли описываем первые задачи, действия наставника, учебные ситуации и задание для допуска. Готовим отдельные сценарии проверки для новичка, нанимающего менеджера и HR. После реорганизации в маршрут добавляем новые зоны ответственности и проверяем передачу задачи между функциями.',
          ],
        },
        {
          heading: 'Учебные материалы в вашей LMS',
          body: [
            'Готовим материалы в вашей системе управления обучением (LMS). Если вы развиваете собственную LMS на базе готовой платформы, поможем адаптировать её к работе команды. Внешние специалисты приносят примеры из отрасли. Ваши руководители добавляют собственные случаи и учатся вести по ним занятия для коллег. Так работает формат «Лидеры учат лидеров».',
          ],
        },
        {
          heading: 'Вовлечённость сотрудников и eNPS',
          body: [
            'Подбираем российские и международные методики, которые применимы в вашей отрасли. Вместе с международными методологами и бизнес-психологами бюро проектируем систему оценки вовлечённости. Для eNPS отдельно согласуем, у кого и когда спрашиваем о готовности рекомендовать компанию как работодателя. Для руководителя определяем, какой сигнал требует разговора или изменения маршрута.',
          ],
        },
      ],
      example: {
        label: 'Учебный пример',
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
          heading: 'Что мы проверяем за 30 дней и что предлагаем дальше',
          body: [
            'За 30 дней изучаем, у кого хранятся нужные сведения и как сотрудники ищут ответ. Если вы уже выбрали платформу, проверим её на примерах из вашей работы. Согласуем структуру базы, доработки платформы и порядок редактирования. Назначенные вами сотрудники научатся обновлять материалы. Их коллеги проверят, можно ли найти ответ на обычный рабочий вопрос.',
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
        label: 'Учебный пример',
        title: 'Как сотрудник проверяет, кто может согласовать скидку',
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
        label: 'Обсудить обновление нашей базы знаний',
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
        'We study your buyers, sales channels and operating capacity. The model shows which combinations of price, customer acquisition cost and conversion rate fit your launch budget.',
      blocks: [
        {
          heading: 'What changes the investment decision?',
          body: [
            'For a company assessing a market in MENA or the CIS, we first agree on the country, customer segment, channel and decision to be made. A regional average can conceal important differences in purchasing practices, distribution margins and delivery costs.',
            'We examine how demand, imports, substitutes and regulation could affect price or sales volume. We look at whom customers buy from, how suppliers set their terms and how goods reach buyers. We then test the findings against your margins, production capacity, staffing and customer acquisition costs.',
          ],
        },
        {
          heading: 'From a market assumption to a pilot',
          body: [
            'We run a pilot when one assumption could change how much you invest. Suppose the sales team expects distributors to accept a new price. Before the pilot, we agree what response would count as evidence. We then use the observed response to update the model.',
          ],
        },
        {
          heading: 'A standalone business model',
          body: [
            'If you already have the research, you can commission a business model on its own. We show who pays, what delivery costs and what volume covers those costs. We’ll flag missing data and show your team how to change the inputs and compare the results across scenarios. We can bring any disputed assumptions to a strategy workshop.',
          ],
        },
      ],
      example: {
        label: 'Illustrative example',
        title: 'How a demand test changes the pilot budget',
        body: [
          'The plan assumes 100 paid orders, a cost of RUB 2,000 per qualified enquiry and a 20% conversion rate. That implies 500 enquiries and RUB 1 million in acquisition costs.',
          'In the pilot, 10 out of 100 enquiries resulted in a paid order. At that rate, 100 paid orders would require 1,000 qualified enquiries and RUB 2 million.',
          'In this example, the team keeps its RUB 1 million cap, lowers the target to 50 paid orders and tests another channel next.',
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
          heading: 'What to prepare for the workshop',
          body: [
            'We interview participants individually and summarise the issues that require a decision from the group. Before the meeting, we agree on the remit of local and group leaders, the data they need and how the decision will be recorded.',
          ],
        },
        {
          heading: 'Review what happened in practice',
          body: [
            'Before the workshop, we agree what follow-up you need. During the session, we record who owns each initiative, their first action, available resources and a review date. At the review, the team decides whether the work, timing or resources need to change.',
            'In a scenario-planning workshop, we also record the condition that would trigger a change of course. This gives the leadership team a decision rule it can use after the meeting.',
          ],
        },
        {
          heading: 'Work with your own facilitator',
          body: [
            'For your own facilitator, you can commission a workshop script, a business model for the discussion or a facilitation plan. The plan sets out the questions, the running order and how to record the decision. If participants disagree, we help the facilitator plan how to handle the dispute.',
          ],
        },
      ],
      example: {
        label: 'Illustrative example',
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
          heading: 'What the new employee, mentor and manager do',
          body: [
            'We map early tasks, mentoring and practice to the demands of the role. New employees, hiring managers and HR each get a review guide for their part of the process. For teams working across locations, the route also sets out who can sign off a task locally and when group input is needed.',
          ],
        },
        {
          heading: 'Training materials in your LMS',
          body: [
            'We create materials in your learning management system (LMS). If you run your own LMS on an off-the-shelf platform, we can adapt it to the way your team works. External specialists bring examples from the industry. Your managers add cases from their own teams and learn to teach colleagues. This is how our Leaders Teaching Leaders format works.',
          ],
        },
        {
          heading: 'Employee engagement and eNPS',
          body: [
            'Our international learning designers and business psychologists draw on sector-tested methods from Russia and other markets. We design engagement checks at meaningful points in the employee journey and use employee Net Promoter Score (eNPS) where appropriate. Managers get guidance on how to act on the findings.',
          ],
        },
      ],
      example: {
        label: 'Illustrative example',
        title: 'How a manager decides a new employee is ready to work independently',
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
          heading: 'What we check in 30 days and what happens next',
          body: [
            'Over 30 days, we find out who holds information and how staff look for it. If you already have a platform, we test it on tasks from your business. We agree on the structure, platform changes and editorial responsibilities. Your designated editors learn to update the content. Their colleagues test whether they can find answers to everyday questions.',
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
        label: 'Illustrative example',
        title: 'How an employee checks who can approve a discount',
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
        label: 'Discuss updates to our knowledge base',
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
