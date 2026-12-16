import type { Locale } from './types';
import type { ServiceId } from './services';
export type PracticeResult = { title: string; body: string };
export const practiceHeroes: Record<Locale, Record<ServiceId, {
  h1: string;
  task: string;
  cta: string;
  resultsHeading: string;
  results: PracticeResult[];
}>> = {
  ru: {
    'market-research': {
      h1: "Исследование рынка и бизнес-модель",
      task: "Проверим, кто готов покупать по вашей цене, сколько будет стоить запуск и при каком объёме продаж он окупится.",
      cta: "Обсудить задачу",
      resultsHeading: "Что получит ваша команда",
      results: [
        { title: "Оценку спроса", body: "Кто готов покупать, как выбирает поставщика и на каких условиях работает с ним сегодня." },
        { title: "Бизнес-модель с расчётами", body: "Меняйте цену, объём продаж или затраты в модели и сравнивайте прибыль в разных сценариях." },
        { title: "Рекомендации по запуску", body: "Предложим, с какого сегмента начать. При необходимости проведём тестовые продажи вместе с вашей командой." }
      ],
    },
    'strategy-facilitation': {
      h1: "Стратегические сессии для топ-команд",
      task: "Поможем собственникам и директорам договориться, какие проекты продолжать, какие отложить и как распределить бюджет и время команды.",
      cta: "Обсудить сессию",
      resultsHeading: "Что получит ваша команда",
      results: [
        { title: "Записку к обсуждению", body: "До сессии поговорим с каждым участником. Выясним, в чём расходятся оценки руководителей и какие данные стоит сверить." },
        { title: "Протокол решений", body: "На сессии сравним варианты и их последствия. Для каждого решения зафиксируем ответственного, ресурсы, первый шаг и срок." },
        { title: "План контрольных встреч", body: "Договоримся, когда и по каким показателям проверим результат. По вашему запросу проведём эти встречи и поможем скорректировать план." }
      ],
    },
    'employee-onboarding': {
      h1: "Адаптация сотрудников и обучение команд",
      task: "Вместе с вашими экспертами разработаем программу для конкретной должности и команды. Руководитель увидит, какие задачи уже можно поручить сотруднику без помощи наставника.",
      cta: "Обсудить программу",
      resultsHeading: "Что получит ваша команда",
      results: [
        { title: "Маршрут адаптации", body: "Составим план первых недель. Укажем, что наставник покажет новичку, что они сделают вместе и с какой задачи сотрудник начнёт самостоятельную работу." },
        { title: "Задания и критерии оценки", body: "Новичок получит задание, наставник — лист наблюдения, руководитель — критерии оценки. Для HR подготовим вопросы о том, где новичку нужна поддержка." },
        { title: "Оценку вовлечённости", body: "Методологи и бизнес-психологи бюро подберут российские и международные методики, проверенные в вашей отрасли. Отдельно оценим, готовы ли сотрудники рекомендовать компанию как работодателя (eNPS)." }
      ],
    },
    'knowledge-management': {
      h1: "Что останется в компании, когда уйдут руководители проектов?",
      task: "Поможем сохранить то, что редко попадает в отчёты. Вместе с командой разберём, какие решения привели к успеху и как применить этот опыт в следующих проектах.",
      cta: "Обсудить проект",
      resultsHeading: "Как работает бюро",
      results: [
        { title: "Разбор ключевых решений", body: "В первые 30 дней выберем с вами проекты для разбора. Изучим документы и расспросим участников, какие варианты они рассматривали и что повлияло на выбор." },
        { title: "Корпоративная база знаний", body: "Создадим базу или доработаем вашу платформу. Для следующего запуска у команды будут образец письма поставщику и перечень признаков, по которым можно заранее заметить задержку." },
        { title: "«Лидеры учат лидеров»", body: "Подготовим учебные кейсы и задания для оценки компетенций. Научим руководителей проводить разборы для коллег. Покажем редакторам, как обновлять материалы в базе." }
      ],
    },
  },
  en: {
    'market-research': {
      h1: "Market research and business modelling",
      task: "We test whether buyers will pay your price, estimate launch costs and calculate how much you need to sell to break even.",
      cta: "Discuss your project",
      resultsHeading: "What your team receives",
      results: [
        { title: "Demand assessment", body: "Who is willing to buy, how they choose a supplier and what terms they have today." },
        { title: "A working business model", body: "Adjust prices, sales volumes or costs to compare profit across scenarios." },
        { title: "Launch recommendations", body: "We recommend which segment to approach first. If needed, we run a sales pilot with your team." }
      ],
    },
    'strategy-facilitation': {
      h1: "Strategy workshops for leadership teams",
      task: "We help business owners and executives agree on which projects to pursue, which to put on hold and how to allocate funding and staff time.",
      cta: "Discuss a workshop",
      resultsHeading: "What your team receives",
      results: [
        { title: "A briefing note", body: "We speak to each participant before the workshop to identify where views differ and what evidence the team needs." },
        { title: "A record of decisions", body: "We compare the options and their consequences. For each decision, we record who is responsible, the resources available, the first step and the deadline." },
        { title: "A review schedule", body: "We agree when to review progress and which measures to use. We can also lead the follow-up meetings and help your team adjust the plan." }
      ],
    },
    'employee-onboarding': {
      h1: "Employee onboarding and team training",
      task: "We work with your experts to design training for a specific role and team. Managers can see which tasks each employee is ready to handle without a mentor.",
      cta: "Discuss a programme",
      resultsHeading: "What your team receives",
      results: [
        { title: "An onboarding plan", body: "We map out the first few weeks, from tasks the mentor demonstrates to those they practise together and the first assignment the new hire handles independently." },
        { title: "Practical tasks and assessment criteria", body: "New hires get a practical assignment, mentors get an observation checklist and managers get assessment criteria. We give HR questions to ask about support the new hire still needs." },
        { title: "An employee engagement assessment", body: "Our learning designers and business psychologists choose methods tested in your industry and adapt them to your market. We use eNPS to measure how likely employees are to recommend you as an employer." }
      ],
    },
    'knowledge-management': {
      h1: "What stays with your company when project managers leave?",
      task: "We help you capture what rarely makes it into the final report. We work with your team to understand which decisions made the project a success and how others can build on that experience.",
      cta: "Discuss your project",
      resultsHeading: "How we work",
      results: [
        { title: "Key project decisions", body: "In the first 30 days, we choose projects with you, review the records and talk to the people involved. We find out which options they considered and what shaped their decisions." },
        { title: "A knowledge base for your teams", body: "We build or adapt your knowledge base. For the next launch, the team will have a sample email to the supplier and a list of early warning signs to look for." },
        { title: "Leaders Teaching Leaders", body: "We use your projects to create case studies and practical assessment tasks. We train managers to lead case discussions and in-house editors to keep the material up to date." }
      ],
    },
  },
};
