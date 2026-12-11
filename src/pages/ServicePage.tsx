import { Link, Navigate, useParams } from 'react-router-dom';
import { Seo } from '@/app/Seo';
import { getService } from '@/content/services';
import { primaryNav } from '@/content/navigation';
import { localizedTo, useLocale } from '@/i18n';
import { PageHero } from '@/components/ui/PageHero';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { BodyText, Heading } from '@/components/ui/Typography';
import { ThinLine } from '@/components/ui/ThinLine';
import { EmailCta } from '@/components/ui/EmailCta';
import { TextLink } from '@/components/ui/TextLink';
import { Button } from '@/components/ui/Button';
import { buildMailto } from '@/content/emailCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { trackEvent } from '@/lib/analytics';
import { absoluteUrl, localizedCanonical } from '@/lib/urls';

const editorialCopy = {
  ru: {
    heading: 'Отдельная услуга — редакция базы знаний через Telegram и ИИ',
    body: [
      'Собираем рабочие вопросы через Telegram и настраиваем подготовку обновлений базы с помощью ИИ. Для вашей системы определяем, какие материалы доступны редакции, кто проверяет предложенное изменение и как утверждённая версия попадает в базу. Услугу можно заказать для уже действующей базы.',
    ],
  },
  en: {
    heading: 'A separate service for Telegram and AI editorial workflows',
    body: [
      'We configure a workflow to collect work questions in Telegram and use AI to draft knowledge-base updates. Together we define which materials the workflow may access, who approves a change and how the approved version is published. You can commission this service for an existing knowledge base.',
    ],
  },
} as const;

const sampleLink = {
  ru: 'Посмотреть образец',
  en: 'View the sample',
} as const;

const modelCta = {
  ru: 'Заказать бизнес-модель по нашим данным',
  en: 'Commission a business model from your data',
} as const;

