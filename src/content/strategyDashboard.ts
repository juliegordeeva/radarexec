import type { Locale } from './types';

export const strategyDashboardContent: Record<
  Locale,
  {
    type: string;
    slice: string;
    title: string;
    center: string;
    legendOnTrack: string;
    legendAtRisk: string;
    legendOverdue: string;
    initiative: string;
    checkpoint: string;
    status: string;
    planScale: string;
    actualScale: string;
    decisionGroup: string;
    beforeLabel: string;
    afterLabel: string;
    beforeQuestion: string;
    afterDecision: string;
    nextCheck: string;
    sampleNote: string;
  }
> = {
  ru: {
    type: "Управленческий дашборд",
    slice: "15 июня",
    title: "Исполнение стратегии",
    center: "12 инициатив",
    legendOnTrack: "8 · По плану",
    legendAtRisk: "3 · Есть риск задержки",
    legendOverdue: "1 · Срок нарушен",
    initiative: "Открытие филиала 1 июля",
    checkpoint: "Набор инженеров",
    status: "Задержка 5 дней",
    planScale: "План к 10 июня · 6",
    actualScale: "Факт на 15 июня · 4",
    decisionGroup: "Решение на контрольной встрече",
    beforeLabel: "До встречи",
    afterLabel: "После встречи",
    beforeQuestion: "Перевести двух инженеров из соседнего филиала на месяц или отложить открытие до августа?",
    afterDecision: "Открываем филиал 1 июля. На месяц переводим двух инженеров из соседнего филиала.",
    nextCheck: "22 июня операционный директор проверит, все ли смены закрыты в обоих филиалах.",
    sampleNote: "Данные условные",
  },
  en: {
    type: "Executive dashboard",
    slice: "15 June",
    title: "Strategy execution",
    center: "12 initiatives",
    legendOnTrack: "8 · On track",
    legendAtRisk: "3 · At risk of delay",
    legendOverdue: "1 · Overdue",
    initiative: "Branch opening on 1 July",
    checkpoint: "Engineer recruitment",
    status: "5 days overdue",
    planScale: "Target by 10 June · 6",
    actualScale: "Actual on 15 June · 4",
    decisionGroup: "Review meeting decision",
    beforeLabel: "Before the review",
    afterLabel: "After the review",
    beforeQuestion: "Should we transfer two engineers from a nearby branch for a month or postpone the opening until August?",
    afterDecision: "The branch will open on 1 July. Two engineers from a nearby branch will join the team for a month.",
    nextCheck: "On 22 June, the operations director will check that every shift at both branches is covered.",
    sampleNote: "Illustrative data",
  },
};

export const strategyDashboardMetrics = {
  onTrack: 8,
  atRisk: 3,
  overdue: 1,
  planSlots: 6,
  actualSlots: 4,
} as const;
