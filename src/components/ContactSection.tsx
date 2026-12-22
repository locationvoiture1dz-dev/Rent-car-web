import { ArrowUpRight, Settings } from 'lucide-react';
import { TRANSLATIONS } from '../data/i18n';
import { Language, SocialLinks } from '../types/app';
import { buildWhatsappUrl, isSafeHttpUrl } from '../utils/helpers';
import { SocialPlatformIcon, WhatsAppIcon } from './Icons';

interface ContactSectionProps {
  siteName: string;
  language: Language;
  whatsappNumber: string;
  socialLinks: SocialLinks;
  onOpenDashboard: () => void;
}

const SOCIAL_ORDER: (keyof SocialLinks)[] = [
  'facebook',
  'instagram',
  'tiktok',
  'youtube',
  'linkedin',
  'x',
];

export function ContactSection({
  siteName,
  language,
  whatsappNumber,
  socialLinks,
  onOpenDashboard,
}: ContactSectionProps) {
  const t = TRANSLATIONS[language];
  const whatsappHref = buildWhatsappUrl(
    whatsappNumber,
    t.whatsappMessages.general(siteName)
  );

  const configuredSocials = SOCIAL_ORDER.filter((key) =>
    isSafeHttpUrl(socialLinks[key])
  );

  return (
    <section
      id="contact"
      className="border-t border-[var(--color-accent-border)] bg-[var(--color-asphalt)] text-white"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center lg:px-8">
        {/* Direct WhatsApp Block */}
        <div className="lg:col-span-7">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-asphalt-muted)] sm:text-lg">
            {t.contact.description}
          </p>
          <div className="mt-7">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex h-12 items-center gap-2.5 rounded-[var(--radius-sharp)] bg-[var(--color-whatsapp)] px-7 text-base font-bold text-white hover:bg-[var(--color-whatsapp-hover)]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>{t.contact.whatsappBtn}</span>
            </a>
          </div>
        </div>

        {/* Social Media Block */}
        <div className="rounded-[var(--radius-card)] border border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt-2)] p-6 sm:p-8 lg:col-span-5">
          <h3 className="text-lg font-extrabold text-white">
            {t.contact.socialTitle}
          </h3>

          {configuredSocials.length > 0 ? (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {configuredSocials.map((platform) => (
                <a
                  key={platform}
                  href={socialLinks[platform].trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press flex items-center justify-between gap-2 rounded-[var(--radius-sharp)] border border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt)] px-3.5 py-3 text-sm font-semibold text-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <SocialPlatformIcon platform={platform} className="h-4 w-4 shrink-0" />
                    <span className="truncate">
                      {t.dashboard.contact.socialLabels[platform]}
                    </span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : (
            <div className="mt-4">
              <div className="flex flex-wrap items-center gap-2.5 opacity-45" aria-hidden="true">
                {SOCIAL_ORDER.map((platform) => (
                  <span
                    key={platform}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt)] text-[var(--color-asphalt-muted)]"
                  >
                    <SocialPlatformIcon platform={platform} className="h-4 w-4" />
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-[var(--color-asphalt-muted)]">
                {t.contact.socialEmpty}{' '}
                {t.contact.socialConfigureHint}
              </p>
              <button
                type="button"
                onClick={onOpenDashboard}
                className="btn-press mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--color-accent)] hover:text-white cursor-pointer"
              >
                <Settings className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.openDashboard}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
