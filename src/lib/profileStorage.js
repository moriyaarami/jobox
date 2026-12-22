// Local profile edits/deletions, layered over the mock candidates in
// src/lib/candidates.js.
//
// DEMO NOTE: Jobox has no backend yet, so profile edits and deletions are
// stored only in this browser's localStorage (overrides + deleted ids, keyed
// by candidate id). They survive a refresh on the same browser but are not
// shared with anyone else and are not real account data. With a backend,
// these calls should become API requests and this file should go away.
//
// Pure logic: every function takes a `storage` object with the
// localStorage interface (getItem/setItem/removeItem), like authStorage.js,
// so it can be unit-tested with a fake storage.

export const PROFILE_STATE_KEY = 'jobox_profile_state';

const emptyState = () => ({ overrides: {}, deleted: [] });

function normalizeState(parsed) {
  if (!parsed || typeof parsed !== 'object') return emptyState();
  return {
    overrides:
      parsed.overrides && typeof parsed.overrides === 'object'
        ? parsed.overrides
        : {},
    deleted: Array.isArray(parsed.deleted)
      ? parsed.deleted.map(String)
      : [],
  };
}

export function loadProfileState(storage) {
  try {
    return normalizeState(JSON.parse(storage.getItem(PROFILE_STATE_KEY) || 'null'));
  } catch {
    return emptyState();
  }
}

function saveProfileState(storage, state) {
  storage.setItem(PROFILE_STATE_KEY, JSON.stringify(state));
  return state;
}

// Persist an edited profile (full object or partial patch) for a candidate.
export function saveProfileOverride(storage, id, override) {
  const state = loadProfileState(storage);
  const key = String(id);
  state.overrides[key] = { ...state.overrides[key], ...override, id: key };
  return saveProfileState(storage, state);
}

// Mark a candidate profile as deleted. The mock data itself is untouched;
// the id is remembered so the profile stays gone after a refresh.
export function deleteProfile(storage, id) {
  const state = loadProfileState(storage);
  const key = String(id);
  if (!state.deleted.includes(key)) state.deleted.push(key);
  delete state.overrides[key];
  return saveProfileState(storage, state);
}

export function isProfileDeleted(state, id) {
  return state.deleted.includes(String(id));
}

// Merge a stored override over a base candidate/profile. `preferences` is
// merged one level deep so a partial edit does not wipe the other fields.
export function mergeProfileOverride(base, override) {
  if (!override) return base;
  return {
    ...base,
    ...override,
    id: base.id,
    preferences: { ...base.preferences, ...override.preferences },
  };
}

// Apply overrides and drop deleted candidates (used by search so edited /
// deleted profiles are reflected in results too).
export function applyProfileState(candidates, state) {
  return candidates
    .filter((candidate) => !isProfileDeleted(state, candidate.id))
    .map((candidate) =>
      mergeProfileOverride(candidate, state.overrides[String(candidate.id)]),
    );
}

// Resolve one profile by id: null when it does not exist or was deleted.
export function resolveProfile(baseProfile, state) {
  if (!baseProfile || isProfileDeleted(state, baseProfile.id)) return null;
  return mergeProfileOverride(
    baseProfile,
    state.overrides[String(baseProfile.id)],
  );
}
