import { BOOKINGS, ROOM } from './data.js';
import { checkAvailability, messageFor } from './availability.js';

const $ = (id) => document.getElementById(id);

function renderBookings() {
  const list = $('bookings');
  list.replaceChildren();
  for (const b of BOOKINGS) {
    const li = document.createElement('li');
    // textContent (never innerHTML) — output encoding against XSS.
    li.textContent = `${b.id}: ${b.start.replace('T', ' ')} – ${b.end.slice(11)} · ${b.title}`;
    list.append(li);
  }
}

function onSubmit(event) {
  event.preventDefault();
  const input = {
    start: $('start').value,
    durationMin: $('duration').value,
    blocked: $('blocked').checked,
  };
  const result = checkAvailability(input, BOOKINGS);
  const out = $('result');
  out.className = 'result ' + (result.available ? 'ok' : (result.reason === 'OVERLAP' || result.reason === 'ROOM_BLOCKED') ? 'busy' : 'error');
  $('decision').textContent = result.available ? 'Available' : (out.classList.contains('error') ? 'Invalid input' : 'Unavailable');
  $('reason').textContent = `Reason code: ${result.reason}`;
  $('message').textContent = messageFor(result);
}

$('room-name').textContent = ROOM.name;
renderBookings();
$('form').addEventListener('submit', onSubmit);
