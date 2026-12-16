import { Navigate, useParams } from 'react-router-dom';
import { ScenarioTable } from '@/components/sections/ScenarioMap';
import {
  AcquisitionCalculator,
  AnswerCard,
  InterestMatrix,
  ReadinessChecklist,
  ReviewDashboard,
} from '@/components/sections/PracticeTools';
import {
  ChannelChoice,
  ExpertKnowledge,
  MarketCapacity,
  OnboardingTrial,
} from '@/components/sections/SpbsVisuals';
import { OnboardingDashboard } from '@/components/sections/OnboardingDashboard';
import { Seo } from '@/app/Seo';
import { getService } from '@/content/services';
import { practiceHeroes } from '@/content/practiceHeroes';
import { emailChoiceLabels, type EmailContext, type EmailVariant } from '@/content/emailCta';
import { primaryNav } from '@/content/navigation';
import { localizedTo, useLocale } from '@/i18n';
import { PageHero } from '@/components/ui/PageHero';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { BodyText, Heading } from '@/components/ui/Typography';
import { EmailCta } from '@/components/ui/EmailCta';
import { TextLink } from '@/components/ui/TextLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { absoluteUrl, localizedCanonical } from '@/lib/urls';
import { assetUrl } from '@/lib/utils';
const editorialCopy = {
  ru: {
    heading: 'Обновление базы знаний через Telegram и ИИ',
    body: 'Сотрудники задают вопросы в Telegram. ИИ готовит правки к статьям по источникам, которые вы одобрили. Ваш эксперт утверждает текст перед публикацией. Всё это можно настроить для действующей базы знаний.',
  },
  en: {
    heading: 'Knowledge base updates via Telegram and AI',
    body: 'We set up a workflow for your existing knowledge base. Staff questions come in through Telegram. AI drafts updates using sources you approve. Your experts review and approve the text before publication.',
  },
} as const;

function variantsFor(serviceId: string, locale: 'ru' | 'en'): EmailVariant[] | undefined {
  const labels = emailChoiceLabels[locale];
  if (serviceId === 'market-research') {
    return [
      { id: 'market-research', label: labels['market-research'], context: 'market-research' },
      { id: 'market-model-only', label: labels['market-model-only'], context: 'market-model-only' },
    ];
  }
  if (serviceId === 'strategy-facilitation') {
    return [
      {
        id: 'strategy-facilitation',
        label: labels['strategy-facilitation'],
        context: 'strategy-facilitation',
      },
      {
        id: 'strategy-facilitator',
        label: labels['strategy-facilitator'],
        context: 'strategy-facilitator',
      },
    ];
  }
  if (serviceId === 'employee-onboarding') {
    return [
      {
        id: 'employee-onboarding',
        label: labels['employee-onboarding'],
        context: 'employee-onboarding',
      },
      {
        id: 'onboarding-training',
        label: labels['onboarding-training'],
        context: 'onboarding-training',
      },
    ];
  }
  return undefined;
}

