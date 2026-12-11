import type { Locale } from './types';

export const managementTools = {
  ru: {
    sample: 'Учебный пример',
    interests: {
      title: 'Кто решает, можно ли дать скидку?',
      caption: 'Матрица интересов перед стратегической сессией',
      headings: ['Кто участвует', 'Что для него важно', 'Что принести на встречу'],
      rows: [
        ['Директор по продажам', 'Ответить покупателю до конца дня. Запросить одобрение, если скидка снизит маржу ниже лимита.', 'Заявки, в которых клиент ждал согласования.'],
        ['Финансовый директор', 'Сохранить согласованную маржу. Готов делегировать скидки в пределах утверждённого лимита.', 'Лимиты скидок и порядок разбора исключений.'],
        ['Операционный директор', 'Обеспечить согласование, когда директора филиала нет.', 'Список филиалов и полномочия заместителей.'],
      ],
      decision: 'На сессии генеральный директор утверждает, в каких пределах филиалы решают сами и кому передают исключения.',
    },
    dashboard: {
      title: 'Можно ли распространить новый порядок на три филиала?',
      caption: 'Управленческий дашборд · учебный пример',
      period: 'Когда смотрим', options: ['На сессии', 'На первой сверке'],
      headings: ['Что проверяем', 'Условие расширения', 'Что известно'],
      measures: ['Полномочия заместителей', 'Заявки по новому порядку'],
      targets: ['Подтверждены в 3 из 3 филиалов', 'Разобраны 2 заявки'],
      periods: [
        { values: ['Предстоит проверить', 'Работа ещё не началась'], decision: 'До запуска операционный директор проверит, кто может одобрить скидку в каждом филиале.' },
        { values: ['Подтверждены в 1 из 3 филиалов', 'Пока 0 из 2'], decision: 'Начать в одном филиале. Операционный директор оформит полномочия в двух остальных. К расширению вернутся после двух разобранных заявок и подтверждения полномочий.' },
      ],
      owner: 'Ответственный за проверку — операционный директор.',
    },
    onboarding: {
      title: 'Когда специалисту поддержки можно передать следующий запрос?',
      caption: 'Лист наблюдения · учебный пример', prompt: 'Клиент просит изменить условия обслуживания. Отметьте, что новичок сделал самостоятельно.',
      tasks: ['Нашёл действующий порядок.', 'Определил, что вправе решить сам и что требует согласования.', 'Объяснил клиенту следующий шаг.'],
      progress: 'Самостоятельно выполнено', incomplete: 'Наставник разберёт с новичком оставшиеся действия на следующем запросе.',
      ready: 'Все три действия выполнены. Руководитель может поручить сотруднику следующий типовой запрос.',
      hr: 'После задания HR уточняет, где понадобилась помощь, и вместе с руководителем обновляет план адаптации.',
    },
    knowledge: {
      title: 'Кому передать запрос на нестандартную скидку?',
      caption: 'Карточка базы знаний · учебный пример',
      label: 'Что нашёл сотрудник', options: ['Правило подходит', 'Случай не описан'],
      paths: [
        ['Проверить полномочия', 'Сотрудник проверяет в инструкции, какую скидку может одобрить сам. Если клиент просит больше, сотрудник передаёт запрос руководителю, указанному в инструкции.'],
        ['Передать запрос руководителю продаж', 'Сотрудник описывает, чем запрос отличается от инструкции. Руководитель продаж согласует ответ с финансовым отделом и указывает, когда проверить обновлённую инструкцию.'],
      ],
      status: 'Владелец — руководитель продаж. Источник — утверждённый порядок скидок. Редактор отмечает, кто и когда одобрил изменение.',
    },
  },
  en: {
    sample: 'Illustrative example',
    interests: {
      title: 'Who can approve a discount?',
      caption: 'Stakeholder interests before a strategy workshop',
      headings: ['Participant', 'What matters to them', 'What to bring'],
      rows: [
        ['Sales director', 'Answer the buyer by the end of the day. Refer any deal below the agreed margin for approval.', 'Requests where the buyer had to wait for approval.'],
        ['Finance director', 'Protect the agreed margin. Delegate approval for discounts within the agreed limit.', 'Discount limits and the process for exceptions.'],
        ['Operations director', 'Keep approvals moving when a branch manager is away.', 'A list of branches and the authority delegated to deputies.'],
      ],
      decision: 'At the workshop, the chief executive agrees which discounts branches can approve and who decides exceptions.',
    },
    dashboard: {
      title: 'Can all three branches use the new approval process?',
      caption: 'Management dashboard · illustrative example',
      period: 'Review point', options: ['At the workshop', 'At the first review'],
      headings: ['What to check', 'Before expanding', 'Current position'],
      measures: ['Authority delegated to deputies', 'Requests handled under the new rule'],
      targets: ['Confirmed at all 3 branches', '2 requests reviewed'],
      periods: [
        { values: ['To be checked', 'Work has yet to start'], decision: 'Before launch, the operations director will verify who can approve a discount at each branch.' },
        { values: ['Confirmed at 1 of 3 branches', '0 of 2 so far'], decision: 'Start at one branch. The operations director will arrange delegated authority at the other two. Review expansion once two requests have been handled and all deputies have authority.' },
      ],
      owner: 'The operations director is responsible for the review.',
    },
    onboarding: {
      title: 'Is the support specialist ready for the next request?',
      caption: 'Observation checklist · illustrative example', prompt: 'A customer asks to change the terms of service. Tick each action the new employee completed independently.',
      tasks: ['Found the current procedure.', 'Identified what they could decide and what needed approval.', 'Explained the next step to the customer.'],
      progress: 'Actions completed independently', incomplete: 'The mentor will review the remaining actions with the new employee on the next request.',
      ready: 'All three actions are complete. The manager can assign the next routine request to the employee.',
      hr: 'After the exercise, HR asks where the employee needed help and updates the onboarding plan with the manager.',
    },
    knowledge: {
      title: 'Who handles a request for a non-standard discount?',
      caption: 'Knowledge base entry · illustrative example',
      label: 'What did the employee find?', options: ['The rule applies', 'The case is new'],
      paths: [
        ['Check approval authority', 'The employee checks the size of discount they can approve. If the customer wants more, the employee refers the request to the manager named in the procedure.'],
        ['Refer the request to the head of sales', 'The employee explains how the request differs from the procedure. The head of sales agrees the answer with finance and sets a date to review the updated procedure.'],
      ],
      status: 'Owner: head of sales. Source: approved discount procedure. The editor records who approved each change and when.',
    },
  },
} as const satisfies Record<Locale, object>;
