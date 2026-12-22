import { DEFAULT_CONFIG, PDF_SLOT_IDS, STORAGE_KEY } from '../data/defaults';
import { AppConfig, PdfDocumentSlot, PdfSlotId } from '../types/app';

export function loadConfig(): AppConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<AppConfig>;

    const ownerDocuments = { ...DEFAULT_CONFIG.ownerDocuments };
    if (parsed.ownerDocuments) {
      for (const id of PDF_SLOT_IDS) {
        const incoming = parsed.ownerDocuments[id as PdfSlotId] as
          | Partial<PdfDocumentSlot>
          | undefined;
        if (incoming) {
          ownerDocuments[id] = {
            id,
            url: typeof incoming.url === 'string' ? incoming.url : '',
            fileName: typeof incoming.fileName === 'string' ? incoming.fileName : '',
            fileDataUrl:
              typeof incoming.fileDataUrl === 'string' ? incoming.fileDataUrl : '',
            updatedAt: typeof incoming.updatedAt === 'string' ? incoming.updatedAt : '',
          };
        }
      }
    }

    return {
      siteName:
        typeof parsed.siteName === 'string' && parsed.siteName.trim()
          ? parsed.siteName
          : DEFAULT_CONFIG.siteName,
      language: parsed.language === 'fr' ? 'fr' : 'ar',
      whatsappNumber:
        typeof parsed.whatsappNumber === 'string' ? parsed.whatsappNumber : '',
      socialLinks: {
        ...DEFAULT_CONFIG.socialLinks,
        ...(parsed.socialLinks ?? {}),
      },
      integrations: {
        ...DEFAULT_CONFIG.integrations,
        ...(parsed.integrations ?? {}),
      },
      vehicles:
        Array.isArray(parsed.vehicles) && parsed.vehicles.length > 0
          ? parsed.vehicles
          : DEFAULT_CONFIG.vehicles,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      ownerDocuments,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveConfig(config: AppConfig): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    return true;
  } catch {
    return false;
  }
}

export function clearConfig(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}
