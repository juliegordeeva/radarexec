import type { Locale } from './types';

export const onboardingDashboardMetrics = {
  "days": [
    30,
    60,
    90
  ],
  "plan": [
    4,
    9,
    12
  ],
  "skills": [
    [
      "1111",
      "1111",
      "1111",
      "1111",
      "1011",
      "1011",
      "1001",
      "1001",
      "1010",
      "1101",
      "0011",
      "1000"
    ],
    [
      "1111",
      "1111",
      "1111",
      "1111",
      "1111",
      "1111",
      "1111",
      "1111",
      "1011",
      "1011",
      "1011",
      "1110"
    ],
    [
      "1111",
      "1111",
      "1111",
      "1111",
      "1111",
      "1111",
      "1111",
      "1111",
      "1111",
      "1111",
      "1011",
      "1110"
    ]
  ],
  "focus": 8,
  "self": [
    "1011",
    "1111",
    "1111"
  ]
} as const;

export type OnboardingCopy = {
  title: string;
  intro: string;
  sample: string;
  choose: string;
  days: string[];
  plan: string;
  actual: string;
  ready: string;
  decision: string;
  note: string[];
  nextHead: string | string[];
  next: string[];
  skillHead: string;
  skills: string[];
  hr: string[];
  back: string;
  personTitle: string;
  personLead: string;
  roles: string[];
  yes: string;
  help: string;
  reset: string;
  sheetGo: string;
  sheetHead: string;
  sheetNote: string;
  check: {
    title: string;
    caption: string;
    prompt: string;
    tasks: string[];
    progress: string;
    incomplete: string;
    ready: string;
    hr: string;
  };
  observation: string | string[];
  assignment: string | string[];
  details: string;
};

