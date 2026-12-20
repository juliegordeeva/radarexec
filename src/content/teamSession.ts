import raw from '@/content/team-session-data.json';
import type { Locale } from './types';

export const teamSessionSeries = raw.series;
export const teamSessionCases = raw.cases;

type TeamLocale = (typeof raw)['ru'];

export const teamSessionCopy = {
  ru: raw.ru,
  en: raw.en,
} as const satisfies Record<Locale, TeamLocale>;

export function formatScore(tenths: number) {
  return (tenths / 10).toFixed(1).replace(/\.0$/, '.0');
}

export function averageTenths(values: number[]) {
  return values.reduce((sum, n) => sum + n, 0) / values.length;
}
