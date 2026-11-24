// Fictional data only — no real people, no production database.
// Times are local time (Asia/Almaty, UTC+5).

export const ROOM = Object.freeze({
  id: 'B-204',
  name: 'Smart Campus Room B-204 (fictional)',
});

export const MAX_DURATION_MIN = 120;

export const BOOKINGS = Object.freeze([
  Object.freeze({ id: 'BK-1', start: '2026-12-01T09:00', end: '2026-12-01T10:30', title: 'Lecture (fictional)' }),
  Object.freeze({ id: 'BK-2', start: '2026-12-01T12:00', end: '2026-12-01T13:00', title: 'Club meeting (fictional)' }),
  Object.freeze({ id: 'BK-3', start: '2026-12-01T15:00', end: '2026-12-01T16:00', title: 'Seminar (fictional)' }),
]);
