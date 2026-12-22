import { CalendarDays, Trash2 } from 'lucide-react';
import { TRANSLATIONS } from '../../data/i18n';
import { BookingRecord, BookingStatus, Language } from '../../types/app';
import { buildWhatsappUrl, formatPriceDzd } from '../../utils/helpers';
import { WhatsAppIcon } from '../Icons';

interface BookingsTabProps {
  language: Language;
  siteName: string;
  bookings: BookingRecord[];
  onUpdateStatus: (id: string, status: BookingStatus) => void;
  onDeleteBooking: (id: string) => void;
}

const STATUS_OPTIONS: BookingStatus[] = ['new', 'confirmed', 'completed', 'cancelled'];

export function BookingsTab({
  language,
  siteName,
  bookings,
  onUpdateStatus,
  onDeleteBooking,
}: BookingsTabProps) {
  const t = TRANSLATIONS[language];
  const d = t.dashboard.bookings;

  return (
    <div className="animate-panel space-y-6">
      <div className="border-b border-[var(--color-rule)] pb-5">
        <h2 className="text-xl font-extrabold text-[var(--color-ink)] sm:text-2xl">
          {d.heading}
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-[var(--color-muted)]">{d.desc}</p>
      </div>

      {bookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] px-6 py-14 text-center">
          <CalendarDays className="h-10 w-10 text-[var(--color-accent)]" aria-hidden="true" />
          <p className="text-sm font-semibold text-[var(--color-muted)]">{d.emptyState}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((order) => {
            const vehicleName =
              language === 'ar' ? order.vehicleNameAr : order.vehicleNameFr;
            const totalLabel =
              order.totalDzd !== null && order.totalDzd > 0
                ? formatPriceDzd(order.totalDzd, language)
                : `0 ${t.fleet.priceSuffix}`;
            const customerDigits = order.customerPhone.replace(/\D/g, '');
            const waHref = buildWhatsappUrl(
              customerDigits,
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

            return (
              <div
                key={order.id}
                className="rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-5"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    <div>
                      <p className="text-xs font-semibold text-[var(--color-muted)]">
                        {d.colRef}
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold text-[var(--color-accent)] tabular-nums">
                        {order.id}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[var(--color-muted)]">
                        {d.colCustomer}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[var(--color-ink)]">
                        {order.customerName}
                      </p>
                      <p className="text-xs text-[var(--color-muted)] tabular-nums" dir="ltr">
                        {order.customerPhone}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[var(--color-muted)]">
                        {d.colVehicle}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[var(--color-ink)]">
                        {vehicleName}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[var(--color-muted)]">
                        {d.colDates}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[var(--color-ink)] tabular-nums" dir="ltr">
                        {order.startDate} → {order.endDate}
                      </p>
                      <p className="text-xs text-[var(--color-muted)] tabular-nums">
                        {t.booking.daysUnit(order.days)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[var(--color-muted)]">
                        {d.colTotal}
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold text-[var(--color-ink)] tabular-nums">
                        {totalLabel}
                      </p>
                      <p
                        className={`text-xs font-semibold ${
                          order.sheetStatus === 'sent'
                            ? 'text-[var(--color-success)]'
                            : order.sheetStatus === 'failed'
                            ? 'text-[var(--color-danger)]'
                            : 'text-[var(--color-warn)]'
                        }`}
                      >
                        {order.sheetStatus === 'sent'
                          ? d.sheetSentLabel
                          : order.sheetStatus === 'failed'
                          ? d.sheetFailedLabel
                          : d.sheetLocalLabel}
                      </p>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0 border-t border-[var(--color-rule)] pt-4 lg:border-t-0 lg:pt-0">
                    <select
                      aria-label={d.colStatus}
                      value={order.status}
                      onChange={(e) =>
                        onUpdateStatus(order.id, e.target.value as BookingStatus)
                      }
                      className="h-9 rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-2.5 text-xs font-bold text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {d.statuses[status]}
                        </option>
                      ))}
                    </select>

                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sharp)] bg-[var(--color-whatsapp)] px-3 text-xs font-bold text-white hover:bg-[var(--color-whatsapp-hover)]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>{d.whatsappReply}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onDeleteBooking(order.id)}
                      className="btn-press inline-flex h-9 items-center gap-1 rounded-[var(--radius-sharp)] px-2.5 text-xs font-bold text-[var(--color-danger)] hover:bg-[var(--color-danger-bg)] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{d.deleteBtn}</span>
                    </button>
                  </div>
                </div>

                {order.note && (
                  <p className="mt-3 border-t border-[var(--color-rule)] pt-3 text-xs text-[var(--color-muted)]">
                    {order.note}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
