/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { Dashboard } from './components/Dashboard';
import { DashboardLogin } from './components/DashboardLogin';
import { FleetSection } from './components/FleetSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OrderSuccessPage } from './components/OrderSuccessPage';
import { DEFAULT_CONFIG } from './data/defaults';
import { TRANSLATIONS } from './data/i18n';
import {
  AppConfig,
  AppView,
  BookingRecord,
  BookingStatus,
  IntegrationConfig,
  PdfDocumentSlot,
  PdfSlotId,
  SheetSendStatus,
  SocialLinks,
  UserAccount,
  VehicleCategory,
  VehicleItem,
} from './types/app';
import { ensureSeededUsers, saveUsers } from './utils/auth';
import { isSafeHttpUrl, syncDocumentMeta } from './utils/helpers';
import { clearConfig, loadConfig, saveConfig } from './utils/storage';

export default function App() {
  const [config, setConfig] = useState<AppConfig>(() => loadConfig());
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [view, setView] = useState<AppView>('home');
  const [activeFilter, setActiveFilter] = useState<VehicleCategory | 'all'>('all');
  const [toast, setToast] = useState<string>('');

  // Booking modal & Order success state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingVehicle, setBookingVehicle] = useState<VehicleItem | null>(null);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [lastOrder, setLastOrder] = useState<BookingRecord | null>(null);

  // Bootstrap hashed admin user on mount if no accounts exist yet.
  useEffect(() => {
    let mounted = true;
    ensureSeededUsers().then((seeded) => {
      if (mounted) {
        setUsers(seeded);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Keep <title>, Open Graph, Twitter meta, JSON-LD, lang, and dir always in sync.
  useEffect(() => {
    syncDocumentMeta(config.siteName, config.language);
  }, [config.siteName, config.language]);

  // Persist every config change cleanly in localStorage.
  useEffect(() => {
    saveConfig(config);
  }, [config]);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) ?? null,
    [users, currentUserId]
  );

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? '' : current));
    }, 3200);
  };

  const categoryCounts = useMemo<Record<VehicleCategory, number>>(() => {
    return {
      voitures: config.vehicles.filter((v) => v.category === 'voitures').length,
      motos: config.vehicles.filter((v) => v.category === 'motos').length,
      camions: config.vehicles.filter((v) => v.category === 'camions').length,
      bus: config.vehicles.filter((v) => v.category === 'bus').length,
    };
  }, [config.vehicles]);

  const handleToggleLanguage = () => {
    setConfig((prev) => ({
      ...prev,
      language: prev.language === 'ar' ? 'fr' : 'ar',
    }));
  };

  const handleNavigateCategory = (category: VehicleCategory) => {
    setView('home');
    setActiveFilter('all');
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById(category);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    });
  };

  const handleBrowseFleet = () => {
    if (view !== 'home') {
      setView('home');
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      });
      return;
    }
    document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleGoHome = () => {
    setView('home');
    setActiveFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDashboard = () => {
    setView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (vehicle: VehicleItem | null = null) => {
    setBookingVehicle(vehicle ?? config.vehicles[0] ?? null);
    setBookingModalOpen(true);
  };

  const handleSubmitBooking = async (payload: {
    vehicle: VehicleItem;
    startDate: string;
    endDate: string;
    days: number;
    customerName: string;
    customerPhone: string;
    note: string;
  }) => {
    setBookingSubmitting(true);

    const hasRealPrice =
      payload.vehicle.priceDzd !== null && payload.vehicle.priceDzd > 0;
    const totalDzd = hasRealPrice
      ? payload.vehicle.priceDzd! * payload.days
      : null;

    const orderId = `RES-${Date.now().toString().slice(-6)}`;
    const createdAt = new Date().toISOString();

    const scriptUrl = config.integrations.googleAppsScriptUrl.trim();
    let sheetStatus: SheetSendStatus = 'not_configured';

    if (scriptUrl && isSafeHttpUrl(scriptUrl) && scriptUrl.startsWith('https://')) {
      try {
        const bodyPayload = {
          id: orderId,
          createdAt,
          siteName: config.siteName,
          vehicleId: payload.vehicle.id,
          vehicleName:
            config.language === 'ar'
              ? payload.vehicle.nameAr
              : payload.vehicle.nameFr,
          category: payload.vehicle.category,
          startDate: payload.startDate,
          endDate: payload.endDate,
          days: payload.days,
          pricePerDayDzd: payload.vehicle.priceDzd,
          totalDzd,
          customerName: payload.customerName,
          customerPhone: payload.customerPhone,
          note: payload.note,
        };

        // text/plain avoids CORS OPTIONS preflight issues with Google Apps Script Web Apps
        const response = await fetch(scriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(bodyPayload),
        });

        sheetStatus = response.ok ? 'sent' : 'failed';
      } catch {
        sheetStatus = 'failed';
      }
    }

    const record: BookingRecord = {
      id: orderId,
      siteName: config.siteName,
      vehicleId: payload.vehicle.id,
      vehicleNameAr: payload.vehicle.nameAr,
      vehicleNameFr: payload.vehicle.nameFr,
      category: payload.vehicle.category,
      startDate: payload.startDate,
      endDate: payload.endDate,
      days: payload.days,
      pricePerDayDzd: payload.vehicle.priceDzd,
      totalDzd,
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      note: payload.note,
      status: 'new',
      sheetStatus,
      createdAt,
    };

    setConfig((prev) => ({
      ...prev,
      bookings: [record, ...prev.bookings],
    }));

    setLastOrder(record);
    setBookingSubmitting(false);
    setBookingModalOpen(false);
    setView('order-success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateBookingStatus = (id: string, status: BookingStatus) => {
    setConfig((prev) => ({
      ...prev,
      bookings: prev.bookings.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
    }));
    showToast(TRANSLATIONS[config.language].dashboard.savedToast);
  };

  const handleDeleteBooking = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      bookings: prev.bookings.filter((item) => item.id !== id),
    }));
  };

  const handleUpdateSiteName = (siteName: string) => {
    setConfig((prev) => ({ ...prev, siteName }));
    showToast(TRANSLATIONS[config.language].dashboard.savedToast);
  };

  const handleUpdateContact = (
    whatsappNumber: string,
    socialLinks: SocialLinks
  ) => {
    setConfig((prev) => ({ ...prev, whatsappNumber, socialLinks }));
    showToast(TRANSLATIONS[config.language].dashboard.savedToast);
  };

  const handleUpdateVehicles = (vehicles: VehicleItem[]) => {
    setConfig((prev) => ({ ...prev, vehicles }));
    showToast(TRANSLATIONS[config.language].dashboard.savedToast);
  };

  const handleUpdateIntegrations = (integrations: IntegrationConfig) => {
    setConfig((prev) => ({ ...prev, integrations }));
    showToast(TRANSLATIONS[config.language].dashboard.savedToast);
  };

  const handleUpdateDocuments = (
    ownerDocuments: Record<PdfSlotId, PdfDocumentSlot>
  ) => {
    setConfig((prev) => ({ ...prev, ownerDocuments }));
    showToast(TRANSLATIONS[config.language].dashboard.savedToast);
  };

  const handleUsersChange = (nextUsers: UserAccount[], message: string) => {
    setUsers(nextUsers);
    saveUsers(nextUsers);
    showToast(message);
  };

  const handleResetDefaults = () => {
    clearConfig();
    setConfig({ ...DEFAULT_CONFIG, language: config.language });
    showToast(TRANSLATIONS[config.language].dashboard.resetDoneToast);
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      {view === 'dashboard' ? (
        currentUser ? (
          <Dashboard
            config={config}
            users={users}
            currentUser={currentUser}
            onBackToSite={handleGoHome}
            onLogout={handleLogout}
            onToggleLanguage={handleToggleLanguage}
            onUpdateSiteName={handleUpdateSiteName}
            onUpdateContact={handleUpdateContact}
            onUpdateVehicles={handleUpdateVehicles}
            onUpdateBookingStatus={handleUpdateBookingStatus}
            onDeleteBooking={handleDeleteBooking}
            onUpdateIntegrations={handleUpdateIntegrations}
            onUpdateDocuments={handleUpdateDocuments}
            onUsersChange={handleUsersChange}
            onResetDefaults={handleResetDefaults}
          />
        ) : (
          <DashboardLogin
            siteName={config.siteName}
            language={config.language}
            users={users}
            onAuthenticated={(user) => {
              setCurrentUserId(user.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBackToSite={handleGoHome}
            onToggleLanguage={handleToggleLanguage}
          />
        )
      ) : view === 'order-success' && lastOrder ? (
        <>
          <Navbar
            siteName={config.siteName}
            language={config.language}
            onToggleLanguage={handleToggleLanguage}
            onNavigateCategory={handleNavigateCategory}
            onOpenDashboard={handleOpenDashboard}
            onGoHome={handleGoHome}
          />
          <OrderSuccessPage
            order={lastOrder}
            siteName={config.siteName}
            language={config.language}
            whatsappNumber={config.whatsappNumber}
            onBackHome={handleGoHome}
            onBrowseFleet={handleBrowseFleet}
          />
          <Footer
            siteName={config.siteName}
            language={config.language}
            socialLinks={config.socialLinks}
            onNavigateCategory={handleNavigateCategory}
            onOpenDashboard={handleOpenDashboard}
            onGoHome={handleGoHome}
          />
        </>
      ) : (
        <>
          <Navbar
            siteName={config.siteName}
            language={config.language}
            onToggleLanguage={handleToggleLanguage}
            onNavigateCategory={handleNavigateCategory}
            onOpenDashboard={handleOpenDashboard}
            onGoHome={handleGoHome}
          />

          <main>
            <Hero
              siteName={config.siteName}
              language={config.language}
              whatsappNumber={config.whatsappNumber}
              categoryCounts={categoryCounts}
              onBrowseFleet={handleBrowseFleet}
              onQuickBook={() => handleOpenBooking(null)}
              onSelectCategory={handleNavigateCategory}
            />

            <FleetSection
              siteName={config.siteName}
              language={config.language}
              whatsappNumber={config.whatsappNumber}
              vehicles={config.vehicles}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              onBookVehicle={(vehicle) => handleOpenBooking(vehicle)}
            />

            <ContactSection
              siteName={config.siteName}
              language={config.language}
              whatsappNumber={config.whatsappNumber}
              socialLinks={config.socialLinks}
              onOpenDashboard={handleOpenDashboard}
            />
          </main>

          <Footer
            siteName={config.siteName}
            language={config.language}
            socialLinks={config.socialLinks}
            onNavigateCategory={handleNavigateCategory}
            onOpenDashboard={handleOpenDashboard}
            onGoHome={handleGoHome}
          />
        </>
      )}

      {/* Booking Modal with Start & End Dates */}
      <BookingModal
        open={bookingModalOpen}
        vehicle={bookingVehicle}
        vehicles={config.vehicles}
        language={config.language}
        submitting={bookingSubmitting}
        onClose={() => setBookingModalOpen(false)}
        onSubmit={handleSubmitBooking}
      />

      {/* Permanent Floating WhatsApp Button across all pages and views */}
      <FloatingWhatsApp
        siteName={config.siteName}
        language={config.language}
        whatsappNumber={config.whatsappNumber}
      />

      {/* Non-blocking Confirmation Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-panel fixed top-20 start-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-2 rounded-[var(--radius-sharp)] border border-[var(--color-accent-border)] bg-[var(--color-asphalt)] px-5 py-3 text-sm font-bold text-white shadow-lg rtl:translate-x-1/2"
        >
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
            aria-hidden="true"
          />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
