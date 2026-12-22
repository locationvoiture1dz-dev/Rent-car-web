import { useState } from 'react';
import { ArrowLeft, ArrowRight, Globe, Loader2, Lock } from 'lucide-react';
import { TRANSLATIONS } from '../data/i18n';
import { Language, UserAccount } from '../types/app';
import { findUserByIdentifier, verifyPassword } from '../utils/auth';

interface DashboardLoginProps {
  siteName: string;
  language: Language;
  users: UserAccount[];
  onAuthenticated: (user: UserAccount) => void;
  onBackToSite: () => void;
  onToggleLanguage: () => void;
}

export function DashboardLogin({
  siteName,
  language,
  users,
  onAuthenticated,
  onBackToSite,
  onToggleLanguage,
}: DashboardLoginProps) {
  const t = TRANSLATIONS[language];
  const l = t.login;
  const BackIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = username.trim().toLowerCase();
    if (!cleanUser || !password) {
      setError(l.errorEmpty);
      return;
    }

    setChecking(true);
    setError('');

    try {
      const account = findUserByIdentifier(users, cleanUser);
      if (!account) {
        setError(l.errorInvalid);
        return;
      }
      const valid = await verifyPassword(password, account);
      if (!valid) {
        setError(l.errorInvalid);
        return;
      }
      onAuthenticated(account);
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      {/* Minimal Header */}
      <header className="border-b border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt)]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackToSite}
            className="btn-press inline-flex h-10 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-4 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] whitespace-nowrap cursor-pointer"
          >
            <BackIcon className="h-4 w-4" aria-hidden="true" />
            <span>{l.backToSite}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="btn-press inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-sharp)] border border-[var(--color-asphalt-rule)] bg-[var(--color-asphalt-2)] px-3.5 text-sm font-bold text-white hover:border-[var(--color-accent)] whitespace-nowrap cursor-pointer"
          >
            <Globe className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
            <span>{t.langSwitchLabel}</span>
          </button>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="animate-modal w-full max-w-md rounded-[var(--radius-card)] border border-[var(--color-accent-border)] bg-[var(--color-surface)] p-7 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sharp)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-[var(--color-accent)]">
                {siteName}
              </p>
              <h1 className="text-xl font-extrabold text-[var(--color-ink)]">
                {l.title}
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-[var(--color-muted)]">{l.subtitle}</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-username"
                className="block text-sm font-bold text-[var(--color-ink)]"
              >
                {l.usernameLabel}
              </label>
              <input
                id="login-username"
                type="text"
                dir="ltr"
                autoComplete="username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError('');
                }}
                placeholder={l.usernamePlaceholder}
                className="mt-1.5 h-11 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3.5 text-sm font-semibold text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-bold text-[var(--color-ink)]"
              >
                {l.passwordLabel}
              </label>
              <input
                id="login-password"
                type="password"
                dir="ltr"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder={l.passwordPlaceholder}
                className="mt-1.5 h-11 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3.5 text-sm font-semibold text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-[var(--radius-sharp)] border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-3.5 py-2.5 text-sm font-semibold text-[var(--color-danger)]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={checking}
              className="btn-press inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-6 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] disabled:opacity-70 cursor-pointer"
            >
              {checking && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{checking ? l.verifyingBtn : l.submitBtn}</span>
            </button>
          </form>

          <p className="mt-5 text-xs leading-relaxed text-[var(--color-muted)]">
            {l.defaultUserHint}
          </p>
        </div>
      </main>
    </div>
  );
}