export const onboardingDashboardCopy: Record<Locale, OnboardingCopy> = {
  ru: {
  "title": "Кого можно поставить в смену без наставника?",
  "intro": "В отдел поддержки пришли 12 специалистов. Прежде чем поставить новичка в смену без наставника, руководитель проверяет, как тот справляется с четырьмя задачами.",
  "sample": "Условные данные",
  "choose": "Контрольная точка",
  "days": [
    "30-й день",
    "60-й день",
    "90-й день"
  ],
  "plan": "План",
  "actual": "Готовы",
  "ready": "могут работать без наставника",
  "decision": "Решение руководителя",
  "note": [
    "План на первый месяц выполнен. Теперь проверим, как сотрудники действуют, когда клиент просит исключение из правил.",
    "До плана не хватает одного человека. Трое всё ещё спрашивают наставника, кто вправе согласовать новые условия для клиента.",
    "До плана не хватает двух человек. Один обращается за помощью при согласовании, второй — при записи решения в системе."
  ],
  "nextHead": [
    "Задание на неделю",
    "Что проверить за неделю",
    "После 90-го дня"
  ],
  "next": [
    "До 37-го дня наставник разберёт с семью сотрудниками два запроса на изменение условий. Затем каждый сам назовёт, чьё согласие требуется.",
    "До 67-го дня трое разберут с наставником по два новых обращения. Четвёртый покажет, как записывает решение в системе. Затем руководитель обновит график.",
    "До 97-го дня наставник проверит сложное действие у каждого из двоих на новом запросе. Руководитель примет решение по каждому отдельно."
  ],
  "skillHead": "Что сотрудники делают без подсказки",
  "skills": [
    "Находят действующую инструкцию",
    "Определяют, кто вправе согласовать изменение",
    "Объясняют клиенту следующий шаг",
    "Записывают решение в системе"
  ],
  "hr": [
    "HR предложит каждому короткую встречу. Первый вопрос — что оказалось сложнее, чем ожидали при найме.",
    "Двое пока сомневаются. На личных встречах HR уточнит, как сотрудники справляются с нагрузкой и когда им доступен наставник.",
    "На встрече по итогам трёх месяцев HR уточнит, что помогло освоиться и какая поддержка ещё нужна."
  ],
  "back": "Вернуться к группе",
  "personTitle": "Что сотрудник уже делает сам?",
  "personLead": "Сотрудник и наставник оценивают одни и те же четыре действия. На встрече они разбирают конкретное обращение, по которому оценки разошлись.",
  "roles": [
    "Действие",
    "Сотрудник",
    "Наставник"
  ],
  "yes": "Сам",
  "help": "С помощью",
  "reset": "Очистить отметки",
  "sheetGo": "Заполнить лист наблюдения",
  "sheetHead": "Лист наблюдения · Одно обращение",
  "sheetNote": "Лист проверяет три действия в одном обращении. Для решения о самостоятельной смене отдельно проверяют, как сотрудник записал результат в системе.",
  "check": {
    "title": "Когда специалисту поддержки можно передать следующий запрос?",
    "caption": "Лист наблюдения · учебный пример",
    "prompt": "Клиент просит изменить условия обслуживания. Отметьте, что новичок сделал самостоятельно.",
    "tasks": [
      "Нашёл действующий порядок.",
      "Определил, что вправе решить сам и что требует согласования.",
      "Объяснил клиенту следующий шаг."
    ],
    "progress": "Самостоятельно выполнено",
    "incomplete": "Наставник разберёт с новичком оставшиеся действия на следующем запросе.",
    "ready": "Все три действия выполнены. Руководитель может поручить сотруднику следующий типовой запрос.",
    "hr": "После задания HR уточняет, где понадобилась помощь, и вместе с руководителем обновляет план адаптации."
  },
  "observation": [
    "Специалист считает, что зафиксировал решение. В карточке обращения он скопировал переписку, но не указал, что пообещал клиенту. Заполнить это поле помог наставник.",
    "Клиент попросил изменить условия обслуживания. Специалист нашёл инструкцию и объяснил следующий шаг, но только с подсказкой наставника понял, чьё согласие требуется.",
    "В двух новых обращениях сотрудник сам определил, кто принимает решение, объяснил клиенту порядок действий и записал договорённости в системе."
  ],
  "assignment": [
    "Заполните карточку нового обращения. Покажите, где коллега увидит обещанный результат и срок ответа.",
    "Прежде чем ответить клиенту, объясните, что вы можете решить сами и что нужно согласовать. Назовите того, кто принимает решение.",
    "На следующей смене разберите с руководителем первое нестандартное обращение. Объясните, почему выбрали такой порядок действий."
  ],
  "details": "Сравнить оценки сотрудника и наставника"
},
  en: {
  "title": "Who can work a shift without a mentor?",
  "intro": "Twelve people have joined the support team. Before working a shift on their own, each new hire needs to show a mentor they can complete four tasks independently.",
  "sample": "Illustrative data",
  "choose": "Review date",
  "days": [
    "Day 30",
    "Day 60",
    "Day 90"
  ],
  "plan": "Target",
  "actual": "Ready",
  "ready": "can work without a mentor",
  "decision": "The manager’s decision",
  "note": [
    "The team met its first target. The next step is to see how new hires handle a request for an exception.",
    "The team is one person short of its target. Three of the four who still need help are unsure who can approve changes.",
    "Two people still need support. One needs help with approvals and the other with recording decisions."
  ],
  "nextHead": [
    "Next week’s task",
    "What to check this week",
    "After day 90"
  ],
  "next": [
    "By day 37, a mentor will review two requests with seven new hires. Each will then identify the right approver independently.",
    "By day 67, a mentor will give three people two new requests each. The fourth will show how they record a decision. The manager will then update the rota.",
    "By day 97, a mentor will observe each person handling a fresh request that tests their remaining skill. The manager will review each case separately."
  ],
  "skillHead": "Tasks completed independently",
  "skills": [
    "Find the current procedure",
    "Identify who can approve a change",
    "Explain the next step to the customer",
    "Record the decision in the system"
  ],
  "hr": [
    "HR will offer everyone a private conversation and ask what turned out to be harder than they expected when they joined.",
    "Two people are unsure. In individual conversations, HR will ask about workloads and access to a mentor.",
    "At the three-month review, HR will ask what helped people settle in and what support they still need."
  ],
  "back": "Back to the team",
  "personTitle": "What can the new hire do independently?",
  "personLead": "The specialist and the mentor assess the same four tasks. When their assessments differ, they review the customer request together.",
  "roles": [
    "Task",
    "New hire",
    "Mentor"
  ],
  "yes": "On their own",
  "help": "With help",
  "reset": "Clear checklist",
  "sheetGo": "Fill in the observation checklist",
  "sheetHead": "Observation checklist · One customer request",
  "sheetNote": "This checklist covers three actions on a single request. Before assigning a solo shift, the manager also checks how the outcome was recorded.",
  "check": {
    "title": "Is the support specialist ready for the next request?",
    "caption": "Observation checklist · illustrative example",
    "prompt": "A customer asks to change the terms of service. Tick each action the new employee completed independently.",
    "tasks": [
      "Found the current procedure.",
      "Identified what they could decide and what needed approval.",
      "Explained the next step to the customer."
    ],
    "progress": "Actions completed independently",
    "incomplete": "The mentor will review the remaining actions with the new employee on the next request.",
    "ready": "All three actions are complete. The manager can assign the next routine request to the employee.",
    "hr": "After the exercise, HR asks where the employee needed help and updates the onboarding plan with the manager."
  },
  "observation": [
    "The specialist thought the decision had been recorded. They had copied the conversation into the case file but left out the commitment to the customer. A mentor helped complete that field.",
    "A customer requested a change to their terms of service. The specialist found the procedure and explained the next step, but needed help to identify the right approver.",
    "On two new requests, the specialist identified the right approver, explained the process to the customer and recorded the outcome without help."
  ],
  "assignment": [
    "Complete a new case file. Show where a colleague can find the promised outcome and the response deadline.",
    "Before replying, explain what you can decide yourself, what needs approval and who has the authority to approve it.",
    "On your next shift, discuss the first unusual request with your manager. Explain why you chose that course of action."
  ],
  "details": "Compare the new hire’s and mentor’s assessments"
},
};
