// Run: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BOOKINGS } from '../src/data.js';
import { checkAvailability } from '../src/availability.js';

// Fixed "now" so results are reproducible.
const NOW = new Date('2026-11-24T12:00');
const check = (start, durationMin, blocked = false) =>
  checkAvailability({ start, durationMin, blocked }, BOOKINGS, NOW);

test('T1 valid free interval -> Available', () => {
  assert.deepEqual(check('2026-12-01T13:30', 60), { available: true, reason: 'AVAILABLE' });
});

test('T2 overlap with existing booking -> Unavailable', () => {
  const r = check('2026-12-01T09:30', 30);
  assert.equal(r.available, false);
  assert.equal(r.reason, 'OVERLAP');
  assert.equal(r.conflict.id, 'BK-1');
});

test('T3 blocked room -> Unavailable', () => {
  assert.deepEqual(check('2026-12-01T13:30', 60, true), { available: false, reason: 'ROOM_BLOCKED' });
});

test('T4 duration = 0 -> validation error', () => {
  assert.equal(check('2026-12-01T13:30', 0).reason, 'INVALID_DURATION');
});

test('T5 duration = 121 -> validation error', () => {
  assert.equal(check('2026-12-01T13:30', 121).reason, 'INVALID_DURATION');
});

test('T6 past start time -> validation error', () => {
  assert.equal(check('2026-11-20T10:00', 60).reason, 'START_IN_PAST');
});

test('T7 adjacent non-overlapping interval -> Available', () => {
  // BK-1 ends 10:30, BK-2 starts 12:00 — request 10:30–12:00 touches both.
  assert.deepEqual(check('2026-12-01T10:30', 90), { available: true, reason: 'AVAILABLE' });
});

test('T8 booking data unchanged after checks', () => {
  const before = JSON.stringify(BOOKINGS);
  for (const [s, d, b] of [['2026-12-01T13:30', 60], ['2026-12-01T09:30', 30], ['2026-12-01T13:30', 60, true], ['2026-12-01T10:30', 90]]) {
    check(s, d, b);
  }
  assert.equal(JSON.stringify(BOOKINGS), before);
  assert.equal(BOOKINGS.length, 3);
});

test('extra: XSS-like input is rejected as invalid, not executed', () => {
  assert.equal(check('<script>alert(1)</script>', 60).reason, 'INVALID_START');
  assert.equal(check('2026-12-01T13:30', '60<img src=x>').reason, 'INVALID_DURATION');
});
