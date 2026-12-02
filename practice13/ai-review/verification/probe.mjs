// Reproducible probe for AI review findings F1, F4, F7.
// Run from the repo root: node practice13/ai-review/verification/probe.mjs
import { checkAvailability, messageFor } from '../../../src/availability.js';

const NOW = new Date('2026-11-24T12:00');
const inputs = ['121', '120', '0', '-5', '90.5', '', 'abc', '121.0', '121 ', ' 121', '999999', '1e21', '1e999', 'Infinity', '<b>121</b>'];

for (const d of inputs) {
  const r = checkAvailability({ start: '2026-12-01T13:00', durationMin: d }, [], NOW);
  console.log(`${JSON.stringify(d).padEnd(14)} -> ${r.reason.padEnd(16)} ${(r.detail ?? '-').padEnd(8)} | ${messageFor(r)}`);
}
