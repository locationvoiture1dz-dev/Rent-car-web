import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { CATEGORY_ORDER } from '../data/defaults';
import { TRANSLATIONS } from '../data/i18n';
import { Language, VehicleCategory, VehicleItem } from '../types/app';
import {
  buildVehicleWhatsappMessage,
  buildWhatsappUrl,
  formatPriceDzd,
} from '../utils/helpers';
import { CategoryIcon, WhatsAppIcon } from './Icons';
import { Reveal } from './Reveal';

interface FleetSectionProps {
  siteName: string;
  language: Language;
  whatsappNumber: string;
  vehicles: VehicleItem[];
  activeFilter: VehicleCategory | 'all';
  onFilterChange: (filter: VehicleCategory | 'all') => void;
  onBookVehicle: (vehicle: VehicleItem) => void;
}

function VehicleImage({
  src,
  alt,
  category,
}: {
  src: string;
  alt: string;
  category: VehicleCategory;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[var(--color-asphalt-2)] to-[var(--color-asphalt-fallback)] p-6 text-white">
        <CategoryIcon category={category} className="h-12 w-12 text-[var(--color-accent)]" />
        <span className="text-center text-sm font-semibold text-[var(--color-asphalt-desc)]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
    />
  );
}

function VehicleCard({
  vehicle,
  siteName,
  language,
  whatsappNumber,
  layout,
  reversed,
  onBookVehicle,
}: {
  vehicle: VehicleItem;
  siteName: string;
  language: Language;
  whatsappNumber: string;
  layout: 'grid' | 'feature';
  reversed?: boolean;
  onBookVehicle: (vehicle: VehicleItem) => void;
}) {
  const t = TRANSLATIONS[language];
  const name = language === 'ar' ? vehicle.nameAr : vehicle.nameFr;
  const hasRealPrice = vehicle.priceDzd !== null && vehicle.priceDzd > 0;
  const priceText = formatPriceDzd(vehicle.priceDzd, language);
  const waHref = buildWhatsappUrl(
    whatsappNumber,
    buildVehicleWhatsappMessage(siteName, vehicle, language)
  );

  if (layout === 'feature') {
    return (
      <article className="card-kinetic group grid grid-cols-1 items-stretch overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] lg:grid-cols-12">
        <div
          className={`relative aspect-[4/3] overflow-hidden bg-[var(--color-asphalt-2)] lg:col-span-7 lg:aspect-auto lg:min-h-[350px] ${
            reversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <VehicleImage src={vehicle.image} alt={name} category={vehicle.category} />
        </div>

        <div
          className={`flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5 lg:p-10 ${
            reversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            <p className="text-sm font-semibold text-[var(--color-muted)]">
              {t.categories[vehicle.category].title}
              <span aria-hidden="true" className="mx-2">/</span>
              <span
                className={
                  vehicle.available
                    ? 'text-[var(--color-success)]'
                    : 'text-[var(--color-muted)]'
                }
              >
                {vehicle.available ? t.fleet.availableLabel : t.fleet.unavailableLabel}
              </span>
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-[var(--color-ink)] sm:text-3xl">
              {name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              {t.categories[vehicle.category].subtitle}
            </p>
          </div>

          <div className="border-t border-[var(--color-rule)] pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-extrabold text-[var(--color-accent)] tabular-nums sm:text-3xl">
                  {priceText}
                </span>
                {hasRealPrice && (
                  <span className="text-xs font-semibold text-[var(--color-muted)]">
                    {t.fleet.perDay}
                  </span>
                )}
              </div>
              {!hasRealPrice && (
                <span className="text-xs font-semibold text-[var(--color-muted)]">
                  {t.fleet.priceUnset}
                </span>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onBookVehicle(vehicle)}
                className="btn-press inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-5 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] whitespace-nowrap cursor-pointer"
              >
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                <span>{t.fleet.bookNow}</span>
              </button>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-whatsapp)] px-4 text-sm font-bold text-white hover:bg-[var(--color-whatsapp-hover)] whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t.fleet.bookWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card-kinetic group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-asphalt-2)]">
        <VehicleImage src={vehicle.image} alt={name} category={vehicle.category} />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
        <div>
          <p className="text-xs font-semibold text-[var(--color-muted)]">
            {t.categories[vehicle.category].title}
            <span aria-hidden="true" className="mx-2">/</span>
            <span
              className={
                vehicle.available
                  ? 'text-[var(--color-success)]'
                  : 'text-[var(--color-muted)]'
              }
            >
              {vehicle.available ? t.fleet.availableLabel : t.fleet.unavailableLabel}
            </span>
          </p>
          <h3 className="mt-1.5 text-xl font-extrabold text-[var(--color-ink)]">
            {name}
          </h3>
        </div>

        <div className="border-t border-[var(--color-rule)] pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold text-[var(--color-accent)] tabular-nums">
                {priceText}
              </span>
              {hasRealPrice && (
                <span className="text-xs font-semibold text-[var(--color-muted)]">
                  {t.fleet.perDay}
                </span>
              )}
            </div>
            {!hasRealPrice && (
              <span className="text-xs font-semibold text-[var(--color-muted)]">
                {t.fleet.priceUnset}
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onBookVehicle(vehicle)}
              className="btn-press inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-4 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] whitespace-nowrap cursor-pointer"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>{t.fleet.bookNow}</span>
            </button>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex h-11 items-center justify-center gap-1.5 rounded-[var(--radius-sharp)] bg-[var(--color-whatsapp)] px-3.5 text-sm font-bold text-white hover:bg-[var(--color-whatsapp-hover)] whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{t.fleet.bookWhatsapp}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function FleetSection({
  siteName,
  language,
  whatsappNumber,
  vehicles,
  activeFilter,
  onFilterChange,
  onBookVehicle,
}: FleetSectionProps) {
  const t = TRANSLATIONS[language];
  const visibleCategories =
    activeFilter === 'all' ? CATEGORY_ORDER : [activeFilter];

  return (
    <section id="fleet" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      {/* Fleet Header + Interactive Filter Tabs */}
      <div className="flex flex-col gap-6 border-b-2 border-[var(--color-accent)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            {t.fleet.sectionTitle}
          </h2>
          <p className="mt-2 text-base text-[var(--color-muted)]">
            {t.fleet.sectionDesc}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t.hero.fleetLabel}
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => onFilterChange('all')}
            className={`btn-press h-10 rounded-[var(--radius-sharp)] border px-4 text-sm font-extrabold whitespace-nowrap shrink-0 cursor-pointer ${
              activeFilter === 'all'
                ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                : 'border-[var(--color-rule)] bg-[var(--color-surface)] text-[var(--color-ink-2)] hover:border-[var(--color-accent)]'
            }`}
          >
            {t.fleet.allFilter}
          </button>

          {CATEGORY_ORDER.map((category) => {
            const active = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onFilterChange(category)}
                className={`btn-press inline-flex h-10 items-center gap-2 rounded-[var(--radius-sharp)] border px-4 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                    : 'border-[var(--color-rule)] bg-[var(--color-surface)] text-[var(--color-ink-2)] hover:border-[var(--color-accent)]'
                }`}
              >
                <CategoryIcon category={category} className="h-4 w-4" />
                <span>{t.nav.categories[category]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Separated Sections for All 4 Categories */}
      <div className="mt-12 space-y-16 sm:space-y-20">
        {visibleCategories.map((category, idx) => {
          const items = vehicles.filter((v) => v.category === category);
          const catMeta = t.categories[category];
          const sectionIndex = String(CATEGORY_ORDER.indexOf(category) + 1).padStart(
            2,
            '0'
          );

          return (
            <Reveal key={category} delayMs={idx * 50}>
              <div id={category} className="scroll-mt-24">
                <div className="mb-6 flex flex-col gap-2 border-b border-[var(--color-rule)] pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="flex items-center gap-3 text-2xl font-extrabold text-[var(--color-ink)] sm:text-3xl">
                      <span className="text-lg font-extrabold text-[var(--color-accent)] tabular-nums">
                        {sectionIndex}.
                      </span>
                      <span>{catMeta.title}</span>
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-muted)] sm:text-base">
                      {catMeta.subtitle}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-[var(--color-muted)] tabular-nums shrink-0">
                    {catMeta.countLabel(items.length)}
                  </span>
                </div>

                {items.length === 0 ? (
                  <div className="rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] px-6 py-10 text-center text-sm font-medium text-[var(--color-muted)]">
                    {t.fleet.emptyCategory}
                  </div>
                ) : items.length === 1 ? (
                  <VehicleCard
                    vehicle={items[0]}
                    siteName={siteName}
                    language={language}
                    whatsappNumber={whatsappNumber}
                    layout="feature"
                    reversed={idx % 2 === 1}
                    onBookVehicle={onBookVehicle}
                  />
                ) : (
                  <div
                    className={`grid grid-cols-1 gap-6 ${
                      items.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {items.map((vehicle) => (
                      <VehicleCard
                        key={vehicle.id}
                        vehicle={vehicle}
                        siteName={siteName}
                        language={language}
                        whatsappNumber={whatsappNumber}
                        layout="grid"
                        onBookVehicle={onBookVehicle}
                      />
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
