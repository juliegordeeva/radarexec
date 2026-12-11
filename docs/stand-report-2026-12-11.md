# Отчёт по стенду · аудит 11.12.2026

**Ветка:** `audit/2026-12-11-editorial`  
**Прод не трогаем.** Проверка: `npm run build` + `npm run preview` / локальный стенд.

## Изменённые компоненты (основные)

- Система: `tailwind.config.ts`, `src/styles/index.css`, `Reveal`, `Button`, `Section`, `Typography`, `PageHero`, `Header`, `Footer`
- Главная: `Hero`, `FeaturedFormats`, `Situations`, `Process`, `TeamPreview`, `InternationalFlexibility`, `ContactForm`, `HomePage`
- Услуги/каталог: `ServicePage`, `PracticesPage`, `FormatCard`, `EmailCta`
- SEO/метрика: `Seo`, `JsonLd`, `lib/urls.ts`, `lib/analytics.ts`
- Эксперты/программы: `ExpertsPage`, `ExpertCard`, `ForumProgramPage`, `CallToAction`
- Контент: `homeExtras`, `hero`, `formats` (extras/outcomes)

## P0 приёмка (чеклист разработчика)

| Проверка | Статус |
|---|---|
| Первый экран: H1 + лид + CTA + образец бюджета без анимации | сделано в коде |
| Reveal / opacity-0 / translate на тексте убраны | no-op Reveal |
| Один контакт `#contact` + `#final-cta` | ContactForm |
| 4 услуги + якоря `#example`, `#preparation`, `#diagnostics`, `#team-route`, `#internal-learning`, `#ai-editorial` | ServicePage |
| 6 форматов в каталоге со ссылками на фрагменты услуг | FormatCard + formatCatalogExtras |
| Каноникалы со слешем + JSON-LD Organization/Service/Breadcrumb | Seo + JsonLd |
| Метрика email_click / email_copy / example_open без PII | analytics.ts |
| RU/EN паритет общих изменений | да |

## Вне стенда (ждёт бюро)

1. Перепись `privacy-policy.html` и `consent.html` (сейчас описана веб-форма).
2. Раздел `/insights/` и первая статья.
3. Именной международный кейс с разрешённой фактурой.

## Справочники в репо

- `docs/editorial-reference.html` — визуальный ориентир
- `docs/RADAR_Cursor_Audit_2026-12-11.md` — задание
- `docs/url-registry-2026-12-11.md` — 22 URL
