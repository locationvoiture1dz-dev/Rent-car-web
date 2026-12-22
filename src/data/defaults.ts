import { AppConfig, PdfDocumentSlot, PdfSlotId, VehicleCategory, VehicleItem } from '../types/app';

export const STORAGE_KEY = 'location_voiture_app_config_v1';
export const USERS_STORAGE_KEY = 'location_voiture_users_v2';
export const USERS_LEGACY_STORAGE_KEY = 'location_voiture_users_v1';
export const DEFAULT_OWNER_EMAIL = 'locationvoiture1dz@gmail.com';

export const HERO_IMAGE = '/src/assets/images/hero_mobility_fleet_1797959077002.jpg';

export const CATEGORY_IMAGES: Record<VehicleCategory, string> = {
  voitures: '/src/assets/images/category_car_sedan_1797959077234.jpg',
  motos: '/src/assets/images/category_motorcycle_urban_1797959077090.jpg',
  camions: '/src/assets/images/category_truck_cargo_1797959078738.jpg',
  bus: '/src/assets/images/category_bus_coach_1797959078967.jpg',
};

export const CATEGORY_ORDER: VehicleCategory[] = [
  'voitures',
  'motos',
  'camions',
  'bus',
];

export const DEFAULT_VEHICLES: VehicleItem[] = [
  {
    id: 'car-compact-01',
    category: 'voitures',
    nameAr: 'سيارة مدينة (نموذج)',
    nameFr: 'Citadine (Modèle)',
    image: '/src/assets/images/category_car_compact_1797959076952.jpg',
    priceDzd: null,
    available: true,
  },
  {
    id: 'car-sedan-02',
    category: 'voitures',
    nameAr: 'سيارة سيدان (نموذج)',
    nameFr: 'Berline (Modèle)',
    image: '/src/assets/images/category_car_sedan_1797959077234.jpg',
    priceDzd: null,
    available: true,
  },
  {
    id: 'moto-urban-01',
    category: 'motos',
    nameAr: 'دراجة حضرية (نموذج)',
    nameFr: 'Moto urbaine (Modèle)',
    image: '/src/assets/images/category_motorcycle_urban_1797959077090.jpg',
    priceDzd: null,
    available: true,
  },
  {
    id: 'truck-cargo-01',
    category: 'camions',
    nameAr: 'شاحنة نقل (نموذج)',
    nameFr: 'Camion utilitaire (Modèle)',
    image: '/src/assets/images/category_truck_cargo_1797959078738.jpg',
    priceDzd: null,
    available: true,
  },
  {
    id: 'bus-coach-01',
    category: 'bus',
    nameAr: 'حافلة ركاب (نموذج)',
    nameFr: 'Autocar / Bus (Modèle)',
    image: '/src/assets/images/category_bus_coach_1797959078967.jpg',
    priceDzd: null,
    available: true,
  },
];

function emptyPdfSlot(id: PdfSlotId): PdfDocumentSlot {
  return {
    id,
    url: '',
    fileName: '',
    fileDataUrl: '',
    updatedAt: '',
  };
}

export const PDF_SLOT_IDS: PdfSlotId[] = [
  'termsAr',
  'termsFr',
  'termsGeneral',
  'contract',
];

export const DEFAULT_CONFIG: AppConfig = {
  siteName: 'location voiture',
  language: 'ar',
  whatsappNumber: '',
  socialLinks: {
    facebook: '',
    instagram: '',
    tiktok: '',
    youtube: '',
    linkedin: '',
    x: '',
  },
  integrations: {
    googleSheetUrl: '',
    googleAppsScriptUrl: '',
    lastSyncedAt: '',
  },
  vehicles: DEFAULT_VEHICLES,
  bookings: [],
  ownerDocuments: {
    termsAr: emptyPdfSlot('termsAr'),
    termsFr: emptyPdfSlot('termsFr'),
    termsGeneral: emptyPdfSlot('termsGeneral'),
    contract: emptyPdfSlot('contract'),
  },
};
