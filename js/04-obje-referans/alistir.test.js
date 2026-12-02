import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  get,
  setClone,
  keysManual,
  countOwnKeys,
  mergeShallow,
  shallowEqual,
  pickKeys,
} from './alistir.js';

test('gözlem: atama aynı referansı paylaşır', () => {
  const a = { x: 1 };
  const b = a;
  b.x = 2;
  assert.equal(a.x, 2);
  assert.equal(a === b, true);
});

test('gözlem: primitive kopyalanır', () => {
  let a = 1;
  let b = a;
  b = 2;
  assert.equal(a, 1);
});

test('gözlem: JSON.stringify prototipe bakmaz', () => {
  const proto = { status: 'departed' };
  const trip = Object.create(proto);
  trip.id = 't1';
  assert.equal(trip.status, 'departed');
  assert.equal(JSON.parse(JSON.stringify(trip)).status, undefined);
  assert.equal(JSON.parse(JSON.stringify(trip)).id, 't1');
});

test('get', () => {
  assert.equal(get({ x: 1 }, 'x'), 1);
  assert.equal(get({ x: 1 }, 'y'), undefined);
  assert.equal(get({ x: 0 }, 'x'), 0);
});

test('setClone orijinali değiştirmez', () => {
  const a = { x: 1, y: 2 };
  const b = setClone(a, 'x', 9);
  assert.deepEqual(a, { x: 1, y: 2 });
  assert.deepEqual(b, { x: 9, y: 2 });
  assert.notEqual(b, a);
});

test('keysManual ve countOwnKeys', () => {
  const obj = { a: 1, b: 2 };
  assert.deepEqual(keysManual(obj), ['a', 'b']);
  assert.equal(countOwnKeys(obj), 2);
  assert.deepEqual(keysManual({}), []);
  assert.equal(countOwnKeys({}), 0);
});

test('mergeShallow kaynakları bozmaz', () => {
  const a = { a: 1, b: 2 };
  const b = { b: 9, c: 3 };
  assert.deepEqual(mergeShallow(a, b), { a: 1, b: 9, c: 3 });
  assert.deepEqual(a, { a: 1, b: 2 });
  assert.deepEqual(b, { b: 9, c: 3 });
});

test('shallowEqual', () => {
  assert.equal(shallowEqual({ a: 1 }, { a: 1 }), true);
  assert.equal(shallowEqual({ a: 1 }, { a: 2 }), false);
  assert.equal(shallowEqual({ a: 1 }, { a: 1, b: 2 }), false);
  assert.equal(shallowEqual({}, {}), true);
  const inner = { z: 1 };
  assert.equal(shallowEqual({ inner }, { inner }), true);
  assert.equal(shallowEqual({ inner }, { inner: { z: 1 } }), false);
});

test('pickKeys', () => {
  const obj = { a: 1, b: 2, c: 3 };
  assert.deepEqual(pickKeys(obj, ['a', 'c', 'z']), { a: 1, c: 3 });
  assert.deepEqual(pickKeys(obj, []), {});
  assert.deepEqual(obj, { a: 1, b: 2, c: 3 });
});
