import { ArrowLeft, ArrowRight, CheckCircle2, FileSpreadsheet, AlertCircle } from 'lucide-react';
import { TRANSLATIONS } from '../data/i18n';
import { BookingRecord, Language } from '../types/app';
import { buildWhatsappUrl, formatPriceDzd } from '../utils/helpers';
import { WhatsAppIcon } from './Icons';

interface OrderSuccessPageProps {
  order: BookingRecord;
  siteName: string;
  language: Language;
  whatsappNumber: string;
  onBackHome: () => void;
  onBrowseFleet: () => void;
}

export function OrderSuccessPage({
  order,
  siteName,
  language,
  whatsappNumber,
  onBackHome,
  onBrowseFleet,
}: OrderSuccessPageProps) {
  const t = TRANSLATIONS[language];
  const s = t.orderSuccess;
  const vehicleName = language === 'ar' ? order.vehicleNameAr : order.vehicleNameFr;
  const totalLabel =
    order.totalDzd !== null && order.totalDzd > 0
      ? formatPriceDzd(order.totalDzd, language)
      : `0 ${t.fleet.priceSuffix} (${t.fleet.priceUnset})`;

  const waHref = buildWhatsappUrl(
    whatsappNumber,
    t.whatsappMessages.bookingOrder(
      siteName,
      order.id,
      vehicleName,
      order.startDate,
      order.endDate,
      order.days,
      totalLabel,
      order.customerName
    )
  );

  const BackIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[var(--color-paper)] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-2xl animate-modal rounded-[var(--radius-card)] border border-[var(--color-accent-border)] bg-[var(--color-surface)] p-6 sm:p-10">
        {/* Animated SVG Checkmark */}
        <div className="flex flex-col items-center text-center">
          <svg
            viewBox="0 0 80 80"
            className="h-20 w-20 text-[var(--color-accent)]"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="40"
              cy="40"
              r="34"
              stroke="currentColor"
              strokeWidth="4"
              className="animate-circle-draw"
            />
            <path
              d="M25 41.5L35.5 52L56 30"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-check-draw"
            />
          </svg>

          <h1 className="mt-6 text-balance text-3xl font-extrabold text-[var(--color-ink)] sm:text-4xl">
            {s.title}
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            {s.subtitle}
          </p>
        </div>

        {/* Google Sheet Delivery Status */}
        <div
          role="status"
          className={`mt-7 flex items-start gap-3 rounded-[var(--radius-sharp)] border px-4 py-3.5 text-sm font-semibold ${
            order.sheetStatus === 'sent'
              ? 'border-[var(--color-success-border)] bg-[var(--color-success-bg)] text-[var(--color-success)]'
              : order.sheetStatus === 'failed'
              ? 'border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] text-[var(--color-danger)]'
              : 'border-[var(--color-accent-border)] bg-[var(--color-warn-bg)] text-[var(--color-warn)]'
          }`}
        >
          {order.sheetStatus === 'sent' ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          ) : order.sheetStatus === 'failed' ? (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          ) : (
            <FileSpreadsheet className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          )}
          <div>
            <p className="text-xs opacity-85">{s.sheetStatusTitle}</p>
            <p className="mt-0.5">
              {order.sheetStatus === 'sent'
                ? s.sheetSent
                : order.sheetStatus === 'failed'
                ? s.sheetFailed
                : s.sheetNotConfigured}
            </p>
          </div>
        </div>

        {/* Booking Summary Table */}
        <dl className="mt-7 divide-y divide-[var(--color-rule)] rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-5 text-sm">
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="font-semibold text-[var(--color-muted)]">{s.referenceLabel}</dt>
            <dd className="font-extrabold text-[var(--color-accent)] tabular-nums">{order.id}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="font-semibold text-[var(--color-muted)]">{s.vehicleLabel}</dt>
            <dd className="font-bold text-[var(--color-ink)]">{vehicleName}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="font-semibold text-[var(--color-muted)]">{s.datesLabel}</dt>
            <dd className="font-bold text-[var(--color-ink)] tabular-nums" dir="ltr">
              {order.startDate} → {order.endDate}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="font-semibold text-[var(--color-muted)]">{s.durationLabel}</dt>
            <dd className="font-bold text-[var(--color-ink)] tabular-nums">
              {t.booking.daysUnit(order.days)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="font-semibold text-[var(--color-muted)]">{s.totalLabel}</dt>
            <dd className="text-base font-extrabold text-[var(--color-accent)] tabular-nums">
              {totalLabel}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="font-semibold text-[var(--color-muted)]">{s.customerLabel}</dt>
            <dd className="font-semibold text-[var(--color-ink)]">{order.customerName}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="font-semibold text-[var(--color-muted)]">{s.phoneLabel}</dt>
            <dd className="font-semibold text-[var(--color-ink)] tabular-nums" dir="ltr">
              {order.customerPhone}
            </dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <button
            type="button"
            onClick={onBackHome}
            className="btn-press inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-6 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
          >
            <BackIcon className="h-4 w-4" aria-hidden="true" />
            <span>{s.backHome}</span>
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-whatsapp)] px-6 text-sm font-bold text-white hover:bg-[var(--color-whatsapp-hover)]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>{s.whatsappFollowUp}</span>
          </a>

          <button
            type="button"
            onClick={onBrowseFleet}
            className="btn-press inline-flex h-12 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-surface-2)] px-5 text-sm font-bold text-[var(--color-ink)] hover:border-[var(--color-accent)] cursor-pointer"
          >
            {s.newBooking}
          </button>
        </div>
      </div>
    </main>
  );
}
