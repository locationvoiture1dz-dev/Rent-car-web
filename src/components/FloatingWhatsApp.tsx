import { TRANSLATIONS } from '../data/i18n';
import { Language } from '../types/app';
import { buildWhatsappUrl } from '../utils/helpers';
import { WhatsAppIcon } from './Icons';

interface FloatingWhatsAppProps {
  siteName: string;
  language: Language;
  whatsappNumber: string;
}

export function FloatingWhatsApp({
  siteName,
  language,
  whatsappNumber,
}: FloatingWhatsAppProps) {
  const t = TRANSLATIONS[language];
  const href = buildWhatsappUrl(
    whatsappNumber,
    t.whatsappMessages.general(siteName)
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWhatsapp.ariaLabel}
      className="btn-press fixed bottom-5 end-5 z-50 inline-flex h-14 items-center gap-2.5 rounded-full bg-[var(--color-whatsapp)] px-4 text-white shadow-lg hover:bg-[var(--color-whatsapp-hover)] sm:px-5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-bold sm:inline whitespace-nowrap">
        {t.floatingWhatsapp.label}
      </span>
    </a>
  );
}
