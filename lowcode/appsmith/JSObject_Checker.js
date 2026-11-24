// Appsmith JS Object — name it: Checker
// Paste this whole file into: Queries/JS → + New JS Object → rename to "Checker".
// Widgets expected on the page:
//   StartPicker   (Datepicker, date format with time, e.g. "YYYY-MM-DD HH:mm")
//   DurationInput (Input, data type: Number)
//   BlockedSwitch (Switch, label "Room is blocked")
//   CheckButton   (Button, onClick → {{Checker.check()}})
//   DecisionText, MessageText, ReasonText (Text widgets)
//   BookingsTable (Table, Table data → {{Checker.bookings}})
export default {
  MAX_DURATION_MIN: 120,

  // Same fictional bookings as the code-based version.
  bookings: [
    { id: 'BK-1', start: '2026-12-01T09:00', end: '2026-12-01T10:30', title: 'Lecture (fictional)' },
    { id: 'BK-2', start: '2026-12-01T12:00', end: '2026-12-01T13:00', title: 'Club meeting (fictional)' },
    { id: 'BK-3', start: '2026-12-01T15:00', end: '2026-12-01T16:00', title: 'Seminar (fictional)' },
  ],

  messages: {
    AVAILABLE: 'Available — the room is free for this time.',
    OVERLAP: 'Unavailable — this time overlaps an existing booking.',
    ROOM_BLOCKED: 'Unavailable — the room is blocked (e.g. maintenance).',
    START_IN_PAST: 'Please choose a start time in the future.',
    INVALID_START: 'Please enter a valid start date and time.',
    INVALID_DURATION: 'Duration must be a whole number from 1 to 120 minutes.',
  },

  evaluate(startValue, durationValue, blocked) {
    const start = new Date(startValue || '');
    if (!startValue || isNaN(start.getTime())) return { available: false, reason: 'INVALID_START' };
    if (start.getTime() <= Date.now()) return { available: false, reason: 'START_IN_PAST' };

    const raw = String(durationValue ?? '').trim();
    const d = Number(raw);
    if (raw === '' || !Number.isInteger(d) || d <= 0 || d > this.MAX_DURATION_MIN) {
      return { available: false, reason: 'INVALID_DURATION' };
    }

    if (blocked === true) return { available: false, reason: 'ROOM_BLOCKED' };

    const s = start.getTime();
    const e = s + d * 60000;
    const conflict = this.bookings.find(
      (b) => s < new Date(b.end).getTime() && new Date(b.start).getTime() < e,
    );
    if (conflict) return { available: false, reason: 'OVERLAP', conflict };
    return { available: true, reason: 'AVAILABLE' };
  },

  check() {
    const r = this.evaluate(StartPicker.selectedDate, DurationInput.text, BlockedSwitch.isSwitchedOn);
    let message = this.messages[r.reason];
    if (r.conflict) message += ` Conflicts with ${r.conflict.id} (${r.conflict.start.slice(11)}–${r.conflict.end.slice(11)}).`;
    const decision = r.available ? 'Available'
      : (r.reason === 'OVERLAP' || r.reason === 'ROOM_BLOCKED') ? 'Unavailable' : 'Invalid input';
    return storeValue('result', { decision, message, reason: r.reason, available: r.available });
  },
};
