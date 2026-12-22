import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Loader2, Send, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/i18n';
import { Language, VehicleItem } from '../types/app';
import { formatPriceDzd } from '../utils/helpers';
import { CategoryIcon } from './Icons';

interface BookingModalProps {
  open: boolean;
  vehicle: VehicleItem | null;
  vehicles: VehicleItem[];
  language: Language;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (payload: {
    vehicle: VehicleItem;
    startDate: string;
    endDate: string;
    days: number;
    customerName: string;
    customerPhone: string;
    note: string;
  }) => Promise<void>;
}

function todayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function diffDaysInclusive(start: string, end: string): number {
  if (!start || !end) return 0;
  const s = new Date(`${start}T00:00:00`);
  const e = new Date(`${end}T00:00:00`);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return 0;
  const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  return diff >= 0 ? diff + 1 : -1;
}

export function BookingModal({
  open,
  vehicle,
  vehicles,
  language,
  submitting,
  onClose,
  onSubmit,
}: BookingModalProps) {
  const t = TRANSLATIONS[language];
  const b = t.booking;
  const minDate = todayIso();

  const [selectedId, setSelectedId] = useState<string>(vehicle?.id ?? vehicles[0]?.id ?? '');
  const [startDate, setStartDate] = useState<string>(minDate);
  const [endDate, setEndDate] = useState<string>(minDate);
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (open) {
      setSelectedId(vehicle?.id ?? vehicles[0]?.id ?? '');
      setStartDate(minDate);
      setEndDate(minDate);
      setError('');
    }
  }, [open, vehicle, vehicles, minDate]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const activeVehicle = useMemo(
    () => vehicles.find((v) => v.id === selectedId) ?? vehicle ?? vehicles[0] ?? null,
    [vehicles, selectedId, vehicle]
  );

  if (!open || !activeVehicle) return null;

  const days = diffDaysInclusive(startDate, endDate);
  const hasRealPrice =
    activeVehicle.priceDzd !== null && activeVehicle.priceDzd > 0;
  const totalDzd =
    hasRealPrice && days > 0 ? activeVehicle.priceDzd! * days : null;
  const vehicleName =
    language === 'ar' ? activeVehicle.nameAr : activeVehicle.nameFr;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setError(b.validationName);
      return;
    }
    const digits = customerPhone.replace(/\D/g, '');
    if (digits.length < 7) {
      setError(b.validationPhone);
      return;
    }
    if (!startDate || !endDate) {
      setError(b.validationDates);
      return;
    }
    if (days < 1) {
      setError(b.validationOrder);
      return;
    }
    setError('');
    await onSubmit({
      vehicle: activeVehicle,
      startDate,
      endDate,
      days,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      note: note.trim(),
    });
    setCustomerName('');
    setCustomerPhone('');
    setNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-asphalt)]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose();
      }}
    >
      <div className="animate-modal max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[var(--radius-card)] border border-[var(--color-accent-border)] bg-[var(--color-surface)] text-[var(--color-ink)]">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--color-rule)] bg-[var(--color-asphalt)] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <CalendarDays className="h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            <h2
              id="booking-modal-title"
              className="truncate text-lg font-extrabold text-white"
            >
              {b.modalTitle}
            </h2>
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            aria-label={b.closeLabel}
            className="btn-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-surface-2)] text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-5 p-5 sm:p-6">
          {/* Selected Vehicle Summary */}
          <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] p-4 sm:flex-row sm:items-center">
            <div className="h-20 w-full shrink-0 overflow-hidden rounded-[var(--radius-sharp)] bg-[var(--color-asphalt-fallback)] sm:w-28">
              <img
                src={activeVehicle.image}
                alt={vehicleName}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <label
                htmlFor="booking-vehicle-select"
                className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-muted)]"
              >
                <CategoryIcon category={activeVehicle.category} className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                <span>{b.selectVehicleLabel}</span>
              </label>
              <select
                id="booking-vehicle-select"
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 text-sm font-bold text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
              >
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {language === 'ar' ? v.nameAr : v.nameFr} ({formatPriceDzd(v.priceDzd, language)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Start & End Date Pickers */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-start-date"
                className="block text-sm font-bold text-[var(--color-ink)]"
              >
                {b.startDateLabel}
              </label>
              <input
                id="booking-start-date"
                type="date"
                min={minDate}
                value={startDate}
                onChange={(e) => {
                  const val = e.target.value;
                  setStartDate(val);
                  if (endDate && val > endDate) {
                    setEndDate(val);
                  }
                  setError('');
                }}
                required
                className="mt-1.5 h-11 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3.5 text-sm font-semibold text-[var(--color-ink)] tabular-nums focus:border-[var(--color-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="booking-end-date"
                className="block text-sm font-bold text-[var(--color-ink)]"
              >
                {b.endDateLabel}
              </label>
              <input
                id="booking-end-date"
                type="date"
                min={startDate || minDate}
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setError('');
                }}
                required
                className="mt-1.5 h-11 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3.5 text-sm font-semibold text-[var(--color-ink)] tabular-nums focus:border-[var(--color-accent)] focus:outline-none"
              />
            </div>
          </div>

          {/* Automatic Duration & Total Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-sharp)] border border-[var(--color-accent-border)] bg-[var(--color-accent-soft)] px-4 py-3">
            <div>
              <p className="text-xs font-semibold text-[var(--color-ink-2)]">
                {b.durationLabel}
              </p>
              <p className="text-base font-extrabold text-[var(--color-accent)] tabular-nums">
                {days > 0 ? b.daysUnit(days) : '0'}
              </p>
            </div>
            <div className="text-end">
              <p className="text-xs font-semibold text-[var(--color-ink-2)]">
                {b.estimatedTotalLabel}
              </p>
              <p className="text-lg font-extrabold text-[var(--color-ink)] tabular-nums">
                {totalDzd !== null
                  ? formatPriceDzd(totalDzd, language)
                  : `0 ${t.fleet.priceSuffix}`}
              </p>
              {!hasRealPrice && (
                <p className="text-xs text-[var(--color-muted)]">{b.pricePending}</p>
              )}
            </div>
          </div>

          {/* Customer Details */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-customer-name"
                className="block text-sm font-bold text-[var(--color-ink)]"
              >
                {b.customerNameLabel}
              </label>
              <input
                id="booking-customer-name"
                type="text"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  setError('');
                }}
                placeholder={b.customerNamePlaceholder}
                required
                className="mt-1.5 h-11 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="booking-customer-phone"
                className="block text-sm font-bold text-[var(--color-ink)]"
              >
                {b.customerPhoneLabel}
              </label>
              <input
                id="booking-customer-phone"
                type="tel"
                dir="ltr"
                value={customerPhone}
                onChange={(e) => {
                  setCustomerPhone(e.target.value);
                  setError('');
                }}
                placeholder={b.customerPhonePlaceholder}
                required
                className="mt-1.5 h-11 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 tabular-nums focus:border-[var(--color-accent)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-note"
              className="block text-sm font-bold text-[var(--color-ink)]"
            >
              {b.noteLabel}
            </label>
            <textarea
              id="booking-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={b.notePlaceholder}
              className="mt-1.5 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-[var(--radius-sharp)] border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--color-danger)]"
            >
              {error}
            </p>
          )}

          <p className="text-xs text-[var(--color-muted)]">{b.sheetInfo}</p>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--color-rule)] pt-4">
            <button
              type="button"
              disabled={submitting}
              onClick={onClose}
              className="btn-press h-11 rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-surface-2)] px-5 text-sm font-bold text-[var(--color-ink-2)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)] cursor-pointer"
            >
              {b.cancelBtn}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-press inline-flex h-11 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-6 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] disabled:opacity-70 cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{submitting ? b.submittingBtn : b.submitBtn}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
