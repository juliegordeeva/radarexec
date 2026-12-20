import type { Locale, NavLink } from './types';

export const primaryNav: Record<Locale, NavLink[]> = {
  ru: [
    { label: 'Главная', to: '/' },
    { label: 'Практики', to: '/practices' },
    { label: 'Эксперты', to: '/experts' },
    { label: 'Программы', to: '/forum-programs' },
    { label: 'Публикации', to: '/insights' },
  ],
  en: [
    { label: 'Home', to: '/' },
    { label: 'Practices', to: '/practices' },
    { label: 'Experts', to: '/experts' },
    { label: 'Forum programmes', to: '/forum-programs' },
    { label: 'Insights', to: '/insights' },
  ],
};
