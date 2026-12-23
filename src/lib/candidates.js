// Shared mock candidate data — the single source of truth used by both
// search (SearchContext/SearchPage) and the profile page (ProfilePage),
// so /profile/:id shows the same candidate that search listed.
//
// Jobox has no backend yet, so these are hard-coded demo candidates.
// Local edits/deletions are layered on top via src/lib/profileStorage.js.
//
// Field formats (kept as display strings, as in the original mock):
// - salary: monthly range string, e.g. '28,000-35,000 ₪'
// - availability: one of 'זמין מיידית' | 'זמין בעוד שבועיים' | 'זמין בעוד חודש'
// - experience: e.g. '7+ שנים'

export const CANDIDATES = [
  {
    id: '1',
    name: 'מועמד מקצועי א׳',
    title: 'מפתח Full Stack Senior',
    location: 'תל אביב',
    experience: '7+ שנים',
    salary: '28,000-35,000 ₪',
    rating: 4.9,
    isVerified: true,
    isOnline: true,
    skills: ['React', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Docker'],
    workType: 'היברידי',
    availability: 'זמין מיידית',
    bio: 'מפתח תוכנה מנוסה עם התמחות בטכנולוגיות מודרניות',
    matchScore: 95,
  },
  {
    id: '2',
    name: 'מועמד מקצועי ב׳',
    title: 'UX/UI Designer Senior',
    location: 'תל אביב',
    experience: '5+ שנים',
    salary: '22,000-28,000 ₪',
    rating: 4.7,
    isVerified: true,
    isOnline: false,
    skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Research'],
    workType: 'מרחוק',
    availability: 'זמין בעוד חודש',
    bio: 'מעצב UX/UI עם ניסיון בחברות טכנולוגיה מובילות',
    matchScore: 88,
  },
  {
    id: '3',
    name: 'מועמד מקצועי ג׳',
    title: 'Data Scientist',
    location: 'חיפה',
    experience: '4+ שנים',
    salary: '25,000-32,000 ₪',
    rating: 4.8,
    isVerified: true,
    isOnline: true,
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'R'],
    workType: 'במשרד',
    availability: 'זמין מיידית',
    bio: 'מדען נתונים עם התמחות בלמידת מכונה ובינה מלאכותית',
    matchScore: 82,
  },
  {
    id: '4',
    name: 'מועמד מקצועי ד׳',
    title: 'DevOps Engineer',
    location: 'ירושלים',
    experience: '6+ שנים',
    salary: '30,000-38,000 ₪',
    rating: 4.6,
    isVerified: false,
    isOnline: true,
    skills: ['AWS', 'Kubernetes', 'Docker', 'Jenkins', 'Terraform'],
    workType: 'היברידי',
    availability: 'זמין בעוד שבועיים',
    bio: 'מהנדס DevOps עם ניסיון בפריסת מערכות בענן',
    matchScore: 79,
  },
  {
    id: '5',
    name: 'מועמד מקצועי ה׳',
    title: 'Product Manager',
    location: 'תל אביב',
    experience: '8+ שנים',
    salary: '35,000-45,000 ₪',
    rating: 4.9,
    isVerified: true,
    isOnline: false,
    skills: ['Product Strategy', 'Agile', 'Analytics', 'User Research'],
    workType: 'היברידי',
    availability: 'זמין בעוד חודש',
    bio: 'מנהל מוצר בכיר עם ניסיון בהובלת מוצרים דיגיטליים',
    matchScore: 91,
  },
  {
    id: '6',
    name: 'מועמד מקצועי ו׳',
    title: 'Frontend Developer',
    location: 'רמת גן',
    experience: '3+ שנים',
    salary: '18,000-25,000 ₪',
    rating: 4.4,
    isVerified: true,
    isOnline: true,
    skills: ['React', 'Vue.js', 'JavaScript', 'CSS', 'HTML'],
    workType: 'מרחוק',
    availability: 'זמין מיידית',
    bio: 'מפתח Frontend צעיר ומוכשר עם תשוקה לטכנולוגיות חדשות',
    matchScore: 76,
  },
];

