import type { Locale } from './types';
import { corporateMiniMbaProgram } from './corporateMiniMba';
import { svoWorkplaceProgram } from './svoWorkplace';
import { territoryManagementProgram } from './territoryManagement';

export type ForumProgramStatus = 'published' | 'draft';

export interface ForumProgramFact {
  label: string;
  value: string;
}

export interface ForumProgramModule {
  number: string;
  title: string;
  hours?: string;
  topics: string[];
}

export interface ForumProgram {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  status: ForumProgramStatus;
  statusLabel?: string;
  facts?: ForumProgramFact[];
  audience?: string[];
  links?: { label: string; href: string }[];
  sections: { heading: string; body: string[] }[];
  curriculumLabel?: string;
  curriculumIntro?: string;
  modules?: ForumProgramModule[];
}

type ForumProgramsContent = {
  meta: { label: string };
  headline: string;
  intro: string;
  openProgram: string;
  draftNote: string;
  audienceLabel: string;
  curriculumSummary: string;
  discussLabels: Record<string, string>;
  programs: ForumProgram[];
};

export const forumProgramsContent: Record<Locale, ForumProgramsContent> = {
  ru: {
    meta: { label: 'Программы Форума Новых Идей' },
    headline: 'Программы Форума Новых Идей',
    intro:
      'Руководители работают над задачей своей организации. Одни готовят план изменений для подразделения, другие защищают проект развития бизнеса или территории.',
    openProgram: 'Посмотреть учебный план →',
    draftNote: 'Программа в разработке. Содержание появится здесь.',
    audienceLabel: 'Категория слушателей',
    curriculumSummary: 'Учебный план',
    discussLabels: {
      'svo-workplace': 'Обсудить программу для руководителей',
      'territory-management': 'Обсудить программу для администрации',
      'corporate-mini-mba': 'Обсудить корпоративный мини-МВА',
    },
    programs: [
      svoWorkplaceProgram.ru,
      territoryManagementProgram.ru,
      corporateMiniMbaProgram.ru,
    ],
  },
  en: {
    meta: { label: 'Forum of New Ideas programmes' },
    headline: 'Forum of New Ideas programmes',
    intro:
      'Participants tackle a question from their own organisation. They prepare an action plan for a department or present a proposal for a business or regional development project.',
    openProgram: 'View the curriculum →',
    draftNote: 'This programme is in development. Content will appear here.',
    audienceLabel: 'Audience',
    curriculumSummary: 'Curriculum',
    discussLabels: {
      'svo-workplace': 'Discuss the programme for managers',
      'territory-management': 'Discuss the programme for local government',
      'corporate-mini-mba': 'Discuss the Corporate Mini-MBA',
    },
    programs: [
      svoWorkplaceProgram.en,
      territoryManagementProgram.en,
      corporateMiniMbaProgram.en,
    ],
  },
};

export function getForumProgram(locale: Locale, slug: string): ForumProgram | undefined {
  return forumProgramsContent[locale].programs.find((p) => p.slug === slug);
}
