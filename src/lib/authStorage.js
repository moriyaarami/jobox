// Local demo account store — the single source of truth for users + session.
//
// SECURITY NOTE: Jobox has no backend yet, so this is a frontend-only demo.
// Passwords are NEVER stored here (not even hashed — client-side hashing is
// not real security) and login does not verify a password; it only checks
// that a local account exists for the email. Real authentication requires a
// backend that hashes passwords server-side and issues an httpOnly session
// cookie. Do not ship this as production auth.

export const USERS_KEY = 'jobox_users';
export const SESSION_KEY = 'jobox_user';

// Keys written by older versions that may contain a plaintext password or a
// fake token. They are removed on load so existing browsers get cleaned up.
const LEGACY_KEYS = ['userData', 'jobox_token', 'userLogIn'];

export const normalizeEmail = (email) => (email || '').trim().toLowerCase();

// Older builds used both 'seeker' and 'job_seeker'; 'seeker' is canonical.
export const normalizeUserType = (type) =>
  type === 'employer' ? 'employer' : 'seeker';

const stripSecrets = (data = {}) => {
  const { password, confirmPassword, ...safe } = data;
  void password;
  void confirmPassword;
  return safe;
};

export function loadUsers(storage) {
  try {
    const parsed = JSON.parse(storage.getItem(USERS_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(storage, users) {
  storage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUserByEmail(storage, email) {
  const normalized = normalizeEmail(email);
  return loadUsers(storage).find((u) => u.email === normalized) || null;
}

function cleanupLegacyKeys(storage) {
  for (const key of LEGACY_KEYS) storage.removeItem(key);
}

export function registerUser(storage, userData) {
  cleanupLegacyKeys(storage);
  const safe = stripSecrets(userData);
  const email = normalizeEmail(safe.email);
  if (!email) {
    return { success: false, error: 'נא להזין כתובת אימייל' };
  }
  const users = loadUsers(storage);
  if (users.some((u) => u.email === email)) {
    return { success: false, error: 'כבר קיים חשבון עם האימייל הזה. אפשר להתחבר.' };
  }
  const type = normalizeUserType(safe.type || safe.userType);
  const newUser = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    email,
    name: safe.name || safe.fullName || '',
    type,
    ...(type === 'seeker'
      ? {
          profile: {
            title: safe.title || '',
            location: safe.location || '',
            experience: safe.experience || '',
            skills: safe.skills || [],
          },
        }
      : {
          company: {
            name: safe.companyName || '',
            size: safe.companySize || '',
            industry: safe.industry || '',
          },
        }),
  };
  saveUsers(storage, [...users, newUser]);
  saveSession(storage, newUser);
  return { success: true, user: newUser };
}

// Demo login: no password is stored, so none can be verified. The password
// argument is accepted for API compatibility and intentionally ignored.
export function authenticateUser(storage, email) {
  cleanupLegacyKeys(storage);
  const user = findUserByEmail(storage, email);
  if (!user) {
    return { success: false, error: 'לא נמצא חשבון עם האימייל הזה. אפשר להירשם.' };
  }
  saveSession(storage, user);
  return { success: true, user };
}

export function saveSession(storage, user) {
  storage.setItem(SESSION_KEY, JSON.stringify(stripSecrets(user)));
}

export function loadSession(storage) {
  cleanupLegacyKeys(storage);
  try {
    const parsed = JSON.parse(storage.getItem(SESSION_KEY) || 'null');
    if (!parsed?.email) return null;
    // Session is only valid if the account still exists in the registry.
    return findUserByEmail(storage, parsed.email);
  } catch {
    storage.removeItem(SESSION_KEY);
    return null;
  }
}

export function clearSession(storage) {
  storage.removeItem(SESSION_KEY);
  cleanupLegacyKeys(storage);
}

// Persist a profile/company update to both the registry and the session so
// onboarding data survives logout/login.
export function updateStoredUser(storage, email, patch) {
  const safePatch = stripSecrets(patch);
  const users = loadUsers(storage);
  const index = users.findIndex((u) => u.email === normalizeEmail(email));
  if (index === -1) return null;
  const current = users[index];
  const updated = {
    ...current,
    ...safePatch,
    profile: safePatch.profile
      ? { ...current.profile, ...safePatch.profile }
      : current.profile,
    company: safePatch.company
      ? { ...current.company, ...safePatch.company }
      : current.company,
  };
  users[index] = updated;
  saveUsers(storage, users);
  saveSession(storage, updated);
  return updated;
}