// Extra profile-page details per candidate id (languages, education, work
// history). Kept separate so search results stay lean; getCandidateProfile
// merges them in. preferences.workType / preferences.availability mirror the
// candidate's top-level workType / availability so search filters and the
// profile page always agree.
const PROFILE_DETAILS = {
  1: {
    bio: 'מפתח תוכנה מנוסה עם התמחות בטכנולוגיות מודרניות. בעל ניסיון רב בפיתוח אפליקציות web ומובייל. אוהב לעבוד בצוות ולקחת אחריות על פרויקטים מורכבים.',
    skills: [
      'React', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Docker',
      'MongoDB', 'PostgreSQL', 'GraphQL', 'Redis', 'Kubernetes', 'Git',
    ],
    languages: ['עברית - שפת אם', 'אנגלית - רמה גבוהה', 'ערבית - בסיסי'],
    education: [
      {
        degree: 'תואר ראשון במדעי המחשב',
        institution: 'אוניברסיטת תל אביב',
        year: '2016-2020',
      },
    ],
    experience_details: [
      {
        title: 'Senior Full Stack Developer',
        company: 'חברת טכנולוגיה מובילה',
        period: '2021-עכשיו',
        description: 'פיתוח ותחזוקה של מערכות web מורכבות, הובלת צוות פיתוח קטן',
      },
      {
        title: 'Full Stack Developer',
        company: 'סטארט-אפ בתחום הפינטק',
        period: '2019-2021',
        description: 'פיתוח מערכת תשלומים מתקדמת, עבודה עם API-ים חיצוניים',
      },
    ],
  },
  2: {
    languages: ['עברית - שפת אם', 'אנגלית - רמה גבוהה'],
    education: [
      {
        degree: 'תואר ראשון בתקשורת חזותית',
        institution: 'מוסד אקדמי לעיצוב',
        year: '2014-2018',
      },
    ],
    experience_details: [
      {
        title: 'UX/UI Designer Senior',
        company: 'חברת טכנולוגיה מובילה',
        period: '2020-עכשיו',
        description: 'עיצוב ממשקים למוצרי web ומובייל, מחקר משתמשים ובניית מערכות עיצוב',
      },
      {
        title: 'UX/UI Designer',
        company: 'סטודיו לעיצוב דיגיטלי',
        period: '2018-2020',
        description: 'עיצוב אתרים ואפליקציות ללקוחות בתחומים מגוונים',
      },
    ],
  },
  3: {
    languages: ['עברית - שפת אם', 'אנגלית - רמה גבוהה'],
    education: [
      {
        degree: 'תואר שני במדעי הנתונים',
        institution: 'אוניברסיטה מובילה בצפון',
        year: '2018-2020',
      },
    ],
    experience_details: [
      {
        title: 'Data Scientist',
        company: 'חברת טכנולוגיה מובילה',
        period: '2021-עכשיו',
        description: 'בניית מודלי למידת מכונה וניתוח נתונים עסקיים',
      },
    ],
  },
  4: {
    languages: ['עברית - שפת אם', 'אנגלית - רמה גבוהה'],
    education: [
      {
        degree: 'תואר ראשון בהנדסת תוכנה',
        institution: 'מוסד אקדמי מוביל',
        year: '2013-2017',
      },
    ],
    experience_details: [
      {
        title: 'DevOps Engineer',
        company: 'חברת ענן מובילה',
        period: '2019-עכשיו',
        description: 'פריסת מערכות בענן, אוטומציה של תהליכי CI/CD וניטור',
      },
    ],
  },
  5: {
    languages: ['עברית - שפת אם', 'אנגלית - רמה גבוהה'],
    education: [
      {
        degree: 'תואר שני במנהל עסקים',
        institution: 'אוניברסיטת תל אביב',
        year: '2012-2014',
      },
    ],
    experience_details: [
      {
        title: 'Product Manager',
        company: 'חברת טכנולוגיה מובילה',
        period: '2018-עכשיו',
        description: 'הובלת מוצרים דיגיטליים מקצה לקצה, עבודה עם צוותי פיתוח ועיצוב',
      },
    ],
  },
  6: {
    languages: ['עברית - שפת אם', 'אנגלית - רמה בינונית'],
    education: [
      {
        degree: 'תואר ראשון במדעי המחשב',
        institution: 'מכללה אקדמית מובילה',
        year: '2019-2022',
      },
    ],
    experience_details: [
      {
        title: 'Frontend Developer',
        company: 'סטארט-אפ טכנולוגי',
        period: '2022-עכשיו',
        description: 'פיתוח ממשקי משתמש ב-React וב-Vue.js',
      },
    ],
  },
};

export function getCandidateById(id) {
  return CANDIDATES.find((candidate) => candidate.id === String(id)) || null;
}

// Full profile for the profile page, or null when the id does not exist.
export function getCandidateProfile(id) {
  const candidate = getCandidateById(id);
  if (!candidate) return null;
  return {
    ...candidate,
    ...(PROFILE_DETAILS[candidate.id] || {}),
    profileImage: null,
    preferences: {
      workType: candidate.workType,
      availability: candidate.availability,
      remoteWork: candidate.workType !== 'במשרד',
    },
    cvFileName: null,
  };
}

// One currency everywhere: shekels. Mock candidates already carry "₪";
// onboarding stores bare ranges like "10000-15000". Normalize both to
// "10,000-15,000 ₪" so no screen shows a $ icon next to shekels.
export function formatSalary(salary) {
  if (!salary) return '';
  const cleaned = String(salary).replace(/[₪$]/g, '').trim();
  if (!cleaned) return '';
  const grouped = cleaned.replace(/\d{4,}/g, (n) =>
    Number(n).toLocaleString('en-US'),
  );
  return `${grouped} ₪`;
}
