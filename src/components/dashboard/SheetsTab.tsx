import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileSpreadsheet,
  RefreshCw,
  Save,
} from 'lucide-react';
import { TRANSLATIONS } from '../../data/i18n';
import { IntegrationConfig, Language, SyncResult } from '../../types/app';
import { isSafeHttpUrl } from '../../utils/helpers';

interface SheetsTabProps {
  language: Language;
  integrations: IntegrationConfig;
  onSaveIntegrations: (next: IntegrationConfig) => void;
}

const APPS_SCRIPT_SNIPPET = `function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "ID", "Date", "Site", "Vehicle", "Category",
      "Start Date", "End Date", "Days", "Total DZD",
      "Customer", "Phone", "Note"
    ]);
  }
  var data = JSON.parse(e.postData.contents || "{}");
  sheet.appendRow([
    data.id || "",
    data.createdAt || new Date().toISOString(),
    data.siteName || "",
    data.vehicleName || "",
    data.category || "",
    data.startDate || "",
    data.endDate || "",
    data.days || "",
    data.totalDzd === null || data.totalDzd === undefined ? "0 DZD" : data.totalDzd,
    data.customerName || "",
    data.customerPhone || "",
    data.note || ""
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, id: data.id || "" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, rows: Math.max(0, sheet.getLastRow() - 1) }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

export function SheetsTab({
  language,
  integrations,
  onSaveIntegrations,
}: SheetsTabProps) {
  const t = TRANSLATIONS[language].dashboard.sheets;
  const [sheetUrl, setSheetUrl] = useState(integrations.googleSheetUrl);
  const [scriptUrl, setScriptUrl] = useState(integrations.googleAppsScriptUrl);
  const [copied, setCopied] = useState(false);
  const [syncResult, setSyncResult] = useState<SyncResult>({
    status: 'idle',
    message: '',
  });

  const handleSave = () => {
    onSaveIntegrations({
      ...integrations,
      googleSheetUrl: sheetUrl.trim(),
      googleAppsScriptUrl: scriptUrl.trim(),
    });
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(APPS_SCRIPT_SNIPPET);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard fallback ignored cleanly
    }
  };

  const handleSyncTest = async () => {
    const cleanScript = scriptUrl.trim();
    if (!cleanScript) {
      setSyncResult({ status: 'error', message: t.syncMissingUrl });
      return;
    }
    if (!isSafeHttpUrl(cleanScript) || !cleanScript.startsWith('https://')) {
      setSyncResult({ status: 'error', message: t.syncInvalidUrl });
      return;
    }

    setSyncResult({ status: 'syncing', message: t.syncingBtn });

    try {
      const response = await fetch(cleanScript, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data: unknown = await response.json();
      const count = Array.isArray(data)
        ? data.length
        : typeof data === 'object' &&
          data !== null &&
          typeof (data as { rows?: unknown }).rows === 'number'
        ? (data as { rows: number }).rows
        : typeof data === 'object' &&
          data !== null &&
          Array.isArray((data as { rows?: unknown[] }).rows)
        ? (data as { rows: unknown[] }).rows.length
        : undefined;

      const timestamp = new Date().toISOString();
      onSaveIntegrations({
        googleSheetUrl: sheetUrl.trim(),
        googleAppsScriptUrl: cleanScript,
        lastSyncedAt: timestamp,
      });
      setSyncResult({ status: 'success', message: t.syncSuccess(count) });
    } catch {
      setSyncResult({ status: 'error', message: t.syncError });
    }
  };

  const formattedSync = integrations.lastSyncedAt
    ? new Intl.DateTimeFormat(language === 'ar' ? 'ar-DZ' : 'fr-FR', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(integrations.lastSyncedAt))
    : t.neverSynced;

  return (
    <div className="animate-panel space-y-6">
      <div className="flex flex-col gap-3 border-b border-[var(--color-rule)] pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-[var(--color-ink)] sm:text-2xl">
            {t.heading}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--color-muted)]">
            {t.desc}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[var(--color-accent)]">
          <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
          <span>{t.noCloudBadge}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 lg:col-span-6">
          <div>
            <label
              htmlFor="google-sheet-url"
              className="block text-sm font-bold text-[var(--color-ink)]"
            >
              {t.sheetUrlLabel}
            </label>
            <input
              id="google-sheet-url"
              type="url"
              dir="ltr"
              value={sheetUrl}
              onChange={(e) => setSheetUrl(e.target.value)}
              placeholder={t.sheetUrlPlaceholder}
              className="mt-2 h-11 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="google-script-url"
              className="block text-sm font-bold text-[var(--color-ink)]"
            >
              {t.scriptUrlLabel}
            </label>
            <input
              id="google-script-url"
              type="url"
              dir="ltr"
              value={scriptUrl}
              onChange={(e) => setScriptUrl(e.target.value)}
              placeholder={t.scriptUrlPlaceholder}
              className="mt-2 h-11 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
            />
          </div>

          <p className="text-xs text-[var(--color-muted)]">
            {t.lastSynced}{' '}
            <span className="font-semibold text-[var(--color-ink-2)]">
              {formattedSync}
            </span>
          </p>

          {syncResult.status !== 'idle' && (
            <div
              role="status"
              className={`flex items-start gap-2.5 rounded-[var(--radius-sharp)] border px-4 py-3 text-sm font-medium ${
                syncResult.status === 'success'
                  ? 'border-[var(--color-success-border)] bg-[var(--color-success-bg)] text-[var(--color-success)]'
                  : syncResult.status === 'error'
                  ? 'border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] text-[var(--color-danger)]'
                  : 'border-[var(--color-rule)] bg-[var(--color-asphalt-2)] text-[var(--color-ink-2)]'
              }`}
            >
              {syncResult.status === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              ) : syncResult.status === 'error' ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <RefreshCw className="mt-0.5 h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
              )}
              <span>{syncResult.message}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--color-rule)] pt-5">
            <button
              type="button"
              onClick={handleSave}
              className="btn-press inline-flex h-11 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-6 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{t.saveBtn}</span>
            </button>

            <button
              type="button"
              disabled={syncResult.status === 'syncing'}
              onClick={handleSyncTest}
              className="btn-press inline-flex h-11 items-center gap-2 rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-5 text-sm font-bold text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw
                className={`h-4 w-4 ${syncResult.status === 'syncing' ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>
                {syncResult.status === 'syncing' ? t.syncingBtn : t.syncBtn}
              </span>
            </button>
          </div>

          <p className="text-xs leading-relaxed text-[var(--color-muted)]">
            {t.noteText}
          </p>
        </div>

        {/* Ready-to-copy Google Apps Script Snippet */}
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 lg:col-span-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-[var(--color-ink)]">
                  {t.snippetTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
                  {t.snippetDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="btn-press inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[var(--radius-sharp)] border border-[var(--color-accent-border)] bg-[var(--color-accent-soft)] px-3 text-xs font-bold text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)] cursor-pointer"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copied ? t.copiedBtn : t.copyCodeBtn}</span>
              </button>
            </div>

            <pre
              dir="ltr"
              className="mt-4 max-h-80 overflow-auto rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-deep)] p-4 text-xs leading-relaxed text-[var(--color-asphalt-desc)]"
            >
              <code>{APPS_SCRIPT_SNIPPET}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
