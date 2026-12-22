// The signed-in user's own profile, mapped into the candidate shape that
// ProfilePage renders (same shape as getCandidateProfile in candidates.js).
//
// Before this, /profile/<own id> looked only in the mock candidates, so a
// freshly registered user clicking "פרופיל" got "המועמד לא נמצא".
//
// Account shape (authStorage): { id, email, name, type, profile: {...} }
// where profile comes from signup + OnboardingWizard:
//   profile.title / profile.role, profile.location, profile.fullName,
//   profile.salaryExpectation, profile.about,
//   profile.skills, profile.experience = { hasExperience, jobs: [...] },
//   profile.skillsAndPreferences = { skills, languages, jobType, availability }

export function isOwnProfile(user, id) {
  return Boolean(user?.id) && String(user.id) === String(id);
}

const asArray = (value) => (Array.isArray(value) ? value : []);

function experienceText(profile) {
  if (profile.experienceText) return profile.experienceText;
  if (typeof profile.experience === 'string') return profile.experience;
  return '';
}

function experienceDetails(profile) {
  if (Array.isArray(profile.experience_details)) {
    return profile.experience_details;
  }
  const jobs = asArray(profile.experience?.jobs);
  return jobs.filter(
    (job) => job && (job.title || job.company || job.period || job.description),
  );
}

// Candidate-shaped profile for the signed-in user, or null without a user.
export function buildOwnProfile(user) {
  if (!user) return null;
  const profile = user.profile || {};
  const prefs = profile.skillsAndPreferences || {};
  const workType = prefs.jobType || profile.workType || '';
  const availability = prefs.availability || profile.availability || '';
  return {
    id: String(user.id),
    isOwn: true,
    name: user.name || profile.fullName || user.email || '',
    title: profile.title || profile.role || '',
    location: profile.location || '',
    experience: experienceText(profile),
    salary: profile.salaryExpectation || profile.salary || '',
    rating: null,
    isVerified: false,
    isOnline: true,
    skills: asArray(profile.skills).length
      ? asArray(profile.skills)
      : asArray(prefs.skills),
    workType,
    availability,
    bio: profile.about || profile.bio || '',
    languages: asArray(prefs.languages).length
      ? asArray(prefs.languages)
      : asArray(profile.languages),
    education: asArray(profile.education),
    experience_details: experienceDetails(profile),
    profileImage: null,
    preferences: {
      workType,
      availability,
      remoteWork: workType !== 'במשרד',
    },
    cvFileName: profile.cvFileName || null,
  };
}

// Inverse mapping: an edited candidate-shaped profile back into an account
// patch for AuthContext.updateProfile, preserving onboarding fields the
// edit form does not know about.
export function ownProfileToAccountPatch(edited, user) {
  const profile = user?.profile || {};
  const prefs = profile.skillsAndPreferences || {};
  const jobs = asArray(edited.experience_details);
  return {
    name: edited.name || user?.name || '',
    profile: {
      ...profile,
      fullName: edited.name || profile.fullName || '',
      title: edited.title || '',
      role: edited.title || '',
      location: edited.location || '',
      salaryExpectation: edited.salary || '',
      about: edited.bio || '',
      skills: asArray(edited.skills),
      experienceText: edited.experience || '',
      experience: { hasExperience: jobs.length > 0, jobs },
      education: asArray(edited.education),
      cvFileName: edited.cvFileName || profile.cvFileName || null,
      skillsAndPreferences: {
        ...prefs,
        skills: asArray(edited.skills),
        languages: asArray(edited.languages),
        jobType: edited.preferences?.workType || '',
        availability: edited.preferences?.availability || '',
      },
    },
  };
}
