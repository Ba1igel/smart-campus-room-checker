import { MAX_DURATION_MIN } from './data.js';

// Validates raw user input. Returns { ok: true, start: Date, durationMin: number }
// or { ok: false, reason: <code> }.
export function validateInput({ start, durationMin }, now = new Date()) {
  const startDate = start instanceof Date ? start : new Date(String(start ?? ''));
  if (!start || Number.isNaN(startDate.getTime())) {
    return { ok: false, reason: 'INVALID_START' };
  }
  if (startDate.getTime() <= now.getTime()) {
    return { ok: false, reason: 'START_IN_PAST' }; // AC1
  }

  const raw = String(durationMin ?? '').trim();
  const duration = Number(raw);
  if (Number.isInteger(duration) && duration > MAX_DURATION_MIN) {
    // Same reason code as before; `detail` only lets the UI explain the limit (Issue #1).
    return { ok: false, reason: 'INVALID_DURATION', detail: 'TOO_LONG', requestedMin: duration }; // AC2, AC6
  }
  if (raw === '' || !Number.isInteger(duration) || duration <= 0) {
    return { ok: false, reason: 'INVALID_DURATION' }; // AC2
  }

  return { ok: true, start: startDate, durationMin: duration };
}
