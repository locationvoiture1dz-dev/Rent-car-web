import { useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Lock,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { PDF_SLOT_IDS } from '../../data/defaults';
import { TRANSLATIONS } from '../../data/i18n';
import { Language, PdfDocumentSlot, PdfSlotId } from '../../types/app';
import { isSafeHttpUrl } from '../../utils/helpers';

interface DocumentsTabProps {
  language: Language;
  documents: Record<PdfSlotId, PdfDocumentSlot>;
  onSaveDocuments: (next: Record<PdfSlotId, PdfDocumentSlot>) => void;
}

const MAX_PDF_BYTES = 1.5 * 1024 * 1024; // 1.5 MB safe localStorage cap

export function DocumentsTab({
  language,
  documents,
  onSaveDocuments,
}: DocumentsTabProps) {
  const t = TRANSLATIONS[language].dashboard.documents;
  const [draft, setDraft] = useState<Record<PdfSlotId, PdfDocumentSlot>>(documents);
  const [errors, setErrors] = useState<Partial<Record<PdfSlotId, string>>>({});
  const inputRefs = useRef<Partial<Record<PdfSlotId, HTMLInputElement | null>>>({});

  const handleUrlChange = (id: PdfSlotId, value: string) => {
    setErrors((prev) => ({ ...prev, [id]: '' }));
    setDraft((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        url: value,
        updatedAt: new Date().toISOString(),
      },
    }));
  };

  const handleFileUpload = (id: PdfSlotId, file: File | undefined) => {
    if (!file) return;
    setErrors((prev) => ({ ...prev, [id]: '' }));

    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setErrors((prev) => ({ ...prev, [id]: t.invalidFileType }));
      return;
    }

    if (file.size > MAX_PDF_BYTES) {
      setErrors((prev) => ({ ...prev, [id]: t.fileTooLarge }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setDraft((prev) => ({
        ...prev,
        [id]: {
          id,
          url: '',
          fileName: file.name,
          fileDataUrl: result,
          updatedAt: new Date().toISOString(),
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleClear = (id: PdfSlotId) => {
    setErrors((prev) => ({ ...prev, [id]: '' }));
    setDraft((prev) => ({
      ...prev,
      [id]: {
        id,
        url: '',
        fileName: '',
        fileDataUrl: '',
        updatedAt: '',
      },
    }));
    const el = inputRefs.current[id];
    if (el) el.value = '';
  };

  const handleSave = () => {
    const nextErrors: Partial<Record<PdfSlotId, string>> = {};
    for (const id of PDF_SLOT_IDS) {
      const rawUrl = draft[id].url.trim();
      if (rawUrl && !isSafeHttpUrl(rawUrl)) {
        nextErrors[id] = t.invalidUrl;
      }
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    onSaveDocuments(draft);
  };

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
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.ownerOnlyLabel}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {PDF_SLOT_IDS.map((id) => {
          const slot = draft[id];
          const meta = t.slots[id];
          const hasFile = Boolean(slot.fileDataUrl);
          const hasValidUrl = isSafeHttpUrl(slot.url);
          const previewHref = hasFile
            ? slot.fileDataUrl
            : hasValidUrl
            ? slot.url.trim()
            : '';

          return (
            <div
              key={id}
              className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-5"
            >
              <div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-extrabold text-[var(--color-ink)]">
                      {meta.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                      {meta.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs font-semibold text-[var(--color-muted)]">
                  {hasFile ? (
                    <span className="text-[var(--color-success)]">
                      {t.fileAttached}: {slot.fileName}
                    </span>
                  ) : hasValidUrl ? (
                    <span className="text-[var(--color-success)]">{t.urlAttached}</span>
                  ) : (
                    t.emptyStatus
                  )}
                </p>

                <div className="mt-3">
                  <label
                    htmlFor={`pdf-url-${id}`}
                    className="block text-xs font-bold text-[var(--color-ink-2)]"
                  >
                    {t.urlLabel}
                  </label>
                  <input
                    id={`pdf-url-${id}`}
                    type="url"
                    dir="ltr"
                    value={slot.url}
                    onChange={(e) => handleUrlChange(id, e.target.value)}
                    placeholder={t.urlPlaceholder}
                    className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
                  />
                </div>

                {errors[id] && (
                  <p className="mt-2 text-xs font-semibold text-[var(--color-danger)]">
                    {errors[id]}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[var(--color-rule)] pt-4">
                <input
                  ref={(el) => {
                    inputRefs.current[id] = el;
                  }}
                  type="file"
                  accept="application/pdf,.pdf"
                  className="hidden"
                  onChange={(e) => handleFileUpload(id, e.target.files?.[0])}
                />

                <button
                  type="button"
                  onClick={() => inputRefs.current[id]?.click()}
                  className="btn-press inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sharp)] border border-[var(--color-accent-border)] bg-[var(--color-accent-soft)] px-3 text-xs font-bold text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)] cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{hasFile ? t.replaceBtn : t.uploadBtn}</span>
                </button>

                {previewHref && (
                  <a
                    href={previewHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-xs font-bold text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.previewBtn}</span>
                  </a>
                )}

                {hasFile && (
                  <a
                    href={slot.fileDataUrl}
                    download={slot.fileName || `${id}.pdf`}
                    className="btn-press inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-xs font-bold text-[var(--color-ink)] hover:border-[var(--color-accent)]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.downloadBtn}</span>
                  </a>
                )}

                {(hasFile || slot.url.trim()) && (
                  <button
                    type="button"
                    onClick={() => handleClear(id)}
                    className="btn-press ms-auto inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sharp)] px-2.5 text-xs font-bold text-[var(--color-danger)] hover:bg-[var(--color-danger-bg)] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.clearBtn}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end border-t border-[var(--color-rule)] pt-5">
        <button
          type="button"
          onClick={handleSave}
          className="btn-press inline-flex h-11 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-6 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{t.saveBtn}</span>
        </button>
      </div>
    </div>
  );
}
