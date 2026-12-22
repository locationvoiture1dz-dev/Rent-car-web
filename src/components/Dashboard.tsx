import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  Car,
  FileSpreadsheet,
  FileText,
  Globe,
  LogOut,
  MessageCircle,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { CATEGORY_IMAGES, CATEGORY_ORDER, DEFAULT_VEHICLES } from '../data/defaults';
import { TRANSLATIONS } from '../data/i18n';
import {
  AppConfig,
  BookingStatus,
  IntegrationConfig,
  PdfDocumentSlot,
  PdfSlotId,
  SocialLinks,
  UserAccount,
  VehicleCategory,
  VehicleItem,
} from '../types/app';
import { buildWhatsappUrl, isSafeHttpUrl } from '../utils/helpers';
import { BookingsTab } from './dashboard/BookingsTab';
import { DocumentsTab } from './dashboard/DocumentsTab';
import { SheetsTab } from './dashboard/SheetsTab';
import { UsersTab } from './dashboard/UsersTab';

type DashboardTab =
  | 'bookings'
  | 'brand'
  | 'contact'
  | 'fleet'
  | 'sheets'
  | 'users'
  | 'documents';

interface DashboardProps {
  config: AppConfig;
  users: UserAccount[];
  currentUser: UserAccount;
  onBackToSite: () => void;
  onLogout: () => void;
  onToggleLanguage: () => void;
  onUpdateSiteName: (name: string) => void;
  onUpdateContact: (whatsappNumber: string, socialLinks: SocialLinks) => void;
  onUpdateVehicles: (vehicles: VehicleItem[]) => void;
  onUpdateBookingStatus: (id: string, status: BookingStatus) => void;
  onDeleteBooking: (id: string) => void;
  onUpdateIntegrations: (integrations: IntegrationConfig) => void;
  onUpdateDocuments: (documents: Record<PdfSlotId, PdfDocumentSlot>) => void;
  onUsersChange: (next: UserAccount[], message: string) => void;
  onResetDefaults: () => void;
}

const SOCIAL_FIELDS: (keyof SocialLinks)[] = [
  'facebook',
  'instagram',
  'tiktok',
  'youtube',
  'linkedin',
  'x',
];

