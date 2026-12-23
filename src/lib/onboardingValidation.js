// Pure onboarding validation helpers, kept out of the wizard component so
// the rules (which fields are required, and naming them in the error) are
// unit-testable without rendering.

const isBlank = (value) =>
  value === undefined || value === null || String(value).trim() === '';

const isEmptyList = (value) => !Array.isArray(value) || value.length === 0;

// Each entry: [key, Hebrew label shown to the user, isMissing(profile)]
const SEEKER_STEP_FIELDS = {
  0: [
    ['fullName', 'שם מלא', (p) => isBlank(p.personalInfo?.fullName)],
    ['role', 'תפקיד', (p) => isBlank(p.personalInfo?.role)],
    ['location', 'עיר מגורים', (p) => isBlank(p.personalInfo?.location)],
    ['salaryExpectation', 'ציפיות שכר', (p) => isBlank(p.personalInfo?.salaryExpectation)],
    ['about', 'אודות', (p) => isBlank(p.personalInfo?.about)],
  ],
  2: [
    ['skills', 'כישורים', (p) => isEmptyList(p.skillsAndPreferences?.skills)],
    ['languages', 'שפות', (p) => isEmptyList(p.skillsAndPreferences?.languages)],
    ['jobType', 'סוג משרה', (p) => isBlank(p.skillsAndPreferences?.jobType)],
    ['availability', 'זמינות', (p) => isBlank(p.skillsAndPreferences?.availability)],
  ],
};

const EMPLOYER_STEP_FIELDS = {
  0: [
    ['companyName', 'שם החברה', (p) => isBlank(p.companyInfo?.companyName)],
    ['companyRole', 'תפקיד בחברה', (p) => isBlank(p.companyInfo?.companyRole)],
    ['location', 'מיקום', (p) => isBlank(p.companyInfo?.location)],
    ['field', 'תחום פעילות', (p) => isBlank(p.companyInfo?.field)],
    ['companySize', 'גודל החברה', (p) => isBlank(p.companyInfo?.companySize)],
    ['about', 'תיאור החברה', (p) => isBlank(p.companyInfo?.about)],
  ],
  1: [
    ['positions', 'תפקידים מגויסים', (p) => isEmptyList(p.recruiting?.positions)],
    ['candidateQualities', 'מה אתם מחפשים במועמדים', (p) => isBlank(p.recruiting?.candidateQualities)],
    ['benefits', 'הטבות לעובדים', (p) => isEmptyList(p.recruiting?.benefits)],
  ],
};

/**
 * Labels of the required fields still missing on a wizard step.
 * Steps without required fields (experience, finish) return [].
 */
export function missingOnboardingFields(usertype, step, profile) {
  const table = usertype === 'employer' ? EMPLOYER_STEP_FIELDS : SEEKER_STEP_FIELDS;
  const fields = table[step] || [];
  return fields.filter(([, , isMissing]) => isMissing(profile || {})).map(([, label]) => label);
}

/** User-facing error naming exactly which fields are missing, or ''. */
export function onboardingStepError(usertype, step, profile) {
  const missing = missingOnboardingFields(usertype, step, profile);
  if (missing.length === 0) return '';
  return `נא למלא: ${missing.join(', ')}`;
}

/**
 * Add a trimmed item to a list without duplicates (Enter-to-add for
 * skills / positions / benefits). Returns the original list unchanged
 * when the item is blank or already present.
 */
export function addUniqueItem(list, rawItem) {
  const item = String(rawItem ?? '').trim();
  const current = Array.isArray(list) ? list : [];
  if (!item || current.includes(item)) return current;
  return [...current, item];
}
