import { test } from 'node:test';
import assert from 'node:assert/strict';

import { CANDIDATES, getCandidateProfile } from '../src/lib/candidates.js';
import {
  PROFILE_STATE_KEY,
  applyProfileState,
  deleteProfile,
  isProfileDeleted,
  loadProfileState,
  resolveProfile,
  saveProfileOverride,
} from '../src/lib/profileStorage.js';

// Minimal localStorage-compatible fake.
const fakeStorage = () => {
  const map = new Map();
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
  };
};

test('empty storage resolves the base profile by id', () => {
  const storage = fakeStorage();
  const profile = resolveProfile(getCandidateProfile('2'), loadProfileState(storage));
  assert.equal(profile.id, '2');
  assert.equal(profile.title, 'UX/UI Designer Senior');
  assert.equal(profile.preferences.availability, 'זמין בעוד חודש');
});

test('unknown id resolves to null', () => {
  const storage = fakeStorage();
  assert.equal(getCandidateProfile('999'), null);
  assert.equal(resolveProfile(getCandidateProfile('999'), loadProfileState(storage)), null);
});

test('saved edit survives a reload (fresh load from same storage)', () => {
  const storage = fakeStorage();
  const edited = {
    ...getCandidateProfile('1'),
    name: 'שם מעודכן',
    salary: '30,000-40,000 ₪',
    preferences: { workType: 'מרחוק', availability: 'זמין בעוד חודש', remoteWork: true },
  };
  saveProfileOverride(storage, '1', edited);

  const reloaded = resolveProfile(getCandidateProfile('1'), loadProfileState(storage));
  assert.equal(reloaded.name, 'שם מעודכן');
  assert.equal(reloaded.salary, '30,000-40,000 ₪');
  assert.equal(reloaded.preferences.workType, 'מרחוק');
  // Other candidates are untouched.
  const other = resolveProfile(getCandidateProfile('3'), loadProfileState(storage));
  assert.equal(other.name, 'מועמד מקצועי ג׳');
});

test('partial override merges preferences one level deep', () => {
  const storage = fakeStorage();
  saveProfileOverride(storage, '1', { preferences: { availability: 'זמין בעוד שבועיים' } });
  const profile = resolveProfile(getCandidateProfile('1'), loadProfileState(storage));
  assert.equal(profile.preferences.availability, 'זמין בעוד שבועיים');
  assert.equal(profile.preferences.workType, 'היברידי');
});

test('deleted profile stays deleted after reload and leaves search results', () => {
  const storage = fakeStorage();
  saveProfileOverride(storage, '4', { name: 'לפני מחיקה' });
  deleteProfile(storage, '4');

  const state = loadProfileState(storage);
  assert.equal(isProfileDeleted(state, '4'), true);
  assert.equal(isProfileDeleted(state, 4), true);
  assert.equal(resolveProfile(getCandidateProfile('4'), state), null);
  assert.deepEqual(
    applyProfileState(CANDIDATES, state).map((c) => c.id),
    ['1', '2', '3', '5', '6'],
  );
});

test('applyProfileState reflects edits in search data', () => {
  const storage = fakeStorage();
  saveProfileOverride(storage, '6', { availability: 'זמין בעוד חודש' });
  const visible = applyProfileState(CANDIDATES, loadProfileState(storage));
  assert.equal(visible.find((c) => c.id === '6').availability, 'זמין בעוד חודש');
  assert.equal(visible.length, CANDIDATES.length);
});

test('corrupted stored JSON falls back to empty state', () => {
  const storage = fakeStorage();
  storage.setItem(PROFILE_STATE_KEY, '{not json');
  assert.deepEqual(loadProfileState(storage), { overrides: {}, deleted: [] });
  storage.setItem(PROFILE_STATE_KEY, JSON.stringify({ overrides: 'x', deleted: 'y' }));
  assert.deepEqual(loadProfileState(storage), { overrides: {}, deleted: [] });
});
