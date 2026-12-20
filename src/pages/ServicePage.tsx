import { useEffect, useState } from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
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
import { BusinessModelCanvas } from '@/components/sections/BusinessModelCanvas';
import { TeamAlignment } from '@/components/sections/TeamAlignment';
import { Seo } from '@/app/Seo';
import { getService, type ServiceId } from '@/content/services';
import { practiceHeroes } from '@/content/practiceHeroes';
import { emailChoiceLabels, type EmailContext, type EmailVariant } from '@/content/emailCta';
import { marketToolLinks, practiceContactPrompts } from '@/content/marketCanvas';
import { primaryNav } from '@/content/navigation';
import { localizedTo, useLocale } from '@/i18n';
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

const leadersCopy = {
  ru: {
    heading: '«Лидеры учат лидеров»',
    paragraphs: [
      'Ваши руководители и отраслевые эксперты выберут проекты для разбора. Мы подготовим сценарии занятий и поможем руководителям провести их для коллег.',
      'Например, после объединения отделов клиент второй день ждёт ответа. На занятии коллеги разберут, кто отвечает клиенту, кто согласует исключение и как проверить, что другой отдел принял задачу.',
      'Создадим курсы в вашей системе обучения (LMS) или настроим готовую платформу. Ваша команда сможет сама обновлять материалы.',
    ],
    cta: 'Обсудить обучение команды',
  },
  en: {
    heading: 'Leaders Teaching Leaders',
    paragraphs: [
      'We work with industry specialists and your managers to turn real projects into training sessions. We help managers lead the first discussions with their colleagues.',
      'For example, two departments have merged and a customer has been waiting two days for a reply. Participants work out who should respond, who can approve an exception and how to confirm the handover.',
      'We build courses in your learning management system (LMS) or adapt an off-the-shelf platform. Your team can update the materials independently.',
    ],
    cta: 'Discuss team training',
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
  if (serviceId === 'knowledge-management') {
    return [
      {
        id: 'knowledge-management',
        label: labels['knowledge-management'],
        context: 'knowledge-management',
      },
      {
        id: 'knowledge-editorial',
        label: labels['knowledge-editorial'],
        context: 'knowledge-editorial',
      },
    ];
  }
  return undefined;
}

function hashShowsAnswer(hash: string) {
  const id = hash.replace(/^#/, '');
  return id === 'answer-card' || id === 'answer-title' || id === 'example';
}

function KnowledgeLegacyPanels() {
  const { hash } = useLocation();
  // Keep SSR/first client paint identical; open legacy panels only after hydration.
  const [showAnswer, setShowAnswer] = useState(false);
  const [showExpert, setShowExpert] = useState(false);
  const showExampleAlias = hash.replace(/^#/, '') === 'example';

  useEffect(() => {
    if (hashShowsAnswer(hash)) setShowAnswer(true);
    if (hash === '#expert-knowledge') setShowExpert(true);
    if (!hash) return;
    const id = hash.replace(/^#/, '');
    let frames = 0;
    const tick = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
      if (frames++ < 8) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [hash]);

  if (!showAnswer && !showExpert) return null;

  return (
    <div className="mt-12 space-y-12">
      {showAnswer && (
        <div id={showExampleAlias ? 'example' : undefined} className="scroll-mt-[5.5rem]">
          <AnswerCard />
        </div>
      )}
      {showExpert && <ExpertKnowledge />}
    </div>
  );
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
  const leaders = leadersCopy[locale];
  const path = service.path.endsWith('/') ? service.path : `${service.path}/`;
  const variants = variantsFor(service.id, locale);
  const emailContext = (service.emailKey === 'knowledge-editorial'
    ? 'knowledge-management'
    : service.emailKey) as EmailContext;
  const contactPrompt =
    practiceContactPrompts[locale][service.id as ServiceId] ??
    (locale === 'ru'
      ? 'Напишите, какое решение предстоит принять.'
      : 'Tell us what decision you need to make.');

  const breadcrumbs = (
    <Breadcrumbs
      items={[
        { label: nav[0]?.label ?? (locale === 'ru' ? 'Главная' : 'Home'), to: '/' },
        { label: practicesLabel, to: '/practices/' },
        { label: hero.h1 },
      ]}
    />
  );

  const heroCta = (
    <div className="mt-8" id="discuss">
      {service.id === 'employee-onboarding' && (
        <p className="mb-3 max-w-prose font-sans text-sm text-ink-secondary">{contactPrompt}</p>
      )}
      <EmailCta
        context={emailContext}
        label={hero.cta}
        variants={variants}
        omitBody
        showHint
        placement="service-hero"
      />
    </div>
  );

  const resultsBlock = (
    <div id={service.id === 'strategy-facilitation' ? 'preparation' : undefined}>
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
    </div>
  );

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
                    showHint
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
        <section className="border-b border-line bg-paper pt-28 pb-12 text-ink md:pt-32 md:pb-16">
          <Container className="max-w-[1168px]">
            <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <div>
                {breadcrumbs}
                <Heading as="h1" className="mt-6 max-w-3xl text-ink">
                  {hero.h1}
                </Heading>
                <BodyText className="mt-6 max-w-prose text-ink-secondary">{hero.task}</BodyText>
                {heroCta}
              </div>
              <div className="max-lg:mt-4">{resultsBlock}</div>
            </div>
          </Container>
        </section>
      )}

      {service.id === 'market-research' && (
        <section className="border-y border-line bg-paper-surface py-section-y-sm md:py-section-y-md">
          <Container className="max-w-[1168px]">
            <BusinessModelCanvas />
            <div className="mt-10">
              <EmailCta
                context="market-research"
                variants={variants}
                omitBody
                showHint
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
            <TeamAlignment />
            <InterestMatrix />
            <div className="mt-10">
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
              <BodyText className="mt-4 max-w-3xl">
                {locale === 'ru'
                  ? 'Например, если директора предлагают разные решения, подготовим для ведущего вопросы и критерии сравнения. Заранее согласуем, кто примет окончательное решение.'
                  : 'For example, if directors disagree, we prepare questions and criteria for comparing their proposals. We agree in advance who will make the final decision.'}
              </BodyText>
              <div className="mt-6">
                <EmailCta
                  context="strategy-facilitator"
                  omitBody
                  showHint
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
            <OnboardingDashboard initialDay={1} collapsed />
            <div className="mt-12">
              <ReadinessChecklist collapsed />
            </div>
            <details className="mt-12 border-y border-line py-4">
              <summary className="cursor-pointer font-display text-xl font-medium text-ink">
                {locale === 'ru' ? 'Сравнение двух групп' : 'Compare two groups'}
              </summary>
              <div className="mt-4">
                <OnboardingTrial />
              </div>
            </details>
            <div id="internal-learning" className="mt-12 scroll-mt-[5.5rem]">
              <Heading as="h2" className="text-ink">
                {leaders.heading}
              </Heading>
              {leaders.paragraphs.map((p) => (
                <BodyText key={p.slice(0, 24)} className="mt-4 max-w-3xl">
                  {p}
                </BodyText>
              ))}
              <div className="mt-6">
                <EmailCta
                  context="onboarding-training"
                  omitBody
                  showHint
                  label={leaders.cta}
                  placement="onboarding-training"
                />
              </div>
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
                    showHint
                    label={
                      locale === 'ru' ? 'Обсудить обновление базы' : 'Discuss knowledge base updates'
                    }
                    placement="knowledge-editorial"
                  />
                </div>
              </div>
              <div className="mt-8">
                <EmailCta
                  context="knowledge-management"
                  omitBody
                  showHint
                  label={locale === 'ru' ? 'Связаться с бюро' : 'Contact the bureau'}
                  placement="knowledge-after-editorial"
                />
              </div>
              <KnowledgeLegacyPanels />
            </Container>
          </section>
        </>
      )}

      <section id="contact" className="border-t border-line bg-paper py-section-y-sm md:py-section-y-md">
        <Container className="max-w-[1168px]">
          <Heading as="h2" className="text-ink">
            {locale === 'ru' ? 'С чего начать' : 'How to get started'}
          </Heading>
          <BodyText className="mt-4 max-w-prose">{contactPrompt}</BodyText>
          <div className="mt-8">
            <EmailCta
              context={emailContext}
              variants={variants}
              omitBody
              showHint
              label={hero.cta}
              placement="service-footer"
            />
          </div>
          {service.id === 'market-research' && (
            <ul className="mt-10 space-y-3">
              {marketToolLinks[locale].map((item) => (
                <li key={item.hash}>
                  <a
                    href={item.hash}
                    className="inline-flex min-h-[44px] items-center font-sans text-base text-accent underline-offset-4 hover:underline"
                  >
                    {item.label} →
                  </a>
                </li>
              ))}
            </ul>
          )}
          {service.id === 'strategy-facilitation' && (
            <ul className="mt-10 space-y-3">
              {(
                locale === 'ru'
                  ? [
                      ['#team-alignment', 'Пример сессии · Какой проект отложить в интересах холдинга?'],
                      ['#interest-matrix', 'Матрица интересов'],
                      ['#review-dashboard', 'Контрольная встреча'],
                      ['#channel-choice', 'Выбор канала продаж'],
                    ]
                  : [
                      ['#team-alignment', 'Workshop example · Which project should the group postpone?'],
                      ['#interest-matrix', 'Stakeholder matrix'],
                      ['#review-dashboard', 'Milestone review'],
                      ['#channel-choice', 'Sales channel choice'],
                    ]
              ).map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-flex min-h-[44px] items-center font-sans text-base text-accent underline-offset-4 hover:underline"
                  >
                    {label} →
                  </a>
                </li>
              ))}
            </ul>
          )}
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
