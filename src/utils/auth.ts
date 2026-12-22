import {
  DEFAULT_OWNER_EMAIL,
  USERS_LEGACY_STORAGE_KEY,
  USERS_STORAGE_KEY,
} from '../data/defaults';
import { UserAccount, UserRole } from '../types/app';

/** Generate random hex salt via Web Crypto. */
export function generateSalt(bytes = 16): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Hash a password with a per-user salt using SHA-256 (multiple rounds).
 * Uses Web Crypto API so plaintext passwords are never stored in localStorage.
 */
export async function hashPassword(password: string, salt: string): Promise<string> {
  const enc = new TextEncoder();
  let material = enc.encode(`${salt}:${password}:lv-salt-v1`);
  for (let i = 0; i < 64; i += 1) {
    const digest = await crypto.subtle.digest('SHA-256', material);
    material = new Uint8Array(digest);
  }
  return Array.from(material, (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Constant-time string comparison. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function verifyPassword(
  password: string,
  user: UserAccount
): Promise<boolean> {
  const computed = await hashPassword(password, user.salt);
  return safeEqual(computed, user.passwordHash);
}

/** Match a login identifier against username or email (case-insensitive). */
export function findUserByIdentifier(
  users: UserAccount[],
  identifier: string
): UserAccount | undefined {
  const normalized = identifier.trim().toLowerCase();
  if (!normalized) return undefined;
  return users.find(
    (u) =>
      u.username.toLowerCase() === normalized ||
      (typeof u.email === 'string' && u.email.trim().toLowerCase() === normalized)
  );
}

export async function createUserAccount(params: {
  username: string;
  email?: string;
  displayName: string;
  role: UserRole;
  password: string;
}): Promise<UserAccount> {
  const salt = generateSalt();
  const passwordHash = await hashPassword(params.password, salt);
  return {
    id: `usr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    username: params.username.trim().toLowerCase(),
    email: params.email ? params.email.trim().toLowerCase() : '',
    displayName: params.displayName.trim(),
    role: params.role,
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
  };
}

export function saveUsers(users: UserAccount[]): void {
  try {
    window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // ignore storage quota errors
  }
}

function readUsersByKey(key: string): UserAccount[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (u): u is UserAccount =>
        typeof u === 'object' &&
        u !== null &&
        typeof (u as UserAccount).id === 'string' &&
        typeof (u as UserAccount).username === 'string' &&
        typeof (u as UserAccount).salt === 'string' &&
        typeof (u as UserAccount).passwordHash === 'string'
    );
  } catch {
    return [];
  }
}

export function readStoredUsers(): UserAccount[] {
  return readUsersByKey(USERS_STORAGE_KEY);
}

/**
 * Bootstrap or migrate user accounts into v2 storage.
 * Ensures the store owner admin account accepts username ("admin") or email
 * ("locationvoiture1dz@gmail.com") with the requested initial password ("0000"),
 * stored strictly as a salted hash. Preserves existing employee accounts on upgrade.
 */
export async function ensureSeededUsers(): Promise<UserAccount[]> {
  const existingV2 = readStoredUsers();
  if (existingV2.length > 0) return existingV2;

  const ownerSalt = generateSalt();
  const ownerHash = await hashPassword('0000', ownerSalt);

  const legacy = readUsersByKey(USERS_LEGACY_STORAGE_KEY);
  const nonAdminLegacy = legacy.filter((u) => u.username.toLowerCase() !== 'admin');

  const ownerAccount: UserAccount = {
    id: legacy.find((u) => u.username.toLowerCase() === 'admin')?.id ?? `usr-owner-admin`,
    username: 'admin',
    email: DEFAULT_OWNER_EMAIL,
    displayName: 'المدير الرئيسي',
    role: 'admin',
    salt: ownerSalt,
    passwordHash: ownerHash,
    createdAt: new Date().toISOString(),
  };

  const seeded = [ownerAccount, ...nonAdminLegacy];
  saveUsers(seeded);
  return seeded;
}
