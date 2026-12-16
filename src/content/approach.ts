import type { Locale } from './types';

export const approachContent: Record<
  Locale,
  { headline: string; principle: string; pairs: { q: string; a: string }[] }
> = {
  ru: {
    headline: "Наш подход",
    principle: "Учитываем, как меняются ваша отрасль и технологии. Проверенные временем модели управления адаптируем к условиям вашего рынка.",
    pairs: [
      { q: "Во что стоит инвестировать?", a: "Проверяем спрос и рассчитываем затраты на запуск и перезапуск продуктов и направлений бизнеса. Отдельно оцениваем стоимость автоматизации и цифровизации процессов." },
      { q: "Кто отвечает за результат?", a: "На стратегических сессиях помогаем директорам договориться о приоритетах. Для каждой задачи определяем, кто за неё отвечает и когда проверим результат." },
      { q: "Как сохранить опыт в компании?", a: "Вместе с вашими экспертами создаём программы адаптации, курсы и базы знаний." },
    ],
  },
  en: {
    headline: "Our approach",
    principle: "We adapt proven management models to your local market, taking into account changes in your industry and advances in technology.",
    pairs: [
      { q: "Where is it worth investing?", a: "We assess demand and estimate the cost of launching or relaunching products and business lines. We also estimate what it would cost to automate and digitalise processes." },
      { q: "Who is accountable for results?", a: "In strategy workshops, we help executives agree on priorities. For each task, we agree who will take responsibility and when to review progress." },
      { q: "How do you keep expertise in the company?", a: "We work with your experts to develop onboarding programmes, courses and knowledge bases." },
    ],
  },
};
