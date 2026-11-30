import { Navigate, useParams } from 'react-router-dom';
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

export function ServicePage() {
  const locale = useLocale();
  const { serviceId = '' } = useParams<{ serviceId: string }>();
  const service = getService(locale, serviceId);
  const nav = primaryNav[locale];
  const practicesLabel = locale === 'ru' ? 'Практики' : 'Practices';

  if (!service) {
    return <Navigate to={localizedTo('/practices', locale)} replace />;
  }

  const editorial = editorialCopy[locale];

  return (
    <>
      <Seo title={service.title} description={service.description} path={service.path} />
      <PageHero title={service.h1} subtitle={service.intro}>
        <Breadcrumbs
          items={[
            { label: nav[0]?.label ?? (locale === 'ru' ? 'Главная' : 'Home'), to: '/' },
            { label: practicesLabel, to: '/practices' },
            { label: service.h1 },
          ]}
        />
        <div className="mt-8">
          <EmailCta context={service.emailKey} label={service.ctaLabel} theme="dark" placement="service-hero" />
        </div>
      </PageHero>

      <section className="bg-ivory py-section-y-sm md:py-section-y-md">
        <Container className="max-w-3xl">
          <div className="space-y-10">
            {service.blocks.map((block, index) => (
              <div key={block.heading}>
                {index > 0 && <ThinLine className="mb-10" />}
                <Heading as="h2" className="text-graphite-deep">
                  {block.heading}
                </Heading>
                <div className="mt-4 space-y-4">
                  {block.body.map((p) => (
                    <BodyText key={p} className="text-graphite-deep/80">
                      {p}
                    </BodyText>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="example" className="bg-taupe/25 py-section-y-sm md:py-section-y-md">
        <Container className="max-w-3xl">
          <p className="font-mono text-label uppercase tracking-[0.14em] text-champagne-deep">
            {service.example.label}
          </p>
          <Heading as="h2" className="mt-4 text-graphite-deep">
            {service.example.title}
          </Heading>
          <div className="mt-6 space-y-4">
            {service.example.body.map((p) => (
              <BodyText key={p} className="text-graphite-deep/80">
                {p}
              </BodyText>
            ))}
          </div>
          <p className="mt-6 font-sans text-sm text-stone">{service.example.note}</p>
        </Container>
      </section>

      {service.secondaryCta && (
        <section id={service.secondaryCta.anchor} className="bg-graphite-deep py-section-y-sm text-ivory md:py-section-y-md">
          <Container className="max-w-3xl">
            <Heading as="h2" className="text-ivory">
              {editorial.heading}
            </Heading>
            <div className="mt-4 space-y-4">
              {editorial.body.map((p) => (
                <BodyText key={p} className="text-stone-light">
                  {p}
                </BodyText>
              ))}
            </div>
            <div className="mt-8">
              <EmailCta
                context={service.secondaryCta.emailKey}
                label={service.secondaryCta.label}
                theme="dark"
                placement="knowledge-editorial"
              />
            </div>
          </Container>
        </section>
      )}

      <section className="bg-ivory py-section-y-sm md:py-section-y-md">
        <Container className="max-w-3xl">
          <Heading as="h2" className="text-graphite-deep">
            {locale === 'ru' ? 'Связанные материалы' : 'Related'}
          </Heading>
          <ul className="mt-6 space-y-3">
            {service.related.map((item) => (
              <li key={item.to}>
                <TextLink to={localizedTo(item.to, locale)}>{item.label} →</TextLink>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <EmailCta context={service.emailKey} label={service.ctaLabel} theme="light" placement="service-footer" />
          </div>
        </Container>
      </section>
    </>
  );
}
