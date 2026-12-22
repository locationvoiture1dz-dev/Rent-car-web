import { useState } from 'react';
import { KeyRound, ShieldCheck, Trash2, UserPlus } from 'lucide-react';
import { TRANSLATIONS } from '../../data/i18n';
import { Language, UserAccount, UserRole } from '../../types/app';
import {
  createUserAccount,
  generateSalt,
  hashPassword,
  verifyPassword,
} from '../../utils/auth';

interface UsersTabProps {
  language: Language;
  users: UserAccount[];
  currentUser: UserAccount;
  onUsersChange: (next: UserAccount[], message: string) => void;
}

export function UsersTab({
  language,
  users,
  currentUser,
  onUsersChange,
}: UsersTabProps) {
  const t = TRANSLATIONS[language].dashboard;
  const u = t.users;
  const isAdmin = currentUser.role === 'admin';

  // Change own password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passError, setPassError] = useState('');
  const [passBusy, setPassBusy] = useState(false);

  // Add new user state (admin only)
  const [newUsername, setNewUsername] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('employee');
  const [initialPassword, setInitialPassword] = useState('');
  const [addError, setAddError] = useState('');
  const [addBusy, setAddBusy] = useState(false);

  // Inline password reset for another user (admin only)
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [resetPasswordValue, setResetPasswordValue] = useState('');
  const [listError, setListError] = useState('');

  const handleChangeOwnPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');

    if (newPassword.length < 4) {
      setPassError(u.passwordTooShort);
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassError(u.passwordMismatch);
      return;
    }

    setPassBusy(true);
    try {
      const ok = await verifyPassword(currentPassword, currentUser);
      if (!ok) {
        setPassError(u.passwordWrongCurrent);
        return;
      }
      const salt = generateSalt();
      const passwordHash = await hashPassword(newPassword, salt);
      const next = users.map((item) =>
        item.id === currentUser.id ? { ...item, salt, passwordHash } : item
      );
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onUsersChange(next, u.passwordChanged);
    } finally {
      setPassBusy(false);
    }
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddError('');

    const cleanUsername = newUsername.trim().toLowerCase().replace(/\s+/g, '');
    const cleanEmail = newEmail.trim().toLowerCase();
    const cleanName = newDisplayName.trim();
    if (!cleanUsername || !cleanName || !initialPassword) {
      setAddError(u.userFieldsRequired);
      return;
    }
    if (initialPassword.length < 4) {
      setAddError(u.passwordTooShort);
      return;
    }
    if (
      users.some(
        (item) =>
          item.username.toLowerCase() === cleanUsername ||
          (cleanEmail &&
            typeof item.email === 'string' &&
            item.email.toLowerCase() === cleanEmail)
      )
    ) {
      setAddError(u.userExistsError);
      return;
    }

    setAddBusy(true);
    try {
      const account = await createUserAccount({
        username: cleanUsername,
        email: cleanEmail,
        displayName: cleanName,
        role: newRole,
        password: initialPassword,
      });
      setNewUsername('');
      setNewEmail('');
      setNewDisplayName('');
      setNewRole('employee');
      setInitialPassword('');
      onUsersChange([...users, account], u.userAddedToast);
    } finally {
      setAddBusy(false);
    }
  };

  const handleDeleteUser = (target: UserAccount) => {
    setListError('');
    if (target.id === currentUser.id) {
      setListError(u.cannotDeleteSelf);
      return;
    }
    const adminCount = users.filter((x) => x.role === 'admin').length;
    if (target.role === 'admin' && adminCount <= 1) {
      setListError(u.cannotDeleteLastAdmin);
      return;
    }
    const next = users.filter((x) => x.id !== target.id);
    onUsersChange(next, t.savedToast);
  };

  const handleSaveUserPassword = async (userId: string) => {
    setListError('');
    if (resetPasswordValue.length < 4) {
      setListError(u.passwordTooShort);
      return;
    }
    const salt = generateSalt();
    const passwordHash = await hashPassword(resetPasswordValue, salt);
    const next = users.map((item) =>
      item.id === userId ? { ...item, salt, passwordHash } : item
    );
    setEditingUserId(null);
    setResetPasswordValue('');
    onUsersChange(next, u.userPassUpdated);
  };

  return (
    <div className="animate-panel space-y-6">
      <div className="border-b border-[var(--color-rule)] pb-5">
        <h2 className="text-xl font-extrabold text-[var(--color-ink)] sm:text-2xl">
          {u.heading}
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-[var(--color-muted)]">{u.desc}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Change Own Password */}
        <form
          onSubmit={handleChangeOwnPassword}
          className={`space-y-4 rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 ${
            isAdmin ? 'lg:col-span-6' : 'lg:col-span-8'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <KeyRound className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
            <h3 className="text-lg font-extrabold text-[var(--color-ink)]">
              {u.changePasswordHeading}
            </h3>
          </div>
          <p className="text-xs text-[var(--color-muted)]">{u.changePasswordDesc}</p>

          <div>
            <label
              htmlFor="own-current-pass"
              className="block text-xs font-bold text-[var(--color-ink-2)]"
            >
              {u.currentPasswordLabel}
            </label>
            <input
              id="own-current-pass"
              type="password"
              dir="ltr"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
              required
            />
          </div>

          <div>
            <label
              htmlFor="own-new-pass"
              className="block text-xs font-bold text-[var(--color-ink-2)]"
            >
              {u.newPasswordLabel}
            </label>
            <input
              id="own-new-pass"
              type="password"
              dir="ltr"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
              required
            />
          </div>

          <div>
            <label
              htmlFor="own-confirm-pass"
              className="block text-xs font-bold text-[var(--color-ink-2)]"
            >
              {u.confirmPasswordLabel}
            </label>
            <input
              id="own-confirm-pass"
              type="password"
              dir="ltr"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
              required
            />
          </div>

          {passError && (
            <p className="text-xs font-semibold text-[var(--color-danger)]">{passError}</p>
          )}

          <button
            type="submit"
            disabled={passBusy}
            className="btn-press inline-flex h-11 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-5 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] disabled:opacity-60 cursor-pointer"
          >
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            <span>{u.changePasswordBtn}</span>
          </button>
        </form>

        {/* Add New User (Admin Only) */}
        {isAdmin && (
          <form
            onSubmit={handleAddUser}
            className="space-y-4 rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 lg:col-span-6"
          >
            <div className="flex items-center gap-2.5">
              <UserPlus className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
              <h3 className="text-lg font-extrabold text-[var(--color-ink)]">
                {u.addUserHeading}
              </h3>
            </div>
            <p className="text-xs text-[var(--color-muted)]">{u.addUserDesc}</p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="new-user-username"
                  className="block text-xs font-bold text-[var(--color-ink-2)]"
                >
                  {u.usernameLabel}
                </label>
                <input
                  id="new-user-username"
                  type="text"
                  dir="ltr"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder={u.usernamePlaceholder}
                  className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="new-user-display"
                  className="block text-xs font-bold text-[var(--color-ink-2)]"
                >
                  {u.displayNameLabel}
                </label>
                <input
                  id="new-user-display"
                  type="text"
                  value={newDisplayName}
                  onChange={(e) => setNewDisplayName(e.target.value)}
                  placeholder={u.displayNamePlaceholder}
                  className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="new-user-email"
                className="block text-xs font-bold text-[var(--color-ink-2)]"
              >
                {u.emailLabel}
              </label>
              <input
                id="new-user-email"
                type="email"
                dir="ltr"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder={u.emailPlaceholder}
                className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="new-user-role"
                  className="block text-xs font-bold text-[var(--color-ink-2)]"
                >
                  {u.roleLabel}
                </label>
                <select
                  id="new-user-role"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as UserRole)}
                  className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm font-semibold text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
                >
                  <option value="employee">{u.roleEmployeeOption}</option>
                  <option value="admin">{u.roleAdminOption}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="new-user-password"
                  className="block text-xs font-bold text-[var(--color-ink-2)]"
                >
                  {u.initialPasswordLabel}
                </label>
                <input
                  id="new-user-password"
                  type="password"
                  dir="ltr"
                  value={initialPassword}
                  onChange={(e) => setInitialPassword(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
                  required
                />
              </div>
            </div>

            {addError && (
              <p className="text-xs font-semibold text-[var(--color-danger)]">{addError}</p>
            )}

            <button
              type="submit"
              disabled={addBusy}
              className="btn-press inline-flex h-11 items-center gap-2 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-5 text-sm font-extrabold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] disabled:opacity-60 cursor-pointer"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>{u.addUserBtn}</span>
            </button>
          </form>
        )}
      </div>

      {/* Users List (Admin Only) */}
      {isAdmin && (
        <div className="rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
            <h3 className="text-lg font-extrabold text-[var(--color-ink)]">
              {u.listHeading}
            </h3>
          </div>

          {listError && (
            <p className="mt-3 text-xs font-semibold text-[var(--color-danger)]">
              {listError}
            </p>
          )}

          <div className="mt-4 divide-y divide-[var(--color-rule)]">
            {users.map((item) => {
              const isSelf = item.id === currentUser.id;
              const isEditing = editingUserId === item.id;

              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-bold text-[var(--color-ink)]">
                      {item.displayName}
                      {isSelf && (
                        <span className="ms-2 text-xs font-bold text-[var(--color-accent)]">
                          ({u.youBadge})
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                      <span dir="ltr">{item.username}</span>
                      {item.email && (
                        <>
                          <span aria-hidden="true" className="mx-2">/</span>
                          <span dir="ltr">{item.email}</span>
                        </>
                      )}
                      <span aria-hidden="true" className="mx-2">/</span>
                      <span>{item.role === 'admin' ? t.roleAdmin : t.roleEmployee}</span>
                    </p>
                  </div>

                  {isEditing ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="password"
                        dir="ltr"
                        value={resetPasswordValue}
                        onChange={(e) => setResetPasswordValue(e.target.value)}
                        placeholder={u.newPassPromptLabel}
                        className="h-9 rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-xs text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveUserPassword(item.id)}
                        className="btn-press h-9 rounded-[var(--radius-sharp)] bg-[var(--color-accent)] px-3 text-xs font-bold text-[var(--color-accent-ink)] cursor-pointer"
                      >
                        {u.saveNewPassBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingUserId(null);
                          setResetPasswordValue('');
                        }}
                        className="btn-press h-9 rounded-[var(--radius-sharp)] border border-[var(--color-rule)] px-3 text-xs font-bold text-[var(--color-ink-2)] cursor-pointer"
                      >
                        {u.cancelBtn}
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingUserId(item.id);
                          setResetPasswordValue('');
                          setListError('');
                        }}
                        className="btn-press inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sharp)] border border-[var(--color-rule)] bg-[var(--color-asphalt-2)] px-3 text-xs font-bold text-[var(--color-ink)] hover:border-[var(--color-accent)] cursor-pointer"
                      >
                        <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{u.resetUserPassBtn}</span>
                      </button>

                      {!isSelf && (
                        <button
                          type="button"
                          onClick={() => handleDeleteUser(item)}
                          className="btn-press inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sharp)] px-2.5 text-xs font-bold text-[var(--color-danger)] hover:bg-[var(--color-danger-bg)] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{u.deleteUserBtn}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
