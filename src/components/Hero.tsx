import { ArrowDown, CalendarDays } from 'lucide-react';
import { CATEGORY_ORDER, HERO_IMAGE } from '../data/defaults';
import { TRANSLATIONS } from '../data/i18n';
import { Language, VehicleCategory } from '../types/app';
import { buildWhatsappUrl } from '../utils/helpers';
import { CategoryIcon, WhatsAppIcon } from './Icons';

interface HeroProps {
  siteName: string;
  language: Language;
  whatsappNumber: string;
  categoryCounts: Record<VehicleCategory, number>;
  onBrowseFleet: () => void;
  onQuickBook: () => void;
  onSelectCategory: (category: VehicleCategory) => void;
}

export function Hero({
  siteName,
  language,
  whatsappNumber,
  categoryCounts,
  onBrowseFleet,
  onQuickBook,
  onSelectCategory,
}: HeroProps) {
  const t = TRANSLATIONS[language];
  const whatsappHref = buildWhatsappUrl(
    whatsappNumber,
    t.whatsappMessages.general(siteName)
  );

  return (
    <section className="relative bg-[var(--color-asphalt)] text-white">
      {/* Main Hero Media Band */}
      <div className="relative flex min-h-[540px] items-end overflow-hidden lg:min-h-[610px]">
        <img
          src={HERO_IMAGE}
          alt={siteName}
          referrerPolicy="no-referrer"
          className="animate-hero-img absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* High-contrast black scrims for crisp readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--color-paper)] via-[var(--color-asphalt)]/72 to-[var(--color-asphalt)]/35"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            language === 'ar'
              ? 'bg-gradient-to-l from-[var(--color-asphalt)]/90 via-[var(--color-asphalt)]/40 to-transparent'
              : 'bg-gradient-to-r from-[var(--color-asphalt)]/90 via-[var(--color-asphalt)]/40 to-transparent'
          }`}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="animate-rise mb-3 text-base font-extrabold text-[var(--color-accent)] sm:text-lg">
              {siteName}
            </p>
            <h1 className="animate-rise-delay-1 text-balance text-3xl font-extrabold leading-[1.16] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              {t.hero.headline}
            </h1>
            <p className="animate-rise-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-asphalt-desc)] sm:text-lg">
              {t.hero.description}
            </p>

            <div className="animate-rise-delay-2 mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onQuickBook}
                className="btn-press inline-flex h-12 items-center gap-2.5 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-6 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] sm:text-base whitespace-nowrap cursor-pointer"
              >
                <CalendarDays className="h-5 w-5" aria-hidden="true" />
                <span>{t.fleet.bookNow}</span>
              </button>

              <button
                type="button"
                onClick={onBrowseFleet}
                className="btn-press inline-flex h-12 items-center gap-2 rounded-[var(--radius-sharp)] border border-[var(--color-accent-border)] bg-[var(--color-asphalt-2)]/90 px-5 text-sm font-bold text-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] sm:text-base whitespace-nowrap cursor-pointer"
              >
                <span>{t.hero.browseCta}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex h-12 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-whatsapp)] px-5 text-sm font-bold text-white hover:bg-[var(--color-whatsapp-hover)] sm:text-base whitespace-nowrap"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>{t.hero.whatsappCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Yellow Signal Line */}
      <div className="signal-line h-[3px] w-full" aria-hidden="true" />

      {/* 4-Category Quick Jump Strip */}
      <div className="border-b border-[var(--color-asphalt-rule)] bg-[var(--color-surface)]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 divide-x rtl:divide-x-reverse divide-[var(--color-rule)]">
          {CATEGORY_ORDER.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className="btn-press group flex items-center justify-between gap-3 px-4 py-5 text-start hover:bg-[var(--color-asphalt-hover)] sm:px-6 cursor-pointer"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt)] text-[var(--color-accent)] transition-transform duration-200 group-hover:scale-105 group-hover:border-[var(--color-accent)]">
                  <CategoryIcon category={category} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold text-[var(--color-ink)] group-hover:text-[var(--color-accent)] sm:text-base">
                    {t.categories[category].title}
                  </p>
                  <p className="text-xs text-[var(--color-muted)] tabular-nums">
                    {t.categories[category].countLabel(categoryCounts[category])}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
