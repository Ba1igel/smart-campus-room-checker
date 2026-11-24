import { validateInput } from './validation.js';

const MINUTE = 60 * 1000;

// Half-open intervals [start, end): a booking ending at 10:30 does not
// conflict with a request starting at 10:30 (T7).
export function overlaps(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && bStart < aEnd;
}

// Pure function: never mutates `bookings` (AC5 / T8).
// Returns { available: boolean, reason: string, conflict?: booking }.
export function checkAvailability(input, bookings, now = new Date()) {
  const v = validateInput(input, now);
  if (!v.ok) return { available: false, reason: v.reason };

  if (input.blocked === true) {
    return { available: false, reason: 'ROOM_BLOCKED' }; // AC4
  }

  const reqStart = v.start.getTime();
  const reqEnd = reqStart + v.durationMin * MINUTE;

  const conflict = bookings.find((b) =>
    overlaps(reqStart, reqEnd, new Date(b.start).getTime(), new Date(b.end).getTime()),
  );
  if (conflict) {
    return { available: false, reason: 'OVERLAP', conflict }; // AC3
  }

  return { available: true, reason: 'AVAILABLE' };
}

export const MESSAGES = Object.freeze({
  AVAILABLE: 'Available — the room is free for this time.',
  OVERLAP: 'Unavailable — this time overlaps an existing booking.',
  ROOM_BLOCKED: 'Unavailable — the room is blocked (e.g. maintenance).',
  START_IN_PAST: 'Please choose a start time in the future.',
  INVALID_START: 'Please enter a valid start date and time.',
  INVALID_DURATION: 'Duration must be a whole number from 1 to 120 minutes.',
});

export function messageFor(result) {
  let msg = MESSAGES[result.reason] ?? 'Unknown result.';
  if (result.reason === 'OVERLAP' && result.conflict) {
    const s = result.conflict.start.slice(11);
    const e = result.conflict.end.slice(11);
    msg += ` Conflicts with ${result.conflict.id} (${s}–${e}).`;
  }
  return msg;
}
