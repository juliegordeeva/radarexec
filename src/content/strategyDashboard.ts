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
    status: "Набор отстаёт на пять дней. Открытие 1 июля под риском.",
    planScale: "План к 10 июня",
    actualScale: "Нанято к 15 июня",
    decisionGroup: "Решение на контрольной встрече",
    beforeLabel: "До встречи",
    afterLabel: "После встречи",
    beforeQuestion: "Можно ли на месяц перевести двух инженеров из соседнего филиала без ущерба для клиентов? Во что обойдётся перенос открытия на август?",
    afterDecision: "Пока сохраняем дату открытия 1 июля.",
    nextCheck: "К 22 июня операционный директор проверит графики обоих филиалов, стоимость временного перевода и план замещения сотрудников на август. Сопоставим эти расходы с потерями от отсрочки открытия.",
    sampleNote: "Данные условные. Открытие филиала учтено один раз — в числе инициатив с просроченным этапом.",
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
    status: "Recruitment is five days overdue. The 1 July opening is at risk.",
    planScale: "Target by 10 June",
    actualScale: "Hired by 15 June",
    decisionGroup: "Review meeting decision",
    beforeLabel: "Before the review",
    afterLabel: "After the review",
    beforeQuestion: "Can the other branch release two engineers for a month and still meet its commitments? What would it cost to postpone the opening until August?",
    afterDecision: "We are keeping 1 July as the target date.",
    nextCheck: "By 22 June, the COO will review staffing at both branches, the cost of a temporary transfer and the August staffing plan. We will compare these costs with the financial impact of postponing the opening.",
    sampleNote: "Illustrative data. The branch opening is counted once, under overdue milestones.",
  },
};

export const strategyDashboardMetrics = {
  onTrack: 8,
  atRisk: 3,
  overdue: 1,
  planSlots: 6,
  actualSlots: 4,
} as const;
