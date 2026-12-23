import { test } from 'node:test';
import assert from 'node:assert/strict';

import { CANDIDATES } from '../src/lib/candidates.js';
import {
  EMPTY_FILTERS,
  activeFilterChips,
  filterCandidates,
  parseSalaryRange,
  removeFilter,
  salaryMatches,
} from '../src/lib/searchFilters.js';

const ids = (results) => results.map((c) => c.id);

test('empty filters return all candidates sorted by matchScore, without mutating input', () => {
  const before = ids(CANDIDATES);
  const results = filterCandidates(CANDIDATES, EMPTY_FILTERS);
  assert.deepEqual(ids(results), ['1', '5', '2', '3', '4', '6']);
  assert.deepEqual(ids(CANDIDATES), before);
});

test('parseSalaryRange handles candidate and filter formats', () => {
  assert.deepEqual(parseSalaryRange('28,000-35,000 ₪'), { min: 28000, max: 35000 });
  assert.deepEqual(parseSalaryRange('20000-30000'), { min: 20000, max: 30000 });
  assert.deepEqual(parseSalaryRange('40000+'), { min: 40000, max: Infinity });
  assert.deepEqual(parseSalaryRange('25000'), { min: 25000, max: 25000 });
  assert.equal(parseSalaryRange('לפי ניסיון'), null);
  assert.equal(parseSalaryRange(''), null);
  assert.equal(parseSalaryRange(undefined), null);
});

test('salary filter matches overlapping ranges (inclusive boundaries)', () => {
  // 20k-30k overlaps 1 (28-35), 2 (22-28), 3 (25-32), 4 (30-38, boundary),
  // 6 (18-25); not 5 (35-45).
  assert.deepEqual(
    ids(filterCandidates(CANDIDATES, { salary: '20000-30000' })),
    ['1', '2', '3', '4', '6'],
  );
  assert.deepEqual(
    ids(filterCandidates(CANDIDATES, { salary: '0-20000' })),
    ['6'],
  );
  assert.deepEqual(
    ids(filterCandidates(CANDIDATES, { salary: '40000+' })),
    ['5'],
  );
});

test('salaryMatches: no filter matches all, unparseable candidate salary does not match', () => {
  assert.equal(salaryMatches('28,000-35,000 ₪', ''), true);
  assert.equal(salaryMatches('לפי ניסיון', '20000-30000'), false);
  assert.equal(salaryMatches('28,000-35,000 ₪', 'לא תקין'), false);
});

test('availability filter is an exact match', () => {
  assert.deepEqual(
    ids(filterCandidates(CANDIDATES, { availability: 'זמין מיידית' })),
    ['1', '3', '6'],
  );
  assert.deepEqual(
    ids(filterCandidates(CANDIDATES, { availability: 'זמין בעוד שבועיים' })),
    ['4'],
  );
  assert.deepEqual(
    ids(filterCandidates(CANDIDATES, { availability: 'זמין בעוד חודש' })),
    ['5', '2'],
  );
});

test('salary and availability combine', () => {
  assert.deepEqual(
    ids(
      filterCandidates(CANDIDATES, {
        salary: '20000-30000',
        availability: 'זמין מיידית',
      }),
    ),
    ['1', '3', '6'],
  );
  assert.deepEqual(
    ids(
      filterCandidates(CANDIDATES, {
        salary: '40000+',
        availability: 'זמין מיידית',
      }),
    ),
    [],
  );
});

test('existing filters still work: keywords, location, experience, workType, skills', () => {
  assert.deepEqual(ids(filterCandidates(CANDIDATES, { keywords: 'react' })), ['1', '6']);
  assert.deepEqual(ids(filterCandidates(CANDIDATES, { location: 'תל אביב' })), ['1', '5', '2']);
  assert.deepEqual(ids(filterCandidates(CANDIDATES, { experience: '7' })), ['1', '5']);
  assert.deepEqual(ids(filterCandidates(CANDIDATES, { workType: 'מרחוק' })), ['2', '6']);
  assert.deepEqual(ids(filterCandidates(CANDIDATES, { skills: ['Python'] })), ['1', '3']);
});

test('activeFilterChips labels each active filter and skips empty ones', () => {
  assert.deepEqual(activeFilterChips(EMPTY_FILTERS), []);
  const chips = activeFilterChips({
    ...EMPTY_FILTERS,
    keywords: 'React',
    location: 'תל אביב',
    experience: '3',
    salary: '20000-30000',
    workType: 'היברידי',
    availability: 'זמין מיידית',
    skills: ['Node.js'],
  });
  assert.deepEqual(chips, [
    { key: 'keywords', label: 'React' },
    { key: 'location', label: 'תל אביב' },
    { key: 'experience', label: '3+ שנים' },
    { key: 'salary', label: '20,000-30,000 ₪' },
    { key: 'workType', label: 'היברידי' },
    { key: 'availability', label: 'זמין מיידית' },
    { key: 'skills:Node.js', label: 'Node.js' },
  ]);
});

test('removeFilter clears only the chip filter, without mutating input', () => {
  const filters = { ...EMPTY_FILTERS, location: 'חיפה', skills: ['React', 'Vue'] };
  const withoutLocation = removeFilter(filters, 'location');
  assert.equal(withoutLocation.location, '');
  assert.deepEqual(withoutLocation.skills, ['React', 'Vue']);
  assert.deepEqual(removeFilter(filters, 'skills:React').skills, ['Vue']);
  assert.equal(filters.location, 'חיפה');
  assert.deepEqual(filters.skills, ['React', 'Vue']);
  assert.deepEqual(removeFilter(filters, 'nope'), { ...filters, skills: ['React', 'Vue'] });
});
