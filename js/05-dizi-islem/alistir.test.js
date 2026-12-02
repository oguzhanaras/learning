import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  mapManual,
  filterManual,
  reduceManual,
  unique,
  groupBy,
  chunk,
  pluck,
  indexBy,
  flatten1,
} from './alistir.js';

test('mapManual', () => {
  assert.deepEqual(mapManual([1, 2, 3], (x) => x * 2), [2, 4, 6]);
  assert.deepEqual(mapManual([], (x) => x), []);
  assert.deepEqual(
    mapManual(['a', 'b'], (x, i) => x + i),
    ['a0', 'b1'],
  );
});

test('filterManual', () => {
  assert.deepEqual(
    filterManual([1, 2, 3, 4], (x) => x % 2 === 0),
    [2, 4],
  );
  assert.deepEqual(
    filterManual([1, 3], (x) => x % 2 === 0),
    [],
  );
});

test('reduceManual', () => {
  assert.equal(
    reduceManual([1, 2, 3], (acc, x) => acc + x, 0),
    6,
  );
  assert.equal(
    reduceManual([], (acc, x) => acc + x, 10),
    10,
  );
  assert.deepEqual(
    reduceManual(['a', 'b'], (acc, x) => acc.concat(x), []),
    ['a', 'b'],
  );
});

test('unique sıra korunur', () => {
  assert.deepEqual(unique([1, 2, 1, 3, 2]), [1, 2, 3]);
  assert.deepEqual(unique([]), []);
  assert.deepEqual(unique(['a', 'a', 'a']), ['a']);
});

test('groupBy', () => {
  const items = [
    { t: 'a', n: 1 },
    { t: 'b', n: 2 },
    { t: 'a', n: 3 },
  ];
  const grouped = groupBy(items, (x) => x.t);
  assert.deepEqual(
    grouped.a.map((x) => x.n),
    [1, 3],
  );
  assert.deepEqual(
    grouped.b.map((x) => x.n),
    [2],
  );
  assert.deepEqual(groupBy([], (x) => x), {});
});

test('chunk', () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(chunk([1, 2, 3], 3), [[1, 2, 3]]);
  assert.deepEqual(chunk([1, 2, 3], 5), [[1, 2, 3]]);
  assert.deepEqual(chunk([1, 2], 0), []);
  assert.deepEqual(chunk([1, 2], -1), []);
  assert.deepEqual(chunk([], 2), []);
});

test('pluck', () => {
  assert.deepEqual(pluck([{ a: 1 }, { a: 2 }], 'a'), [1, 2]);
  assert.deepEqual(pluck([{ a: 1 }, {}], 'a'), [1, undefined]);
  assert.deepEqual(pluck([], 'a'), []);
});

test('indexBy son görülen kazanır', () => {
  const rows = [
    { id: 'a', n: 1 },
    { id: 'b', n: 2 },
    { id: 'a', n: 9 },
  ];
  const byId = indexBy(rows, 'id');
  assert.equal(byId.a.n, 9);
  assert.equal(byId.b.n, 2);
});

test('flatten1 bir seviye', () => {
  assert.deepEqual(flatten1([1, [2, 3], 4]), [1, 2, 3, 4]);
  assert.deepEqual(flatten1([1, [2, [3]], 4]), [1, 2, [3], 4]);
  assert.deepEqual(flatten1([]), []);
  assert.deepEqual(flatten1([1, 2]), [1, 2]);
});
