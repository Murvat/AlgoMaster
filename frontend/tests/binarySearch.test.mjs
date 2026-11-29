import assert from 'node:assert/strict';
import test from 'node:test';
import { binarySearch } from '../src/features/catalog/binarySearch.ts';

test('finds the first, middle, and last positions', () => {
  const values = [2, 5, 8, 12, 16, 23, 38];
  assert.equal(binarySearch(values, 2), 0);
  assert.equal(binarySearch(values, 12), 3);
  assert.equal(binarySearch(values, 38), 6);
});

test('returns -1 for missing targets and empty input', () => {
  assert.equal(binarySearch([], 1), -1);
  for (const target of [-1, 4, 10]) {
    assert.equal(binarySearch([0, 2, 5], target), -1);
  }
});

test('handles a singleton, negative values, and duplicates', () => {
  assert.equal(binarySearch([-2], -2), 0);
  assert.equal(binarySearch([-2], 0), -1);
  const values = [-8, -3, -3, 0];
  assert.equal(values[binarySearch(values, -3)], -3);
});
