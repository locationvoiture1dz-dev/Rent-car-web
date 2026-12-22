export type Language = 'ar' | 'fr';

export type VehicleCategory = 'voitures' | 'motos' | 'camions' | 'bus';

export type AppView = 'home' | 'dashboard' | 'order-success';

export interface VehicleItem {
  id: string;
  category: VehicleCategory;
  nameAr: string;
  nameFr: string;
  image: string;
  /** Null means placeholder price ("0 د.ج" / "سيتم تحديد السعر"). */
  priceDzd: number | null;
  available: boolean;
}

export interface SocialLinks {
  facebook: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  linkedin: string;
  x: string;
}

export type PdfSlotId =
  | 'termsAr'
  | 'termsFr'
  | 'termsGeneral'
  | 'contract';

export interface PdfDocumentSlot {
  id: PdfSlotId;
  url: string;
  fileName: string;
  fileDataUrl: string;
  updatedAt: string;
}

export interface IntegrationConfig {
  googleSheetUrl: string;
  googleAppsScriptUrl: string;
  lastSyncedAt: string;
}

export type BookingStatus = 'new' | 'confirmed' | 'completed' | 'cancelled';

export type SheetSendStatus = 'sent' | 'not_configured' | 'failed';

export interface BookingRecord {
  id: string;
  siteName: string;
  vehicleId: string;
  vehicleNameAr: string;
  vehicleNameFr: string;
  category: VehicleCategory;
  startDate: string;
  endDate: string;
  days: number;
  pricePerDayDzd: number | null;
  totalDzd: number | null;
  customerName: string;
  customerPhone: string;
  note: string;
  status: BookingStatus;
  sheetStatus: SheetSendStatus;
  createdAt: string;
}

export type UserRole = 'admin' | 'employee';

export interface UserAccount {
  id: string;
  username: string;
  email?: string;
  displayName: string;
  role: UserRole;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

export interface AppConfig {
  siteName: string;
  language: Language;
  whatsappNumber: string;
  socialLinks: SocialLinks;
  integrations: IntegrationConfig;
  vehicles: VehicleItem[];
  bookings: BookingRecord[];
  ownerDocuments: Record<PdfSlotId, PdfDocumentSlot>;
}

export interface SyncResult {
  status: 'idle' | 'syncing' | 'success' | 'error';
  message: string;
}
