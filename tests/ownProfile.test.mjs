import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  buildOwnProfile,
  isOwnProfile,
  ownProfileToAccountPatch,
} from '../src/lib/ownProfile.js';

// Account as stored after signup + OnboardingWizard (authStorage shape).
const account = {
  id: '1797967000000',
  email: 'muse-test@example.com',
  name: 'מיוז בדיקה',
  type: 'seeker',
  profile: {
    title: 'מפתחת React',
    role: 'מפתחת React',
    fullName: 'מיוז בדיקה',
    location: 'אילת',
    salaryExpectation: '20,000 ₪',
    about: 'מפתחת עם ניסיון',
    skills: ['React', 'JavaScript'],
    experience: {
      hasExperience: true,
      jobs: [
        { title: 'מפתחת', company: 'חברה', period: '2024-2026', description: 'פיתוח' },
        { title: '', company: '', period: '', description: '' },
      ],
    },
    skillsAndPreferences: {
      skills: ['React', 'JavaScript'],
      languages: ['עברית', 'אנגלית'],
      jobType: 'היברידי',
      availability: 'מיידית',
    },
  },
};

test('own id is recognized, mock ids are not own', () => {
  assert.equal(isOwnProfile(account, account.id), true);
  assert.equal(isOwnProfile(account, Number(account.id)), true);
  assert.equal(isOwnProfile(account, '1'), false);
  assert.equal(isOwnProfile(null, account.id), false);
});

test('own profile is built from account + onboarding data', () => {
  const profile = buildOwnProfile(account);
  assert.equal(profile.id, account.id);
  assert.equal(profile.isOwn, true);
  assert.equal(profile.name, 'מיוז בדיקה');
  assert.equal(profile.title, 'מפתחת React');
  assert.equal(profile.location, 'אילת');
  assert.equal(profile.salary, '20,000 ₪');
  assert.equal(profile.bio, 'מפתחת עם ניסיון');
  assert.deepEqual(profile.skills, ['React', 'JavaScript']);
  assert.deepEqual(profile.languages, ['עברית', 'אנגלית']);
  assert.equal(profile.preferences.workType, 'היברידי');
  assert.equal(profile.preferences.availability, 'מיידית');
  // Empty onboarding job rows are dropped.
  assert.equal(profile.experience_details.length, 1);
  assert.equal(profile.experience_details[0].company, 'חברה');
});

test('account without onboarding still builds a renderable profile', () => {
  const profile = buildOwnProfile({
    id: '42',
    email: 'a@b.co',
    name: '',
    type: 'seeker',
    profile: { title: '', location: '', experience: '', skills: [] },
  });
  assert.equal(profile.name, 'a@b.co');
  assert.deepEqual(profile.skills, []);
  assert.deepEqual(profile.experience_details, []);
  assert.deepEqual(profile.education, []);
  assert.equal(buildOwnProfile(null), null);
});

test('edited own profile maps back to an account patch and round-trips', () => {
  const edited = {
    ...buildOwnProfile(account),
    name: 'שם חדש',
    title: 'מפתחת Full Stack',
    location: 'מודיעין',
    experience: '3 שנים',
    salary: '25,000 ₪',
    bio: 'תיאור מעודכן',
    skills: ['React', 'Node.js'],
    languages: ['עברית'],
    preferences: { workType: 'מרחוק', availability: 'בעוד חודש', remoteWork: true },
  };
  const patch = ownProfileToAccountPatch(edited, account);
  assert.equal(patch.name, 'שם חדש');
  assert.equal(patch.profile.role, 'מפתחת Full Stack');
  assert.equal(patch.profile.salaryExpectation, '25,000 ₪');

  const reloaded = buildOwnProfile({ ...account, ...patch });
  assert.equal(reloaded.name, 'שם חדש');
  assert.equal(reloaded.title, 'מפתחת Full Stack');
  assert.equal(reloaded.location, 'מודיעין');
  assert.equal(reloaded.experience, '3 שנים');
  assert.equal(reloaded.salary, '25,000 ₪');
  assert.deepEqual(reloaded.skills, ['React', 'Node.js']);
  assert.equal(reloaded.preferences.workType, 'מרחוק');
  assert.equal(reloaded.experience_details.length, 1);
});
