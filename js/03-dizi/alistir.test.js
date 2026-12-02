import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  last,
  penultimate,
  includesManual,
  sumArray,
  cloneArray,
  pushAll,
  withoutIndex,
  reverseCopy,
} from './alistir.js';

test('last', () => {
  assert.equal(last([1, 2, 3]), 3);
  assert.equal(last(['a']), 'a');
  assert.equal(last([]), undefined);
});

test('penultimate', () => {
  assert.equal(penultimate([1, 2, 3]), 2);
  assert.equal(penultimate([1]), undefined);
  assert.equal(penultimate([]), undefined);
});

test('includesManual', () => {
  assert.equal(includesManual([1, 2, 3], 2), true);
  assert.equal(includesManual([1, 2, 3], 4), false);
  assert.equal(includesManual([], 1), false);
  assert.equal(includesManual([0], 0), true);
});

test('sumArray', () => {
  assert.equal(sumArray([1, 2, 3]), 6);
  assert.equal(sumArray([]), 0);
  assert.equal(sumArray([-1, 1]), 0);
});

test('cloneArray: yeni referans, aynı değer', () => {
  const a = [1, 2, 3];
  const b = cloneArray(a);
  assert.deepEqual(b, [1, 2, 3]);
  assert.notEqual(b, a);
  b.push(4);
  assert.deepEqual(a, [1, 2, 3]);
});

test('pushAll: aynı referansı mutate eder', () => {
  const target = [1];
  const result = pushAll(target, [2, 3]);
  assert.equal(result, target);
  assert.deepEqual(target, [1, 2, 3]);
  const emptyItems = pushAll([1], []);
  assert.deepEqual(emptyItems, [1]);
});

test('withoutIndex', () => {
  const a = [10, 20, 30];
  assert.deepEqual(withoutIndex(a, 1), [10, 30]);
  assert.deepEqual(a, [10, 20, 30]);
  assert.deepEqual(withoutIndex(a, 0), [20, 30]);
  assert.deepEqual(withoutIndex(a, 2), [10, 20]);
  const copy = withoutIndex(a, -1);
  assert.deepEqual(copy, [10, 20, 30]);
  assert.notEqual(copy, a);
  assert.deepEqual(withoutIndex(a, 99), [10, 20, 30]);
  assert.deepEqual(withoutIndex([], 0), []);
});

test('reverseCopy orijinali bozmaz', () => {
  const a = [1, 2, 3];
  assert.deepEqual(reverseCopy(a), [3, 2, 1]);
  assert.deepEqual(a, [1, 2, 3]);
  assert.deepEqual(reverseCopy([]), []);
  assert.deepEqual(reverseCopy([7]), [7]);
});
