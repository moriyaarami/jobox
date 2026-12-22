import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  USERS_KEY,
  SESSION_KEY,
  registerUser,
  authenticateUser,
  loadSession,
  clearSession,
  findUserByEmail,
  normalizeUserType,
} from '../src/lib/authStorage.js';

// Minimal in-memory stand-in for the Web Storage API.
function createStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
    dump: () => Object.fromEntries(data),
  };
}

test('registration stores the account without the password', () => {
  const storage = createStorage();
  const result = registerUser(storage, {
    email: '  Dana@Example.com ',
    name: 'דנה',
    userType: 'job_seeker',
    password: 'super-secret',
    confirmPassword: 'super-secret',
  });

  assert.equal(result.success, true);
  assert.equal(result.user.email, 'dana@example.com');
  // Legacy 'job_seeker' is normalized to the canonical 'seeker'.
  assert.equal(result.user.type, 'seeker');

  const everythingStored = JSON.stringify(storage.dump());
  assert.ok(!everythingStored.includes('super-secret'));
  assert.ok(!everythingStored.includes('password'));

  const users = JSON.parse(storage.getItem(USERS_KEY));
  assert.equal(users.length, 1);
  assert.equal(findUserByEmail(storage, 'DANA@example.com').name, 'דנה');
});

test('registration rejects a duplicate email and an empty email', () => {
  const storage = createStorage();
  assert.equal(registerUser(storage, { email: 'a@b.co', name: 'א' }).success, true);

  const duplicate = registerUser(storage, { email: 'A@b.co', name: 'ב' });
  assert.equal(duplicate.success, false);

  const empty = registerUser(storage, { email: '   ', name: 'ג' });
  assert.equal(empty.success, false);
});

test('login finds a registered account and starts a session', () => {
  const storage = createStorage();
  registerUser(storage, {
    email: 'boss@company.co.il',
    name: 'מעסיק',
    userType: 'employer',
    companyName: 'חברה בע״מ',
    password: 'super-secret',
  });
  clearSession(storage);
  assert.equal(storage.getItem(SESSION_KEY), null);

  const result = authenticateUser(storage, 'Boss@Company.co.il');
  assert.equal(result.success, true);
  assert.equal(result.user.type, 'employer');
  assert.equal(result.user.company.name, 'חברה בע״מ');
  assert.equal(loadSession(storage).email, 'boss@company.co.il');
});

test('login fails for an unknown email and creates no session', () => {
  const storage = createStorage();
  const result = authenticateUser(storage, 'nobody@example.com');
  assert.equal(result.success, false);
  assert.equal(storage.getItem(SESSION_KEY), null);
  assert.equal(loadSession(storage), null);
});

test('legacy keys with plaintext passwords are cleaned up', () => {
  const storage = createStorage({
    userData: JSON.stringify({ email: 'old@example.com', password: 'plaintext' }),
    jobox_token: 'mock_jwt_token_123',
    userLogIn: 'true',
  });

  registerUser(storage, { email: 'new@example.com', name: 'חדש' });

  assert.equal(storage.getItem('userData'), null);
  assert.equal(storage.getItem('jobox_token'), null);
  assert.equal(storage.getItem('userLogIn'), null);
  assert.ok(!JSON.stringify(storage.dump()).includes('plaintext'));
});

test('a session for a deleted account is not honoured', () => {
  const storage = createStorage({
    [SESSION_KEY]: JSON.stringify({ email: 'ghost@example.com', type: 'employer' }),
  });
  assert.equal(loadSession(storage), null);
});

test('normalizeUserType only accepts employer, everything else is seeker', () => {
  assert.equal(normalizeUserType('employer'), 'employer');
  assert.equal(normalizeUserType('seeker'), 'seeker');
  assert.equal(normalizeUserType('job_seeker'), 'seeker');
  assert.equal(normalizeUserType(undefined), 'seeker');
});
