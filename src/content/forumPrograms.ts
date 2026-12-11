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
  programs: ForumProgram[];
};

export const forumProgramsContent: Record<Locale, ForumProgramsContent> = {
  ru: {
    meta: { label: 'Программы Форума Новых Идей' },
    headline: 'Программы Форума Новых Идей',
    intro:
      'Для руководителей компаний и муниципальных администраций. Выберите тему, с которой работает ваша команда.',
    openProgram: 'Посмотреть учебный план →',
    draftNote: 'Программа в разработке. Содержание появится здесь.',
    audienceLabel: 'Категория слушателей',
    programs: [
      svoWorkplaceProgram.ru,
      territoryManagementProgram.ru,
      corporateMiniMbaProgram.ru,
    ],
  },
  en: {
    meta: { label: 'Forum of New Ideas Programs' },
    headline: 'Forum of New Ideas Programs',
    intro:
      'Programmes for business executives and local government leaders. Choose the subject your team is working on.',
    openProgram: 'View the curriculum →',
    draftNote: 'This program is in development. Content will appear here.',
    audienceLabel: 'Audience',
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