export function Dashboard({
  config,
  users,
  currentUser,
  onBackToSite,
  onLogout,
  onToggleLanguage,
  onUpdateSiteName,
  onUpdateContact,
  onUpdateVehicles,
  onUpdateBookingStatus,
  onDeleteBooking,
  onUpdateIntegrations,
  onUpdateDocuments,
  onUsersChange,
  onResetDefaults,
}: DashboardProps) {
  const { language } = config;
  const t = TRANSLATIONS[language];
  const d = t.dashboard;
  const isAdmin = currentUser.role === 'admin';

  const [activeTab, setActiveTab] = useState<DashboardTab>('bookings');
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);

  // Brand draft
  const [siteNameDraft, setSiteNameDraft] = useState(config.siteName);
  const [brandError, setBrandError] = useState('');

  // Contact draft
  const [whatsappDraft, setWhatsappDraft] = useState(config.whatsappNumber);
  const [socialDraft, setSocialDraft] = useState<SocialLinks>(config.socialLinks);
  const [socialErrors, setSocialErrors] = useState<
    Partial<Record<keyof SocialLinks, string>>
  >({});

  // Fleet draft
  const [vehiclesDraft, setVehiclesDraft] = useState<VehicleItem[]>(config.vehicles);

  const BackIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  const handleSaveBrand = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = siteNameDraft.trim();
    if (!trimmed) {
      setBrandError(d.brand.siteNameRequired);
      return;
    }
    setBrandError('');
    onUpdateSiteName(trimmed);
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof SocialLinks, string>> = {};
    for (const key of SOCIAL_FIELDS) {
      const val = socialDraft[key].trim();
      if (val && !isSafeHttpUrl(val)) {
        nextErrors[key] = d.contact.invalidUrl;
      }
    }
    if (Object.keys(nextErrors).length > 0) {
      setSocialErrors(nextErrors);
      return;
    }
    setSocialErrors({});
    onUpdateContact(whatsappDraft.trim(), {
      facebook: socialDraft.facebook.trim(),
      instagram: socialDraft.instagram.trim(),
      tiktok: socialDraft.tiktok.trim(),
      youtube: socialDraft.youtube.trim(),
      linkedin: socialDraft.linkedin.trim(),
      x: socialDraft.x.trim(),
    });
  };

  const handleAddVehicle = () => {
    const newItem: VehicleItem = {
      id: `vehicle-${Date.now()}`,
      category: 'voitures',
      nameAr: d.fleet.defaultNewAr,
      nameFr: d.fleet.defaultNewFr,
      image: CATEGORY_IMAGES.voitures,
      priceDzd: null,
      available: true,
    };
    setVehiclesDraft((prev) => [newItem, ...prev]);
  };

  const handleVehicleField = <K extends keyof VehicleItem>(
    id: string,
    field: K,
    value: VehicleItem[K]
  ) => {
    setVehiclesDraft((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (field === 'category') {
          const cat = value as VehicleCategory;
          const isDefaultImg = Object.values(CATEGORY_IMAGES).includes(item.image);
          return {
            ...item,
            category: cat,
            image: isDefaultImg ? CATEGORY_IMAGES[cat] : item.image,
          };
        }
        return { ...item, [field]: value };
      })
    );
  };

  const handleRemoveVehicle = (id: string) => {
    setVehiclesDraft((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSaveFleet = () => {
    onUpdateVehicles(vehiclesDraft);
  };

  const handleConfirmReset = () => {
    onResetDefaults();
    setSiteNameDraft('location voiture');
    setWhatsappDraft('');
    setSocialDraft({
      facebook: '',
      instagram: '',
      tiktok: '',
      youtube: '',
      linkedin: '',
      x: '',
    });
    setVehiclesDraft(DEFAULT_VEHICLES);
    setResetVersion((v) => v + 1);
    setConfirmReset(false);
  };

  const allTabs: {
    id: DashboardTab;
    label: string;
    icon: React.ReactNode;
    adminOnly?: boolean;
  }[] = [
    {
      id: 'bookings',
      label: `${d.tabs.bookings} (${config.bookings.length})`,
      icon: <CalendarDays className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'fleet',
      label: d.tabs.fleet,
      icon: <Car className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'brand',
      label: d.tabs.brand,
      icon: <Building2 className="h-4 w-4" aria-hidden="true" />,
      adminOnly: true,
    },
    {
      id: 'contact',
      label: d.tabs.contact,
      icon: <MessageCircle className="h-4 w-4" aria-hidden="true" />,
      adminOnly: true,
    },
    {
      id: 'sheets',
      label: d.tabs.sheets,
      icon: <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />,
      adminOnly: true,
    },
    {
      id: 'users',
      label: d.tabs.users,
      icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'documents',
      label: d.tabs.documents,
      icon: <FileText className="h-4 w-4" aria-hidden="true" />,
      adminOnly: true,
    },
  ];

  const tabs = allTabs.filter((tab) => isAdmin || !tab.adminOnly);

  const livePreviewName = siteNameDraft.trim() || config.siteName;
  const previewWaUrl = buildWhatsappUrl(
    whatsappDraft,
    t.whatsappMessages.general(livePreviewName)
  );

  return (
    <div className="min-h-screen bg-[var(--color-paper)] pb-24 text-[var(--color-ink)]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt)] text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="btn-press inline-flex h-10 shrink-0 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-3.5 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] whitespace-nowrap cursor-pointer sm:px-4"
            >
              <BackIcon className="h-4 w-4" aria-hidden="true" />
              <span>{d.backToSite}</span>
            </button>

            <div className="hidden min-w-0 md:block">
              <p className="truncate text-sm font-bold text-white">
                {config.siteName}: {d.title}
              </p>
              <p className="truncate text-xs text-[var(--color-muted)]">
                {d.signedInAs} {currentUser.displayName} (
                {isAdmin ? d.roleAdmin : d.roleEmployee})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="btn-press inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-sharp)] border border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt-2)] px-3 text-xs font-bold text-white hover:border-[var(--color-accent)] sm:text-sm whitespace-nowrap cursor-pointer"
            >
              <Globe className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              <span>{t.langSwitchLabel}</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="btn-press inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-sharp)] border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-3 text-xs font-bold text-[var(--color-danger)] hover:opacity-90 sm:text-sm whitespace-nowrap cursor-pointer"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{d.logoutBtn}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Heading + Reset */}
        <div className="flex flex-col gap-4 border-b-2 border-[var(--color-accent)] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
              {d.title}
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-[var(--color-muted)] sm:text-base">
              {d.subtitle}
            </p>
            <p className="mt-2 text-xs font-semibold text-[var(--color-ink-2)]">
              {d.privateNotice}
            </p>
          </div>

          {isAdmin && (
            <div className="flex shrink-0 items-center gap-2">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="btn-press inline-flex h-10 items-center gap-2 rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-surface)] px-4 text-xs font-bold text-[var(--color-ink-2)] hover:border-[var(--color-danger)] hover:text-[var(--color-danger)] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{d.resetBtn}</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="btn-press inline-flex h-10 items-center rounded-[var(--radius-sharp)] bg-[var(--color-danger)] px-4 text-xs font-bold text-[var(--color-asphalt)] cursor-pointer"
                  >
                    {d.resetConfirm}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="btn-press inline-flex h-10 items-center rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 text-xs font-bold text-[var(--color-ink-2)] cursor-pointer"
                  >
                    {d.resetCancel}
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label={d.title}
          className="mt-6 flex flex-wrap gap-2 border-b border-[var(--color-rule)] pb-4"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`btn-press inline-flex h-11 items-center gap-2 rounded-[var(--radius-sharp)] border px-4 text-sm font-bold whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                    : 'border-[var(--color-rule)] bg-[var(--color-surface)] text-[var(--color-ink-2)] hover:border-[var(--color-accent)]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <div className="mt-8">
          {activeTab === 'bookings' && (
            <BookingsTab
              language={language}
              siteName={config.siteName}
              bookings={config.bookings}
              onUpdateStatus={onUpdateBookingStatus}
              onDeleteBooking={onDeleteBooking}
            />
          )}

          {activeTab === 'brand' && isAdmin && (
            <form onSubmit={handleSaveBrand} className="animate-panel space-y-6">
              <div className="border-b border-[var(--color-rule)] pb-5">
                <h2 className="text-xl font-extrabold text-[var(--color-ink)] sm:text-2xl">
                  {d.brand.heading}
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-[var(--color-muted)]">
                  {d.brand.desc}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 lg:col-span-6">
                  <label
                    htmlFor="site-name-input"
                    className="block text-sm font-bold text-[var(--color-ink)]"
                  >
                    {d.brand.siteNameLabel}
                  </label>
                  <input
                    id="site-name-input"
                    type="text"
                    value={siteNameDraft}
                    onChange={(e) => {
                      setBrandError('');
                      setSiteNameDraft(e.target.value);
                    }}
                    placeholder={d.brand.siteNamePlaceholder}
                    className="mt-2 h-12 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-4 text-base font-bold text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
                  />
                  {brandError && (
                    <p className="mt-2 text-xs font-semibold text-[var(--color-danger)]">
                      {brandError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-press mt-6 inline-flex h-11 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-6 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
                  >
                    <Save className="h-4 w-4" aria-hidden="true" />
                    <span>{d.brand.saveBtn}</span>
                  </button>
                </div>

                {/* Live Preview */}
                <div className="space-y-4 rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 lg:col-span-6">
                  <h3 className="text-base font-extrabold text-[var(--color-ink)]">
                    {d.brand.previewTitle}
                  </h3>

                  <dl className="divide-y divide-[var(--color-rule)] text-sm">
                    <div className="py-3">
                      <dt className="text-xs font-semibold text-[var(--color-muted)]">
                        {d.brand.previewNav}
                      </dt>
                      <dd className="mt-1 font-extrabold text-[var(--color-accent)]">
                        {livePreviewName}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs font-semibold text-[var(--color-muted)]">
                        {d.brand.previewTab}
                      </dt>
                      <dd className="mt-1 font-medium text-[var(--color-ink-2)]">
                        {t.seo.title(livePreviewName)}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs font-semibold text-[var(--color-muted)]">
                        {d.brand.previewOg}
                      </dt>
                      <dd className="mt-1 font-medium text-[var(--color-ink-2)]">
                        {t.seo.title(livePreviewName)}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs font-semibold text-[var(--color-muted)]">
                        {d.brand.previewWhatsapp}
                      </dt>
                      <dd className="mt-1 font-medium text-[var(--color-ink-2)]">
                        {t.whatsappMessages.general(livePreviewName)}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </form>
          )}

          {activeTab === 'contact' && isAdmin && (
            <form onSubmit={handleSaveContact} className="animate-panel space-y-6">
              <div className="border-b border-[var(--color-rule)] pb-5">
                <h2 className="text-xl font-extrabold text-[var(--color-ink)] sm:text-2xl">
                  {d.contact.heading}
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-[var(--color-muted)]">
                  {d.contact.desc}
                </p>
              </div>

              <div className="rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
                <label
                  htmlFor="whatsapp-number"
                  className="block text-sm font-bold text-[var(--color-ink)]"
                >
                  {d.contact.whatsappLabel}
                </label>
                <input
                  id="whatsapp-number"
                  type="tel"
                  dir="ltr"
                  value={whatsappDraft}
                  onChange={(e) => setWhatsappDraft(e.target.value)}
                  placeholder={d.contact.whatsappPlaceholder}
                  className="mt-2 h-11 w-full max-w-md rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3.5 text-sm font-semibold text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 tabular-nums focus:border-[var(--color-accent)] focus:outline-none"
                />
                <p className="mt-2 text-xs text-[var(--color-muted)]">
                  {whatsappDraft.trim()
                    ? `${d.contact.whatsappPreview}: ${previewWaUrl}`
                    : d.contact.whatsappUnsetNote}
                </p>
              </div>

              <div className="rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
                <h3 className="text-lg font-extrabold text-[var(--color-ink)]">
                  {d.contact.socialsHeading}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  {d.contact.socialsDesc}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {SOCIAL_FIELDS.map((key) => (
                    <div key={key}>
                      <label
                        htmlFor={`social-${key}`}
                        className="block text-xs font-bold text-[var(--color-ink-2)]"
                      >
                        {d.contact.socialLabels[key]}
                      </label>
                      <input
                        id={`social-${key}`}
                        type="url"
                        dir="ltr"
                        value={socialDraft[key]}
                        onChange={(e) => {
                          setSocialErrors((prev) => ({ ...prev, [key]: '' }));
                          setSocialDraft((prev) => ({
                            ...prev,
                            [key]: e.target.value,
                          }));
                        }}
                        placeholder="https://..."
                        className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
                      />
                      {socialErrors[key] && (
                        <p className="mt-1 text-xs font-semibold text-[var(--color-danger)]">
                          {socialErrors[key]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-[var(--color-rule)] pt-5">
                  <button
                    type="submit"
                    className="btn-press inline-flex h-11 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-6 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
                  >
                    <Save className="h-4 w-4" aria-hidden="true" />
                    <span>{d.contact.saveBtn}</span>
                  </button>
                </div>
              </div>
            </form>
          )}

          {activeTab === 'fleet' && (
            <div className="animate-panel space-y-6">
              <div className="flex flex-col gap-4 border-b border-[var(--color-rule)] pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-[var(--color-ink)] sm:text-2xl">
                    {d.fleet.heading}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm text-[var(--color-muted)]">
                    {d.fleet.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAddVehicle}
                  className="btn-press inline-flex h-10 shrink-0 items-center gap-2 rounded-[var(--radius-sharp)] border border-[var(--color-accent-border)] bg-[var(--color-accent-soft)] px-4 text-sm font-bold text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)] cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>{d.fleet.addBtn}</span>
                </button>
              </div>

              {vehiclesDraft.length === 0 ? (
                <div className="rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-8 text-center text-sm text-[var(--color-muted)]">
                  {d.fleet.emptyNote}
                </div>
              ) : (
                <div className="space-y-4">
                  {vehiclesDraft.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-5"
                    >
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                        <div className="md:col-span-3">
                          <label className="block text-xs font-bold text-[var(--color-ink-2)]">
                            {d.fleet.nameArLabel}
                          </label>
                          <input
                            type="text"
                            value={item.nameAr}
                            onChange={(e) =>
                              handleVehicleField(item.id, 'nameAr', e.target.value)
                            }
                            className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
                          />
                        </div>

                        <div className="md:col-span-3">
                          <label className="block text-xs font-bold text-[var(--color-ink-2)]">
                            {d.fleet.nameFrLabel}
                          </label>
                          <input
                            type="text"
                            dir="ltr"
                            value={item.nameFr}
                            onChange={(e) =>
                              handleVehicleField(item.id, 'nameFr', e.target.value)
                            }
                            className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-xs font-bold text-[var(--color-ink-2)]">
                            {d.fleet.categoryLabel}
                          </label>
                          <select
                            value={item.category}
                            onChange={(e) =>
                              handleVehicleField(
                                item.id,
                                'category',
                                e.target.value as VehicleCategory
                              )
                            }
                            className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-2.5 text-sm font-semibold text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
                          >
                            {CATEGORY_ORDER.map((cat) => (
                              <option key={cat} value={cat}>
                                {t.nav.categories[cat]}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-xs font-bold text-[var(--color-ink-2)]">
                            {d.fleet.priceLabel}
                          </label>
                          <input
                            type="number"
                            min={0}
                            dir="ltr"
                            value={item.priceDzd ?? ''}
                            onChange={(e) => {
                              const raw = e.target.value;
                              handleVehicleField(
                                item.id,
                                'priceDzd',
                                raw === '' ? null : Number(raw)
                              );
                            }}
                            placeholder="0"
                            className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm font-bold text-[var(--color-accent)] tabular-nums focus:border-[var(--color-accent)] focus:outline-none"
                          />
                        </div>

                        <div className="flex items-end justify-end md:col-span-2">
                          <button
                            type="button"
                            onClick={() => handleRemoveVehicle(item.id)}
                            className="btn-press inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-sharp)] px-3 text-xs font-bold text-[var(--color-danger)] hover:bg-[var(--color-danger-bg)] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                            <span>{d.fleet.deleteBtn}</span>
                          </button>
                        </div>

                        <div className="md:col-span-8">
                          <label className="block text-xs font-bold text-[var(--color-ink-2)]">
                            {d.fleet.imageLabel}
                          </label>
                          <input
                            type="text"
                            dir="ltr"
                            value={item.image}
                            onChange={(e) =>
                              handleVehicleField(item.id, 'image', e.target.value)
                            }
                            placeholder={d.fleet.imagePlaceholder}
                            className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-xs text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
                          />
                        </div>

                        <div className="flex items-end md:col-span-4">
                          <label className="inline-flex h-10 cursor-pointer items-center gap-2.5 text-sm font-semibold text-[var(--color-ink-2)]">
                            <input
                              type="checkbox"
                              checked={item.available}
                              onChange={(e) =>
                                handleVehicleField(
                                  item.id,
                                  'available',
                                  e.target.checked
                                )
                              }
                              className="h-4 w-4 accent-[var(--color-accent)]"
                            />
                            <span>{d.fleet.availableToggle}</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-end border-t border-[var(--color-rule)] pt-5">
                <button
                  type="button"
                  onClick={handleSaveFleet}
                  className="btn-press inline-flex h-11 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-6 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>{d.fleet.saveBtn}</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'sheets' && isAdmin && (
            <SheetsTab
              key={resetVersion}
              language={language}
              integrations={config.integrations}
              onSaveIntegrations={onUpdateIntegrations}
            />
          )}

          {activeTab === 'users' && (
            <UsersTab
              language={language}
              users={users}
              currentUser={currentUser}
              onUsersChange={onUsersChange}
            />
          )}

          {activeTab === 'documents' && isAdmin && (
            <DocumentsTab
              key={resetVersion}
              language={language}
              documents={config.ownerDocuments}
              onSaveDocuments={onUpdateDocuments}
            />
          )}
        </div>
      </main>
    </div>
  );
}