export function ServicePage() {
  const locale = useLocale();
  const { serviceId = '' } = useParams<{ serviceId: string }>();
  const service = getService(locale, serviceId);
  const nav = primaryNav[locale];
  const practicesLabel = locale === 'ru' ? 'Практики' : 'Practices';

  if (!service) {
    return <Navigate to={localizedTo('/practices/', locale)} replace />;
  }

  const editorial = editorialCopy[locale];
  const path = service.path.endsWith('/') ? service.path : `${service.path}/`;

  return (
    <>
      <Seo title={service.title} description={service.description} path={path} />
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.h1,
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
                name: service.h1,
                item: absoluteUrl(localizedCanonical(path, locale)),
              },
            ],
          },
        ]}
      />

      <PageHero title={service.h1} subtitle={service.intro}>
        <Breadcrumbs
          items={[
            { label: nav[0]?.label ?? (locale === 'ru' ? 'Главная' : 'Home'), to: '/' },
            { label: practicesLabel, to: '/practices/' },
            { label: service.h1 },
          ]}
        />
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Button
            variant="primary"
            theme="light"
            href={buildMailto(locale, service.emailKey)}
            onClick={() =>
              trackEvent('email_click', {
                service_id: service.id,
                lang: locale,
                placement: 'service-hero',
              })
            }
          >
            {service.ctaLabel}
          </Button>
          <a
            href="#example"
            className="inline-flex min-h-[44px] items-center font-sans text-[0.9375rem] font-semibold text-accent underline decoration-accent/40 underline-offset-[0.24em]"
            onClick={() =>
              trackEvent('example_open', {
                service_id: service.id,
                lang: locale,
                placement: 'service-hero-sample',
              })
            }
          >
            {sampleLink[locale]}
          </a>
        </div>
      </PageHero>

      {service.id === 'strategy-facilitation' && (
        <section id="preparation" className="border-b border-line bg-paper-surface py-10 md:py-12">
          <Container className="max-w-3xl">
            <Heading as="h2" className="text-ink">
              {locale === 'ru' ? 'Подготовка к сессии' : 'Workshop preparation'}
            </Heading>
            <BodyText className="mt-4">
              {locale === 'ru'
                ? 'До встречи фиксируем позиции участников, спорный вопрос и того, кто уполномочен принять решение. Записка к обсуждению остаётся у команды как рабочий документ.'
                : 'Before the meeting we capture participant positions, the contested question and who is authorised to decide. The brief stays with the team as a working document.'}
            </BodyText>
          </Container>
        </section>
      )}

      {service.id === 'knowledge-management' && (
        <section id="diagnostics" className="border-b border-line bg-paper-surface py-10 md:py-12">
          <Container className="max-w-3xl">
            <Heading as="h2" className="text-ink">
              {locale === 'ru' ? 'Диагностика системы знаний' : 'Knowledge-system diagnosis'}
            </Heading>
            <BodyText className="mt-4">
              {locale === 'ru'
                ? 'Два типичных повода: сотрудник не находит утверждённый ответ и работа зависит от одного эксперта. После диагностики можно заказать передачу экспертизы, обучение внутренних участников или редакцию базы.'
                : 'Two typical triggers: staff cannot find an approved answer, and work depends on one expert. After diagnosis you can commission expertise transfer, internal facilitator training or knowledge-base editorial.'}
            </BodyText>
          </Container>
        </section>
      )}

      {service.id === 'employee-onboarding' && (
        <>
          <section id="team-route" className="border-b border-line bg-paper-surface py-10 md:py-12">
            <Container className="max-w-3xl">
              <Heading as="h2" className="text-ink">
                {locale === 'ru' ? 'Маршрут команды после изменений' : 'Team route after change'}
              </Heading>
              <BodyText className="mt-4">
                {locale === 'ru'
                  ? 'Фиксируем, кому передали полномочие, и проверяем новый порядок на одном живом рабочем запросе.'
                  : 'We record who received authority and test the new order on one live work request.'}
              </BodyText>
            </Container>
          </section>
          <section id="internal-learning" className="border-b border-line bg-paper py-10 md:py-12">
            <Container className="max-w-3xl">
              <Heading as="h2" className="text-ink">
                {locale === 'ru' ? 'Внутреннее обучение' : 'Internal learning'}
              </Heading>
              <BodyText className="mt-4">
                {locale === 'ru'
                  ? 'Одно разногласие при передаче задачи превращаем в правило и способ его проверить — с вкладом внешних экспертов при необходимости.'
                  : 'One disagreement when handing over a task becomes a rule and a way to check it — with external experts when needed.'}
              </BodyText>
            </Container>
          </section>
        </>
      )}

      <section className="bg-paper py-section-y-sm md:py-section-y-md">
        <Container className="max-w-3xl">
          <div className="space-y-10">
            {service.blocks.map((block, index) => (
              <div key={block.heading}>
                {index > 0 && <ThinLine className="mb-10" />}
                <Heading as="h2" className="text-ink">
                  {block.heading}
                </Heading>
                <div className="mt-4 space-y-4">
                  {block.body.map((p) => (
                    <BodyText key={p}>{p}</BodyText>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {service.id === 'market-research' && (
            <p className="mt-10">
              <Link
                to={localizedTo('/practices/market-research/#example', locale)}
                className="font-sans text-sm font-semibold text-accent"
              >
                {modelCta[locale]} →
              </Link>
            </p>
          )}
        </Container>
      </section>

      <section id="example" className="border-y border-line bg-paper-surface py-section-y-sm md:py-section-y-md">
        <Container className="max-w-3xl">
          <p className="font-sans text-[0.8125rem] font-semibold text-accent">{service.example.label}</p>
          <Heading as="h2" className="mt-3 text-ink">
            {service.example.title}
          </Heading>
          <div className="mt-6 space-y-4">
            {service.example.body.map((p) => (
              <BodyText key={p}>{p}</BodyText>
            ))}
          </div>
          <p className="mt-6 font-sans text-sm text-ink-secondary">{service.example.note}</p>
        </Container>
      </section>

      {service.secondaryCta && (
        <section
          id={service.secondaryCta.anchor}
          className="border-b border-line bg-paper py-section-y-sm md:py-section-y-md"
        >
          <Container className="max-w-3xl">
            <Heading as="h2" className="text-ink">
              {editorial.heading}
            </Heading>
            <div className="mt-4 space-y-4">
              {editorial.body.map((p) => (
                <BodyText key={p}>{p}</BodyText>
              ))}
            </div>
            <div className="mt-8">
              <EmailCta
                context={service.secondaryCta.emailKey}
                label={service.secondaryCta.label}
                theme="light"
                placement="knowledge-editorial"
              />
            </div>
          </Container>
        </section>
      )}

      <section className="bg-paper py-section-y-sm md:py-section-y-md">
        <Container className="max-w-3xl">
          <Heading as="h2" className="text-ink">
            {locale === 'ru' ? 'Связанные материалы' : 'Related'}
          </Heading>
          <ul className="mt-6 space-y-3">
            {service.related.map((item) => (
              <li key={item.to}>
                <TextLink to={localizedTo(item.to.endsWith('/') || item.to.includes('#') ? item.to : `${item.to}/`, locale)}>
                  {item.label} →
                </TextLink>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <EmailCta
              context={service.emailKey}
              label={service.ctaLabel}
              theme="light"
              placement="service-footer"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
