import {Examples} from '@/Examples';
import { Link } from 'react-router-dom';
import { homeServiceLinks } from '@/content/homeExtras';
import { servicePath } from '@/content/services';
import { useLocale, localizedTo } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading } from '@/components/ui/Typography';
import { StrategyDashboard } from '@/components/sections/StrategyDashboard';
export function FeaturedFormats() {
  const locale = useLocale();
  const services = homeServiceLinks[locale];

  return (
    <>
      <Section id="directions" theme="light" className="!pt-6 md:!pt-8">
        <div className="mx-auto grid max-w-[1080px] items-start gap-10 max-[1080px]:flex max-[1080px]:flex-col-reverse lg:grid-cols-[480px_minmax(0,554px)] lg:gap-[46px]">
          <div>
            <Heading as="h2" className="max-w-[14ch] text-ink">
              {services.headline}
            </Heading>
            <ul className="mt-6 list-none">
              {services.items.map((item) => (
                <li key={item.id} className="border-b border-line">
                  <Link
                    to={localizedTo(servicePath(item.id), locale)}
                    className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-[1.125rem] text-ink no-underline transition-colors duration-hover hover:text-accent"
                  >
                    <span className="font-display text-[1.3rem] font-medium leading-tight md:text-[1.85rem]">
                      {item.label}
                    </span>
                    <span className="row-span-2 self-center text-xl text-accent" aria-hidden="true">
                      →
                    </span>
                    <span className="font-sans text-[0.9375rem] text-ink-secondary md:text-base">
                      {item.outcome}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-sans text-sm text-ink-secondary">
              <Link
                to={localizedTo(services.editorialTo, locale)}
                className="font-semibold text-accent underline-offset-2 hover:underline"
              >
                {services.editorialNote}
              </Link>
            </p>
          </div>
          <StrategyDashboard />
        </div>
      </Section>

      <Examples />
    </>
  );
}
