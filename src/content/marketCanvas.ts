import marketCanvasCopy from '@/content/market-canvas-copy.json';
import type { Locale } from './types';

type CanvasLocale = (typeof marketCanvasCopy)['ru'];

export const marketCanvas = marketCanvasCopy as Record<Locale, CanvasLocale>;

/** Display order used in the mock (indices into names/prompts). */
export const canvasBlockOrder = [0, 1, 2, 3, 5, 6, 7, 8, 4] as const;

/**
 * Desktop grid areas matching Bureau_Review_06_1_v3.html:
 * partners(k)=7, activities(a)=6, value(v)=1, relationships(r)=3, customers(c)=0
 * resources(s)=5, channels(h)=2, costs(e)=8, revenue(m)=4
 */
export const canvasAreaByIndex: Record<number, string> = {
  0: 'c',
  1: 'v',
  2: 'h',
  3: 'r',
  4: 'm',
  5: 's',
  6: 'a',
  7: 'k',
  8: 'e',
};

export const marketBasis = {
  ru: {
    heading: 'На чём основан расчёт',
    market:
      'Разберём, кто определяет цену в вашей отрасли и чем покупатели могут заменить продукт. Сопоставим условия поставщиков и каналы продаж. Оценим конкуренцию по регионам и то, насколько легко новым игрокам войти на рынок. Проверим, как на спрос и затраты влияют импорт, регулирование и новые технологии.',
    economics:
      'Сопоставим эти данные с вашими затратами и загрузкой команды. Например, если вы выбираете между наймом и автоматизацией, рассчитаем, при каком объёме заказов выгоден каждый вариант.',
  },
  en: {
    heading: 'What goes into the model',
    market:
      'In MENA and the CIS, we assess demand and pricing country by country. We examine buyer and supplier bargaining power, rivalry, barriers to entry, substitutes, sales channels and the impact of imports, technology and regulation.',
    economics:
      'We compare these findings with your costs and available capacity. If you’re weighing hiring against automation, we calculate the order volume at which each option makes financial sense.',
  },
} as const satisfies Record<Locale, object>;

export const practiceContactPrompts = {
  ru: {
    'market-research':
      'Опишите, между какими вариантами вы выбираете. Если расчёт уже есть, укажите, в каких цифрах сомневаетесь. Предложим, что проверить в первую очередь.',
    'strategy-facilitation':
      'Напишите, какие варианты рассматривает команда и в чём расходятся мнения. Предложим, кого пригласить и какие данные подготовить к встрече.',
    'employee-onboarding':
      'Напишите, кого вы обучаете и что сотрудник должен уметь делать самостоятельно.',
    'knowledge-management':
      'Что мы потеряем, если завтра из этого круга уйдут хотя бы двое?',
  },
  en: {
    'market-research':
      'Tell us which options you’re weighing. If you already have a forecast, let us know which figures you’re unsure about. We’ll suggest what to check first.',
    'strategy-facilitation':
      'Tell us which options the team is considering and where opinions differ. We’ll suggest who should attend and what information to bring.',
    'employee-onboarding':
      'Tell us who you’re training and what they need to be able to do on their own.',
    'knowledge-management':
      'What would we lose if just two of those people left tomorrow?',
  },
} as const;

export const marketToolLinks = {
  ru: [
    { label: 'Выход в новый регион', hash: '#scenario-map' },
    { label: 'Загрузка команды', hash: '#market-capacity' },
    { label: 'Расходы на оплаченный заказ', hash: '#acquisition-calculator' },
  ],
  en: [
    { label: 'Entering a new region', hash: '#scenario-map' },
    { label: 'Team capacity', hash: '#market-capacity' },
    { label: 'Cost per paid order', hash: '#acquisition-calculator' },
  ],
} as const;
