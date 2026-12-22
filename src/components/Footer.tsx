import { LayoutDashboard } from 'lucide-react';
import { CATEGORY_ORDER } from '../data/defaults';
import { TRANSLATIONS } from '../data/i18n';
import { Language, SocialLinks, VehicleCategory } from '../types/app';
import { isSafeHttpUrl } from '../utils/helpers';
import { SocialPlatformIcon } from './Icons';

interface FooterProps {
  siteName: string;
  language: Language;
  socialLinks: SocialLinks;
  onNavigateCategory: (category: VehicleCategory) => void;
  onOpenDashboard: () => void;
  onGoHome: () => void;
}

const SOCIAL_KEYS: (keyof SocialLinks)[] = [
  'facebook',
  'instagram',
  'tiktok',
  'youtube',
  'linkedin',
  'x',
];

export function Footer({
  siteName,
  language,
  socialLinks,
  onNavigateCategory,
  onOpenDashboard,
  onGoHome,
}: FooterProps) {
  const t = TRANSLATIONS[language];
  const configuredSocials = SOCIAL_KEYS.filter((key) =>
    isSafeHttpUrl(socialLinks[key])
  );

  return (
    <footer className="border-t border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt-deep)] text-[var(--color-asphalt-muted)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Dynamic Brand */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={onGoHome}
              className="btn-press inline-flex items-center gap-2.5 text-start cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 bg-[var(--color-accent)]"
              />
              <span className="text-xl font-extrabold text-white">{siteName}</span>
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--color-asphalt-muted)]">
              {t.seo.description(siteName)}
            </p>
          </div>

          {/* Categories */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white">
              {t.footer.categoriesTitle}
            </h3>
            <ul className="mt-3 space-y-2">
              {CATEGORY_ORDER.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onNavigateCategory(category)}
                    className="btn-press text-sm text-[var(--color-asphalt-muted)] hover:text-white cursor-pointer"
                  >
                    {t.nav.categories[category]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Dashboard Link */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white">
              {t.footer.socialTitle}
            </h3>
            {configuredSocials.length > 0 ? (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {configuredSocials.map((platform) => (
                  <a
                    key={platform}
                    href={socialLinks[platform].trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.dashboard.contact.socialLabels[platform]}
                    className="btn-press inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt)] text-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    <SocialPlatformIcon platform={platform} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-[var(--color-asphalt-muted)]">
                {t.footer.socialNone}
              </p>
            )}

            <button
              type="button"
              onClick={onOpenDashboard}
              className="btn-press mt-6 inline-flex h-10 items-center gap-2 rounded-[var(--radius-sharp)] border border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt-2)] px-4 text-sm font-bold text-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] cursor-pointer"
            >
              <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
              <span>{t.footer.dashboardLink}</span>
            </button>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-asphalt-rule)] pt-6 text-xs text-[var(--color-asphalt-muted)]">
          {t.footer.rights(siteName)}
        </div>
      </div>
    </footer>
  );
}