export function ServicePage() {
  const locale = useLocale();
  const { serviceId = '' } = useParams<{ serviceId: string }>();
  const service = getService(locale, serviceId);
  const nav = primaryNav[locale];
  const practicesLabel = locale === 'ru' ? 'Практики' : 'Practices';

  if (!service) {
    return <Navigate to={localizedTo('/practices/', locale)} replace />;
  }

  const hero = practiceHeroes[locale][service.id];
  const editorial = editorialCopy[locale];
  const path = service.path.endsWith('/') ? service.path : `${service.path}/`;
  const variants = variantsFor(service.id, locale);
  const emailContext = (service.emailKey === 'knowledge-editorial'
    ? 'knowledge-management'
    : service.emailKey) as EmailContext;

  return (
    <>
      <Seo title={service.title} description={service.description} path={path} />
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: hero.h1,
            description: service.description,
            provider: {
              '@type': 'Organization',
              name: locale === 'ru' ? 'РАДАР EXECUTIVE' : 'RADAR EXECUTIVE',
            },
            url: absoluteUrl(localizedCanonical(path, locale)),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: nav[0]?.label ?? 'Home',
                item: absoluteUrl(localizedCanonical('/', locale)),
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: practicesLabel,
                item: absoluteUrl(localizedCanonical('/practices/', locale)),
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: hero.h1,
                item: absoluteUrl(localizedCanonical(path, locale)),
              },
            ],
          },
        ]}
      />

      {service.id === 'knowledge-management' ? (
        <section className="bg-paper pt-28 md:pt-32">
          <Container className="max-w-[1248px]">
            <Breadcrumbs
              items={[
                { label: nav[0]?.label ?? (locale === 'ru' ? 'Главная' : 'Home'), to: '/' },
                { label: practicesLabel, to: '/practices/' },
                { label: locale === 'ru' ? 'Корпоративные базы знаний' : 'Corporate knowledge bases' },
              ]}
            />
            <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <div>
                <p className="font-sans text-sm font-semibold uppercase tracking-wide text-accent">
                  {locale === 'ru' ? 'Корпоративные базы знаний' : 'Corporate knowledge bases'}
                </p>
                <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-tight text-ink">
                  {hero.h1}
                </h1>
                <p className="mt-5 max-w-prose font-sans text-lg text-ink-secondary">{hero.task}</p>
                <div className="mt-8" id="discuss">
                  <EmailCta
                    context="knowledge-management"
                    label={hero.cta}
                    omitBody
                    placement="service-hero"
                  />
                </div>
              </div>
              <figure className="overflow-hidden border border-line">
                <img
                  src={assetUrl('images/cover.webp')}
                  alt={
                    locale === 'ru'
                      ? 'Три бумажных профиля, фрагмент чертежа и разомкнутый золотой круг.'
                      : 'Three paper profiles, a fragment of a technical drawing and an open gold circle.'
                  }
                  width={1536}
                  height={1024}
                  className="aspect-[3/2] w-full object-cover"
                  fetchPriority="high"
                />
              </figure>
            </div>
          </Container>
        </section>
      ) : (
        <PageHero title={hero.h1} subtitle={hero.task}>
          <Breadcrumbs
            items={[
              { label: nav[0]?.label ?? (locale === 'ru' ? 'Главная' : 'Home'), to: '/' },
              { label: practicesLabel, to: '/practices/' },
              { label: hero.h1 },
            ]}
          />
          <div className="mt-8" id="discuss">
            <EmailCta
              context={emailContext}
              label={hero.cta}
              variants={variants}
              omitBody
              placement="service-hero"
            />
          </div>
        </PageHero>
      )}

      {service.id !== 'knowledge-management' && (
        <section className="bg-paper py-section-y-sm md:py-section-y-md">
          <Container className="max-w-[1168px]">
            <Heading as="h2" className="text-ink">
              {hero.resultsHeading}
            </Heading>
            <div
              id={service.id === 'strategy-facilitation' ? 'preparation' : undefined}
              className="mt-8 grid gap-8 md:grid-cols-3"
            >
              {hero.results.map((item) => (
                <div key={item.title} className="border-t border-line pt-5">
                  <h3 className="font-display text-xl font-medium text-ink">{item.title}</h3>
                  <p className="mt-3 font-sans text-base text-ink-secondary">{item.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {service.id === 'market-research' && (
        <section className="border-y border-line bg-paper-surface py-section-y-sm md:py-section-y-md">
          <Container className="max-w-[1168px]">
            <details id="business-model" className="scroll-mt-[5.5rem]">
              <summary className="cursor-pointer font-display text-2xl font-medium text-ink">
                {locale === 'ru' ? 'Канва бизнес-модели по запросу' : 'Business-model canvas on request'}
              </summary>
              <BodyText className="mt-4 max-w-3xl">
                {locale === 'ru'
                  ? 'По запросу разберём девять блоков модели: клиентов, каналы, доходы, ресурсы, партнёров и структуру затрат. Канва открывается после обсуждения задачи.'
                  : 'On request we work through nine model blocks: customers, channels, revenue, resources, partners and cost structure. The canvas opens after you discuss the brief.'}
              </BodyText>
            </details>
            <div className="mt-10">
              <EmailCta
                context="market-research"
                variants={variants}
                omitBody
                label={locale === 'ru' ? 'Обсудить задачу' : 'Discuss your project'}
                placement="market-mid"
              />
            </div>
            <MarketCapacity />
            <ScenarioTable />
            <div id="example" className="mt-10 scroll-mt-[5.5rem]">
              <AcquisitionCalculator />
            </div>
          </Container>
        </section>
      )}

      {service.id === 'strategy-facilitation' && (
        <section className="border-y border-line bg-paper-surface py-section-y-sm md:py-section-y-md">
          <Container className="max-w-[1168px]">
            <div id="team-alignment" className="scroll-mt-[5.5rem]">
              <Heading as="h2" className="text-ink">
                {locale === 'ru'
                  ? 'Пример сессии · Какой проект отложить в интересах холдинга?'
                  : 'Workshop example · Which project should the group postpone?'}
              </Heading>
              <BodyText className="mt-4 max-w-3xl">
                {locale === 'ru'
                  ? 'Два руководителя претендуют на одну команду инженеров. На сессии сравнивают последствия переноса и назначают проверку.'
                  : 'Two directors compete for one engineering team. The workshop compares the cost of delay and sets a review date.'}
              </BodyText>
              <p className="mt-2 font-sans text-sm text-ink-secondary">
                {locale === 'ru' ? 'Данные условные.' : 'Illustrative data.'}
              </p>
            </div>
            <div className="mt-8" id="interest-matrix">
              <InterestMatrix />
            </div>
            <div className="mt-10" id="review-dashboard">
              <ReviewDashboard />
            </div>
            <ChannelChoice />
            <div id="own-facilitator" className="mt-12 scroll-mt-[5.5rem] border-t border-line pt-10">
              <Heading as="h2" className="text-ink">
                {locale === 'ru' ? 'Если у вас свой ведущий' : 'Using your own facilitator?'}
              </Heading>
              <BodyText className="mt-4 max-w-3xl">
                {locale === 'ru'
                  ? 'Можно отдельно заказать сценарий сессии, бизнес-модель для обсуждения или индивидуальную модель фасилитации.'
                  : 'You can commission a workshop agenda and script, a business model for discussion or a facilitation plan for a specific decision.'}
              </BodyText>
              <div className="mt-6">
                <EmailCta
                  context="strategy-facilitator"
                  omitBody
                  label={
                    locale === 'ru' ? 'Обсудить подготовку для ведущего' : 'Discuss support for your facilitator'
                  }
                  placement="own-facilitator"
                />
              </div>
            </div>
          </Container>
        </section>
      )}

      {service.id === 'employee-onboarding' && (
        <section className="border-y border-line bg-paper-surface py-section-y-sm md:py-section-y-md">
          <Container className="max-w-[1168px]">
            <OnboardingDashboard initialDay={1} />
            <div id="readiness-check" className="mt-12 scroll-mt-[5.5rem]">
              <ReadinessChecklist />
            </div>
            <div id="internal-learning" className="mt-12 scroll-mt-[5.5rem]">
              <Heading as="h2" className="text-ink">
                {locale === 'ru' ? '«Лидеры учат лидеров»' : 'Leaders Teaching Leaders'}
              </Heading>
              <BodyText className="mt-4 max-w-3xl">
                {locale === 'ru'
                  ? 'Ваши руководители и отраслевые эксперты выберут проекты для разбора. Мы подготовим сценарии занятий и поможем руководителям провести их для коллег.'
                  : 'We work with industry specialists and your managers to turn real projects into training sessions. We help managers lead the first discussions with their colleagues.'}
              </BodyText>
            </div>
            <div id="team-route" className="mt-10 scroll-mt-[5.5rem]">
              <Heading as="h3" className="text-ink">
                {locale === 'ru'
                  ? 'Ситуация после объединения отделов'
                  : 'Handover after a merger'}
              </Heading>
              <BodyText className="mt-3 max-w-3xl">
                {locale === 'ru'
                  ? 'Например, после объединения отделов клиент второй день ждёт ответа. На занятии коллеги разберут, кто отвечает клиенту, кто согласует исключение и как проверить, что другой отдел принял задачу.'
                  : 'For example, two departments have merged and a customer has been waiting two days for a reply. Participants work out who should respond, who can approve an exception and how to confirm the handover.'}
              </BodyText>
            </div>
            <OnboardingTrial />
          </Container>
        </section>
      )}

      {service.id === 'knowledge-management' && (
        <>
          <section id="request" className="bg-[#F9F7F2] py-section-y-sm md:py-section-y-md">
            <Container className="max-w-[1168px]">
              <p className="font-sans text-sm font-semibold uppercase tracking-wide text-accent">
                {locale === 'ru' ? 'Пример запроса в бюро' : 'Example client enquiry'}
              </p>
              <blockquote className="mt-5 max-w-4xl font-display text-[clamp(1.6rem,3vw,2.35rem)] font-medium leading-snug text-ink">
                {locale === 'ru' ? (
                  <>
                    Вся наша проектная экспертиза держится на нескольких людях.{' '}
                    <em className="text-[#00635E]">Это наш «золотой круг».</em>
                  </>
                ) : (
                  <>
                    A handful of people hold most of our project know-how.{' '}
                    <em className="text-[#00635E]">We call them our “golden circle”.</em>
                  </>
                )}
              </blockquote>
              <BodyText className="mt-6 max-w-3xl">
                {locale === 'ru'
                  ? 'В отчёте одна строчка — «Линию запустили в срок». А за месяц до пуска наш руководитель проекта попросил у поставщика график сборки по узлам. Так он увидел, что поставщик опаздывает, и договорился, чтобы всё нужное для начала монтажа отгрузили отдельно.'
                  : 'The report simply says the production line started up on time. A month earlier, our project manager had asked the supplier for an assembly schedule by component. That revealed a delay. Our manager arranged for the parts needed to start installation to ship first.'}
              </BodyText>
              <BodyText className="mt-4 max-w-3xl">
                {locale === 'ru'
                  ? 'Что мы потеряем, если завтра из этого круга уйдут хотя бы двое? Как сохранить логику таких решений и передать другим командам эти профессиональные хитрости?'
                  : 'What would we lose if just two of those people left tomorrow? How do we preserve the thinking behind those decisions and pass on the tricks of the trade to other teams?'}
              </BodyText>
            </Container>
          </section>

          <section id="diagnostics" className="bg-paper py-section-y-sm md:py-section-y-md">
            <Container className="max-w-[1168px]">
              <Heading as="h2" className="text-ink">
                {hero.resultsHeading}
              </Heading>
              <div className="mt-8 grid gap-8 md:grid-cols-3">
                {hero.results.map((item) => (
                  <div key={item.title} className="border-t border-line pt-5">
                    <h3 className="font-display text-xl font-medium text-ink">{item.title}</h3>
                    <p className="mt-3 font-sans text-base text-ink-secondary">{item.body}</p>
                  </div>
                ))}
              </div>
              <div id="ai-editorial" className="mt-12 scroll-mt-[5.5rem] rounded-sm bg-[#F9F7F2] p-6 md:p-8">
                <p className="font-sans text-sm font-semibold text-accent">
                  {locale === 'ru' ? 'Отдельная услуга' : 'Available separately'}
                </p>
                <Heading as="h3" className="mt-2 text-ink">
                  {editorial.heading}
                </Heading>
                <BodyText className="mt-4">{editorial.body}</BodyText>
                <div className="mt-6">
                  <EmailCta
                    context="knowledge-editorial"
                    omitBody
                    label={
                      locale === 'ru' ? 'Обсудить обновление базы' : 'Discuss knowledge base updates'
                    }
                    placement="knowledge-editorial"
                  />
                </div>
              </div>
              <div className="mt-12 hidden" id="answer-card" aria-hidden="true">
                <AnswerCard />
              </div>
              <div className="mt-12" id="expert-knowledge">
                <ExpertKnowledge />
              </div>
            </Container>
          </section>
        </>
      )}

      <section id="contact" className="border-t border-line bg-paper py-section-y-sm md:py-section-y-md">
        <Container className="max-w-[1168px]">
          <Heading as="h2" className="text-ink">
            {locale === 'ru' ? 'С чего начать' : 'How to get started'}
          </Heading>
          <BodyText className="mt-4 max-w-prose">
            {locale === 'ru'
              ? 'Напишите, какое решение предстоит принять. Ответим в течение одного рабочего дня.'
              : 'Tell us what decision you need to make. We’ll reply within one business day.'}
          </BodyText>
          <div className="mt-8">
            <EmailCta
              context={emailContext}
              variants={variants}
              omitBody
              label={hero.cta}
              placement="service-footer"
            />
          </div>
          <ul className="mt-10 space-y-3">
            {service.related.map((item) => (
              <li key={item.to}>
                <TextLink
                  to={localizedTo(
                    item.to.endsWith('/') || item.to.includes('#') ? item.to : `${item.to}/`,
                    locale,
                  )}
                >
                  {item.label} →
                </TextLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
