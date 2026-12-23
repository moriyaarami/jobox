import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatSalary } from '../src/lib/candidates.js';

test('formatSalary unifies currency to shekels', () => {
  assert.equal(formatSalary('28,000-35,000 ₪'), '28,000-35,000 ₪');
  assert.equal(formatSalary('10000-15000'), '10,000-15,000 ₪');
  assert.equal(formatSalary('$20,000'), '20,000 ₪');
  assert.equal(formatSalary('30000+'), '30,000+ ₪');
  assert.equal(formatSalary(''), '');
  assert.equal(formatSalary(null), '');
});
