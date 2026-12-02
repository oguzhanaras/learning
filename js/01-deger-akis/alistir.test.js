import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  add,
  isEven,
  max2,
  clamp,
  letterGrade,
  sumTo,
  countOdds,
  repeatString,
  absolute,
  fizzBuzz,
} from './alistir.js';

test('gözlem: === tip de bakar, == bakmaz', () => {
  assert.equal(1 === '1', false);
  assert.equal(1 == '1', true);
});

test('gözlem: 0 falsy — if (0) gövdeye girmez', () => {
  let girdi = false;
  if (0) girdi = true;
  assert.equal(girdi, false);
});

test('add: 2+3=5', () => {
  assert.equal(add(2, 3), 5);
});

test('add: negatif ve sıfır', () => {
  assert.equal(add(-1, 1), 0);
  assert.equal(add(0, 0), 0);
});

test('isEven', () => {
  assert.equal(isEven(0), true);
  assert.equal(isEven(2), true);
  assert.equal(isEven(3), false);
  assert.equal(isEven(-4), true);
  assert.equal(isEven(-3), false);
});

test('max2', () => {
  assert.equal(max2(3, 8), 8);
  assert.equal(max2(8, 3), 8);
  assert.equal(max2(5, 5), 5);
  assert.equal(max2(-1, -4), -1);
});

test('clamp: içeride, altta, üstte', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-2, 0, 10), 0);
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test('letterGrade', () => {
  assert.equal(letterGrade(100), 'A');
  assert.equal(letterGrade(90), 'A');
  assert.equal(letterGrade(89), 'B');
  assert.equal(letterGrade(80), 'B');
  assert.equal(letterGrade(70), 'C');
  assert.equal(letterGrade(60), 'D');
  assert.equal(letterGrade(59), 'F');
  assert.equal(letterGrade(0), 'F');
  assert.equal(letterGrade(-1), null);
  assert.equal(letterGrade(101), null);
});

test('sumTo', () => {
  assert.equal(sumTo(0), 0);
  assert.equal(sumTo(-3), 0);
  assert.equal(sumTo(1), 1);
  assert.equal(sumTo(4), 10);
});

test('countOdds', () => {
  assert.equal(countOdds(1, 5), 3);
  assert.equal(countOdds(2, 2), 0);
  assert.equal(countOdds(3, 3), 1);
  assert.equal(countOdds(5, 1), 0);
  assert.equal(countOdds(0, 4), 2);
});

test('repeatString', () => {
  assert.equal(repeatString('ab', 3), 'ababab');
  assert.equal(repeatString('x', 1), 'x');
  assert.equal(repeatString('x', 0), '');
  assert.equal(repeatString('x', -1), '');
  assert.equal(repeatString('', 5), '');
});

test('absolute', () => {
  assert.equal(absolute(-4), 4);
  assert.equal(absolute(4), 4);
  assert.equal(absolute(0), 0);
});

test('fizzBuzz', () => {
  assert.deepEqual(fizzBuzz(0), []);
  assert.deepEqual(fizzBuzz(-2), []);
  assert.deepEqual(fizzBuzz(5), ['1', '2', 'Fizz', '4', 'Buzz']);
  assert.deepEqual(fizzBuzz(15)[14], 'FizzBuzz');
  assert.deepEqual(fizzBuzz(15)[2], 'Fizz');
  assert.deepEqual(fizzBuzz(15)[4], 'Buzz');
});
