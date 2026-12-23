import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  addUniqueItem,
  missingOnboardingFields,
  onboardingStepError,
} from '../src/lib/onboardingValidation.js';

const seekerProfile = (personalInfo = {}, skillsAndPreferences = {}) => ({
  personalInfo: {
    fullName: 'מוריה',
    role: 'מפתחת',
    location: 'אילת',
    salaryExpectation: '15000-20000',
    about: 'אודות',
    ...personalInfo,
  },
  skillsAndPreferences: {
    skills: ['React'],
    languages: ['עברית'],
    jobType: 'מלאה',
    availability: 'מיידית',
    ...skillsAndPreferences,
  },
});

test('seeker step 0 names only the missing fields (personalInfo binding)', () => {
  assert.deepEqual(missingOnboardingFields('seeker', 0, seekerProfile()), []);
  assert.deepEqual(
    missingOnboardingFields('seeker', 0, seekerProfile({ role: '  ', about: '' })),
    ['תפקיד', 'אודות'],
  );
  assert.equal(
    onboardingStepError('seeker', 0, seekerProfile({ fullName: '' })),
    'נא למלא: שם מלא',
  );
});

test('seeker step 2 requires skills/languages/jobType/availability; step 1 is optional', () => {
  assert.deepEqual(missingOnboardingFields('seeker', 1, {}), []);
  assert.deepEqual(
    missingOnboardingFields('seeker', 2, seekerProfile({}, { skills: [], availability: '' })),
    ['כישורים', 'זמינות'],
  );
  assert.equal(onboardingStepError('seeker', 2, seekerProfile()), '');
});

test('employer steps name missing company and recruiting fields', () => {
  const employer = {
    companyInfo: { companyName: 'Jobox', companyRole: '', location: '', field: 'הייטק', companySize: '', about: '' },
    recruiting: { positions: [], candidateQualities: '', benefits: ['תן ביס'] },
  };
  assert.deepEqual(
    missingOnboardingFields('employer', 0, employer),
    ['תפקיד בחברה', 'מיקום', 'גודל החברה', 'תיאור החברה'],
  );
  assert.deepEqual(
    missingOnboardingFields('employer', 1, employer),
    ['תפקידים מגויסים', 'מה אתם מחפשים במועמדים'],
  );
});

test('addUniqueItem trims, dedupes and ignores blanks without mutating', () => {
  const list = ['React'];
  assert.deepEqual(addUniqueItem(list, ' Node.js '), ['React', 'Node.js']);
  assert.equal(addUniqueItem(list, 'React'), list);
  assert.equal(addUniqueItem(list, '   '), list);
  assert.deepEqual(list, ['React']);
  assert.deepEqual(addUniqueItem(undefined, 'React'), ['React']);
});
