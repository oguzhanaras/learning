import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  applyDiscount,
  withDefault,
  pickFirst,
  times,
  pipe2,
  area,
  formatName,
} from './alistir.js';

test('applyDiscount', () => {
  assert.equal(applyDiscount(100, 10), 90);
  assert.equal(applyDiscount(100, 0), 100);
  assert.equal(applyDiscount(100, 100), 0);
  assert.equal(applyDiscount(100, -1), 100);
  assert.equal(applyDiscount(100, 101), 100);
});

test('withDefault: 0 ve boş string düşmez', () => {
  assert.equal(withDefault(null, 5), 5);
  assert.equal(withDefault(undefined, 5), 5);
  assert.equal(withDefault(0, 5), 0);
  assert.equal(withDefault('', 'x'), '');
  assert.equal(withDefault(false, true), false);
  assert.equal(withDefault('a', 'b'), 'a');
});

test('pickFirst', () => {
  assert.equal(pickFirst(null, 0, 2), 0);
  assert.equal(pickFirst(undefined, null, 'a'), 'a');
  assert.equal(pickFirst(1, 2, 3), 1);
  assert.equal(pickFirst(null, undefined, null), undefined);
});

test('times', () => {
  assert.deepEqual(times(3, (i) => i * 2), [0, 2, 4]);
  assert.deepEqual(times(0, (i) => i), []);
  assert.deepEqual(times(-2, (i) => i), []);
  let cagri = 0;
  times(4, () => {
    cagri += 1;
  });
  assert.equal(cagri, 4);
});

test('pipe2', () => {
  const double = (n) => n * 2;
  const inc = (n) => n + 1;
  assert.equal(pipe2(double, inc)(3), 7);
  assert.equal(pipe2(inc, double)(3), 8);
});

test('area', () => {
  assert.equal(area({ width: 3, height: 4 }), 12);
  assert.equal(area({ width: 0, height: 10 }), 0);
});

test('formatName', () => {
  assert.equal(formatName('Ada', 'Lovelace'), 'Ada Lovelace');
  assert.equal(formatName('Ada', 'Lovelace', { upper: true }), 'ADA LOVELACE');
  assert.equal(formatName('Ada', 'Lovelace', { upper: false }), 'Ada Lovelace');
});
