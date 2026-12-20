import type { Locale } from './types';

export type InsightStatus = 'draft' | 'published';

export type InsightIssue = {
  slug: string;
  status: InsightStatus;
  publishedAt: string | null;
  ru: string;
  en: string;
};

export type InsightMaterials = (typeof import('./insights-materials.json'))['ru'];

declare const __BUREAU_PREVIEW__: boolean;
declare const __BUREAU_ISSUES__: InsightIssue[];
declare const __BUREAU_MATERIALS__: Record<Locale, InsightMaterials>;
export const insightIssues = __BUREAU_ISSUES__;
export const insightMaterials = __BUREAU_MATERIALS__;
export function visibleInsightIssues() { return insightIssues; }
export function issueDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'en-GB',
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Moscow' }).format(new Date(value));
}

export function getInsightIssue(slug: string): InsightIssue | undefined {
  return visibleInsightIssues().find((issue) => issue.slug === slug);
}

export function parseInsightText(text: string) {
  const parts = text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
  return {
    title: parts[0] ?? '',
    lead: parts[1] ?? '',
    body: parts.slice(2),
  };
}

export const insightsUi = {
  ru: {
    section: 'RADAR Insights',
    nav: 'Публикации',
    column: 'Колонка',
    library: 'Библиотека',
    news: 'Новости RADAR',
    read: 'Читать колонку',
    workshop: 'Как директора согласуют приоритеты',
    discuss: 'Обсудить изменения с бюро',
    back: 'К ленте публикаций',
    all: 'Все публикации',
    researchKicker: 'Исследование · 2024',
    modelKicker: 'Модель · Стратегическое планирование',
    istina: 'Карточка в ИСТИНЕ МГУ',
    rudn: 'Запись в репозитории РУДН',
    practice: 'Исследование рынка и бизнес-модель',
    newsCta: 'Посмотреть приём из курса',
    draftNote: __BUREAU_PREVIEW__ ? 'Черновик для тестовой приёмки. Дата публикации появится после отдельного разрешения.' : '',
  },
  en: {
    section: 'RADAR Insights',
    nav: 'Insights',
    column: 'Column',
    library: 'Library',
    news: 'RADAR news',
    read: 'Read the column',
    workshop: 'How directors agree on priorities',
    discuss: 'Discuss the change with us',
    back: 'Back to insights',
    all: 'All insights',
    researchKicker: 'Research · 2024',
    modelKicker: 'Model · Strategic planning',
    istina: 'ISTINA research record at MSU',
    rudn: 'RUDN University repository',
    practice: 'Market research and business models',
    newsCta: 'Explore a technique from the course',
    draftNote: __BUREAU_PREVIEW__ ? 'Draft for test acceptance. The publication date will appear after separate approval.' : '',
  },
} as const;

export const insightsSeo = {
  ru: {
    indexTitle: 'RADAR Insights — публикации бюро РАДАР EXECUTIVE',
    indexDescription:
      'Колонка Юлии Гордеевой, библиотека материалов и новости бюро. Как руководителю провести изменения в команде.',
  },
  en: {
    indexTitle: 'RADAR Insights — RADAR EXECUTIVE',
    indexDescription:
      'Julia V. Gordeeva’s column, a library of materials and bureau news. How leaders can make change work across teams.',
  },
} as const;
