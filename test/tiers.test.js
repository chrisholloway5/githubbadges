import test from 'node:test';
import assert from 'node:assert/strict';
import { progress } from '../src/tiers.js';

test('a count below the first threshold has not earned the badge', () => {
  assert.deepEqual(progress('Galaxy Brain', 0), { multiplier: 0, next: { multiplier: 1, at: 2, remaining: 2 } });
});

test('a count exactly on a threshold earns that tier', () => {
  assert.deepEqual(progress('Pair Extraordinaire', 10), { multiplier: 2, next: { multiplier: 3, at: 24, remaining: 14 } });
});

test('the top tier has nothing after it', () => {
  assert.deepEqual(progress('Pull Shark', 2000), { multiplier: 4, next: null });
});

test('a badge without tiers is earned once', () => {
  assert.deepEqual(progress('Public Sponsor', 1), { multiplier: 1, next: null });
});

test('an unknown badge is an error, not a silent zero', () => {
  assert.throws(() => progress('Mars 2020 Contributor', 1), /Unknown achievement/);
});
