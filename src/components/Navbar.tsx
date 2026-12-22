import { useState } from 'react';
import { Globe, LayoutDashboard, Menu, X } from 'lucide-react';
import { CATEGORY_ORDER } from '../data/defaults';
import { TRANSLATIONS } from '../data/i18n';
import { Language, VehicleCategory } from '../types/app';

interface NavbarProps {
  siteName: string;
  language: Language;
  onToggleLanguage: () => void;
  onNavigateCategory: (category: VehicleCategory) => void;
  onOpenDashboard: () => void;
  onGoHome: () => void;
}

export function Navbar({
  siteName,
  language,
  onToggleLanguage,
  onNavigateCategory,
  onOpenDashboard,
  onGoHome,
}: NavbarProps) {
  const t = TRANSLATIONS[language];
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCategoryClick = (category: VehicleCategory) => {
    setMobileOpen(false);
    onNavigateCategory(category);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt)]/95 backdrop-blur-md text-[var(--color-asphalt-ink)]">
      <a
        href="#fleet"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:start-2 focus:z-50 focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-white"
      >
        {t.nav.skipToContent}
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Dynamic Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onGoHome();
          }}
          className="btn-press flex min-w-0 shrink-0 items-center gap-2.5 text-start cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 shrink-0 bg-[var(--color-accent)]"
          />
          <span className="max-w-[190px] truncate text-lg font-extrabold tracking-tight text-white sm:max-w-[260px] sm:text-xl whitespace-nowrap">
            {siteName}
          </span>
        </button>

        {/* Zone 2: 4 Quick Category Links (Desktop) */}
        <nav
          aria-label={t.hero.fleetLabel}
          className="hidden lg:flex items-center gap-7"
        >
          {CATEGORY_ORDER.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryClick(category)}
              className="btn-press relative py-1 text-sm font-semibold text-[var(--color-asphalt-muted)] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.categories[category]}
            </button>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Dashboard CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={
              language === 'ar' ? 'Passer au français' : 'التبديل إلى العربية'
            }
            className="btn-press inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-sharp)] border border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt-2)] px-3 text-xs font-bold text-white hover:border-[var(--color-asphalt-muted)] sm:px-3.5 sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
            <span>{t.langSwitchLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenDashboard();
            }}
            className="btn-press hidden sm:inline-flex h-10 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-4 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.dashboard}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="btn-press inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt-2)] text-white lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="animate-panel border-t border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt)] px-4 py-4 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1">
            {CATEGORY_ORDER.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryClick(category)}
                className="btn-press flex h-11 items-center justify-between border-b border-[var(--color-asphalt-rule)]/70 px-2 text-start text-sm font-semibold text-white hover:text-[var(--color-accent)] cursor-pointer"
              >
                <span>{t.nav.categories[category]}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDashboard();
              }}
              className="btn-press mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-4 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
            >
              <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.dashboard}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
