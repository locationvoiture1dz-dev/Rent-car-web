import { Language, VehicleItem } from '../types/app';
import { TRANSLATIONS } from '../data/i18n';

/** Strip non-digits for clean wa.me links. */
export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

/** Validate safe web URLs (prevents javascript: and malformed links). */
export function isSafeHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/** Format vehicle price in Algerian Dinar (د.ج) cleanly without inventing values. */
export function formatPriceDzd(
  priceDzd: number | null,
  language: Language
): string {
  const t = TRANSLATIONS[language].fleet;
  if (priceDzd === null || Number.isNaN(priceDzd) || priceDzd <= 0) {
    return `0 ${t.priceSuffix}`;
  }
  const formatted = new Intl.NumberFormat(language === 'ar' ? 'fr-DZ' : 'fr-FR', {
    maximumFractionDigits: 0,
  }).format(priceDzd);
  return `${formatted} ${t.priceSuffix}`;
}

export function buildWhatsappUrl(
  rawNumber: string,
  message: string
): string {
  const digits = sanitizePhoneDigits(rawNumber);
  const encoded = encodeURIComponent(message);
  if (!digits) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildVehicleWhatsappMessage(
  siteName: string,
  vehicle: VehicleItem,
  language: Language
): string {
  const t = TRANSLATIONS[language];
  const vehicleName = language === 'ar' ? vehicle.nameAr : vehicle.nameFr;
  const priceLabel =
    vehicle.priceDzd && vehicle.priceDzd > 0
      ? formatPriceDzd(vehicle.priceDzd, language)
      : `0 ${t.fleet.priceSuffix} (${t.fleet.priceUnset})`;
  return t.whatsappMessages.booking(siteName, vehicleName, priceLabel);
}

/** Sync <title>, Open Graph, Twitter Card, lang/dir, and JSON-LD dynamically. */
export function syncDocumentMeta(siteName: string, language: Language): void {
  const cleanName = siteName.trim() || 'location voiture';
  const seo = TRANSLATIONS[language].seo;
  const title = seo.title(cleanName);
  const description = seo.description(cleanName);

  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[property="og:site_name"]', cleanName);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  const ldScript = document.getElementById('ld-json-brand');
  if (ldScript) {
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'AutoRental',
      name: cleanName,
      description,
      currenciesAccepted: 'DZD',
    });
  }
}
