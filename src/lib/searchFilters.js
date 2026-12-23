// Pure candidate filtering for search (used by SearchContext, unit-tested
// in tests/searchFilters.test.mjs).
//
// Representations:
// - Candidate salary is a monthly range string, e.g. '28,000-35,000 ₪'.
//   The salary filter uses the same shape ('20000-30000', '40000+') and a
//   candidate matches when the two ranges overlap (inclusive). A candidate
//   whose salary cannot be parsed (e.g. free text typed in profile editing)
//   does not match an active salary filter.
// - Candidate availability is one of AVAILABILITY_OPTIONS; the filter is an
//   exact match. '' means "no filter" for every field.

export const EMPTY_FILTERS = {
  keywords: '',
  location: '',
  experience: '',
  salary: '',
  skills: [],
  workType: '',
  availability: '',
};

export const AVAILABILITY_OPTIONS = [
  'זמין מיידית',
  'זמין בעוד שבועיים',
  'זמין בעוד חודש',
];

export const SALARY_FILTER_OPTIONS = [
  { value: '0-20000', label: 'עד 20,000 ₪' },
  { value: '20000-30000', label: '20,000-30,000 ₪' },
  { value: '30000-40000', label: '30,000-40,000 ₪' },
  { value: '40000+', label: '40,000 ₪ ומעלה' },
];

// '28,000-35,000 ₪' -> { min: 28000, max: 35000 }
// '40000+'          -> { min: 40000, max: Infinity }
// '25000'           -> { min: 25000, max: 25000 }
// anything else     -> null
export function parseSalaryRange(value) {
  if (typeof value !== 'string') return null;
  const cleaned = value.replace(/[₪,\s]/g, '');
  const range = cleaned.match(/^(\d+)-(\d+)$/);
  if (range) {
    const min = Number(range[1]);
    const max = Number(range[2]);
    return min <= max ? { min, max } : { min: max, max: min };
  }
  const openEnded = cleaned.match(/^(\d+)\+$/);
  if (openEnded) return { min: Number(openEnded[1]), max: Infinity };
  const single = cleaned.match(/^(\d+)$/);
  if (single) {
    const amount = Number(single[1]);
    return { min: amount, max: amount };
  }
  return null;
}

export function salaryMatches(candidateSalary, filterSalary) {
  if (!filterSalary) return true;
  const candidate = parseSalaryRange(candidateSalary);
  const filter = parseSalaryRange(filterSalary);
  if (!candidate || !filter) return false;
  return candidate.min <= filter.max && filter.min <= candidate.max;
}

export function filterCandidates(candidates, filters = EMPTY_FILTERS) {
  const f = { ...EMPTY_FILTERS, ...filters };
  let results = [...candidates];

  if (f.keywords) {
    const keywords = f.keywords.toLowerCase();
    results = results.filter(
      (candidate) =>
        candidate.title.toLowerCase().includes(keywords) ||
        candidate.bio.toLowerCase().includes(keywords) ||
        candidate.skills.some((skill) =>
          skill.toLowerCase().includes(keywords),
        ),
    );
  }

  if (f.location) {
    results = results.filter((candidate) =>
      candidate.location.includes(f.location),
    );
  }

  if (f.experience) {
    const expNum = parseInt(f.experience, 10);
    results = results.filter(
      (candidate) => parseInt(candidate.experience, 10) >= expNum,
    );
  }

  if (f.salary) {
    results = results.filter((candidate) =>
      salaryMatches(candidate.salary, f.salary),
    );
  }

  if (f.workType) {
    results = results.filter(
      (candidate) => candidate.workType === f.workType,
    );
  }

  if (f.availability) {
    results = results.filter(
      (candidate) => candidate.availability === f.availability,
    );
  }

  if (f.skills && f.skills.length > 0) {
    results = results.filter((candidate) =>
      f.skills.some((skill) =>
        candidate.skills.some((candidateSkill) =>
          candidateSkill.toLowerCase().includes(skill.toLowerCase()),
        ),
      ),
    );
  }

  // Sort by match score (on the copy, never mutating the input array).
  results.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
  return results;
}

// --- Active-filter chips (mobile search UI) ---
// One chip per active filter, labelled the way the user picked it, so the
// collapsed filter panel can show what is on and each chip can remove
// exactly its own filter.
export function activeFilterChips(filters = EMPTY_FILTERS) {
  const f = { ...EMPTY_FILTERS, ...filters };
  const chips = [];
  if (f.keywords) chips.push({ key: 'keywords', label: f.keywords });
  if (f.location) chips.push({ key: 'location', label: f.location });
  if (f.experience) chips.push({ key: 'experience', label: `${f.experience}+ שנים` });
  if (f.salary) {
    const option = SALARY_FILTER_OPTIONS.find((o) => o.value === f.salary);
    chips.push({ key: 'salary', label: option ? option.label : f.salary });
  }
  if (f.workType) chips.push({ key: 'workType', label: f.workType });
  if (f.availability) chips.push({ key: 'availability', label: f.availability });
  for (const skill of f.skills || []) {
    chips.push({ key: `skills:${skill}`, label: skill });
  }
  return chips;
}

/** Filters with one chip's filter cleared; input is not mutated. */
export function removeFilter(filters, chipKey) {
  const next = { ...EMPTY_FILTERS, ...filters, skills: [...(filters?.skills || [])] };
  if (chipKey.startsWith('skills:')) {
    const skill = chipKey.slice('skills:'.length);
    next.skills = next.skills.filter((s) => s !== skill);
  } else if (chipKey in EMPTY_FILTERS) {
    next[chipKey] = EMPTY_FILTERS[chipKey];
  }
  return next;
}
