import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  uniqueSet,
  frequency,
  hasOverlap,
  firstDuplicate,
  Stack,
  Queue,
} from './alistir.js';

test('uniqueSet', () => {
  assert.deepEqual(uniqueSet([1, 2, 1, 3, 2]), [1, 2, 3]);
  assert.deepEqual(uniqueSet([]), []);
});

test('frequency Map döner', () => {
  const map = frequency(['a', 'b', 'a', 'a']);
  assert.equal(map instanceof Map, true);
  assert.equal(map.get('a'), 3);
  assert.equal(map.get('b'), 1);
  assert.equal(map.has('c'), false);
  assert.equal(frequency([]).size, 0);
});

test('hasOverlap', () => {
  assert.equal(hasOverlap([1, 2, 3], [3, 4]), true);
  assert.equal(hasOverlap([1, 2], [3, 4]), false);
  assert.equal(hasOverlap([], [1]), false);
  assert.equal(hasOverlap([1], []), false);
});

test('firstDuplicate', () => {
  assert.equal(firstDuplicate([1, 2, 3, 2, 1]), 2);
  assert.equal(firstDuplicate([1, 2, 3]), undefined);
  assert.equal(firstDuplicate([]), undefined);
  assert.equal(firstDuplicate(['a', 'b', 'a']), 'a');
});

test('Stack LIFO', () => {
  const s = new Stack();
  assert.equal(s.isEmpty(), true);
  assert.equal(s.size(), 0);
  assert.equal(s.pop(), undefined);
  assert.equal(s.peek(), undefined);
  s.push(1);
  s.push(2);
  s.push(3);
  assert.equal(s.size(), 3);
  assert.equal(s.peek(), 3);
  assert.equal(s.pop(), 3);
  assert.equal(s.pop(), 2);
  assert.equal(s.peek(), 1);
  assert.equal(s.pop(), 1);
  assert.equal(s.isEmpty(), true);
});

test('Queue FIFO', () => {
  const q = new Queue();
  assert.equal(q.isEmpty(), true);
  assert.equal(q.dequeue(), undefined);
  assert.equal(q.peek(), undefined);
  q.enqueue('a');
  q.enqueue('b');
  q.enqueue('c');
  assert.equal(q.size(), 3);
  assert.equal(q.peek(), 'a');
  assert.equal(q.dequeue(), 'a');
  assert.equal(q.dequeue(), 'b');
  assert.equal(q.peek(), 'c');
  assert.equal(q.dequeue(), 'c');
  assert.equal(q.isEmpty(), true);
});
