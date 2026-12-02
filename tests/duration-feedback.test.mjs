// Regression tests for Issue #1 / Issue #2: feedback for durations above 120 minutes.
// Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BOOKINGS } from '../src/data.js';
import { checkAvailability, messageFor, MESSAGES } from '../src/availability.js';

const NOW = new Date('2026-11-24T12:00');
const check = (start, durationMin, blocked = false) =>
  checkAvailability({ start, durationMin, blocked }, BOOKINGS, NOW);

test('R1 121 minutes -> INVALID_DURATION with a message that names the limit', () => {
  const r = check('2026-12-01T13:30', 121);
  assert.equal(r.available, false);
  assert.equal(r.reason, 'INVALID_DURATION'); // reason code unchanged
  assert.equal(r.detail, 'TOO_LONG');
  assert.equal(r.requestedMin, 121);
  const msg = messageFor(r);
  assert.match(msg, /121 minutes/);
  assert.match(msg, /at most 120 minutes/);
});

test('R2 120 minutes (upper boundary) is still accepted', () => {
  // 13:00-15:00 touches BK-2 (ends 13:00) and BK-3 (starts 15:00) but overlaps neither.
  assert.deepEqual(check('2026-12-01T13:00', 120), { available: true, reason: 'AVAILABLE' });
});

test('R3 0 minutes keeps the general duration message', () => {
  const r = check('2026-12-01T13:30', 0);
  assert.deepEqual(r, { available: false, reason: 'INVALID_DURATION' });
  assert.equal(messageFor(r), MESSAGES.INVALID_DURATION);
});

test('R4 non-integer and empty durations keep the general message', () => {
  for (const d of ['90.5', '', 'abc']) {
    const r = check('2026-12-01T13:30', d);
    assert.equal(r.reason, 'INVALID_DURATION');
    assert.equal(r.detail, undefined);
    assert.equal(messageFor(r), MESSAGES.INVALID_DURATION);
  }
});

test('R5 validation runs before blocked/overlap checks (decision order unchanged)', () => {
  assert.equal(check('2026-12-01T09:30', 121).reason, 'INVALID_DURATION'); // would overlap BK-1
  assert.equal(check('2026-12-01T13:30', 121, true).reason, 'INVALID_DURATION'); // blocked room
});

test('R6 bookings are unchanged after invalid-duration checks', () => {
  const before = JSON.stringify(BOOKINGS);
  check('2026-12-01T13:30', 121);
  check('2026-12-01T13:30', 0);
  assert.equal(JSON.stringify(BOOKINGS), before);
});
