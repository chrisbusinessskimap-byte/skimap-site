import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fmtKm, fmtDuration } from '../src/data/format.ts';

test('chilometri di un giro: un decimale, col separatore della lingua', () => {
  assert.equal(fmtKm(23269, 'it'), '23,3 km');
  assert.equal(fmtKm(23269, 'en'), '23.3 km');
  assert.equal(fmtKm(23269, 'de'), '23,3 km');
});

test('durata di un giro: ore e minuti interi, senza tilde', () => {
  assert.equal(fmtDuration(124.4), '2 h 4 min');
  assert.equal(fmtDuration(45), '45 min');
  assert.equal(fmtDuration(120), '2 h');
});
