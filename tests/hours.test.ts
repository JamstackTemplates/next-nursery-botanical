import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, parseOpeningHours, validateHours, weeklyHoursLabel, type SpecialDate } from '../lib/hours.ts';

const hours = parseOpeningHours('Mo-Sa 08:00–17:30; Su 10:00–16:00');
const specialDates: SpecialDate[] = [
  { date: '2026-12-24', closed: false, opens: '08:00', closes: '14:00', note: 'Christmas Eve' },
  { date: '2026-12-25', closed: true, note: 'Christmas' },
  { date: '2027-01-01', closed: true, note: "New Year's Day" },
];
const atDenver = (isoUtc: string) =>
  openingLabel(hours, 'America/Denver', new Date(isoUtc), specialDates);

test('weekday boundaries (07:59/08:00, 17:29/17:30) and 30-minute closes-soon window in America/Denver', () => {
  // Tuesday 2026-11-17 is MST (UTC-7): 08:00 = 15:00Z, 17:00 = 00:00Z (Nov 18), 17:30 = 00:30Z (Nov 18)
  assert.equal(atDenver('2026-11-17T14:59:00Z'), 'Closed · opens 8 am today');
  assert.equal(atDenver('2026-11-17T15:00:00Z'), 'Open now · until 5:30 pm');
  assert.equal(atDenver('2026-11-17T23:59:00Z'), 'Open now · until 5:30 pm');
  assert.equal(atDenver('2026-11-18T00:00:00Z'), 'Closes soon · 5:30 pm');
  assert.equal(atDenver('2026-11-18T00:29:00Z'), 'Closes soon · 5:30 pm');
  assert.equal(atDenver('2026-11-18T00:30:00Z'), 'Closed · opens 8 am Wednesday');
});

test('Sunday 10:00–16:00 and wrap to Monday 8 am', () => {
  // Sunday 2026-11-22 is MST (UTC-7): 10:00 = 17:00Z, 15:30 = 22:30Z, 16:00 = 23:00Z
  assert.equal(atDenver('2026-11-22T16:59:00Z'), 'Closed · opens 10 am today');
  assert.equal(atDenver('2026-11-22T17:00:00Z'), 'Open now · until 4 pm');
  assert.equal(atDenver('2026-11-22T22:30:00Z'), 'Closes soon · 4 pm');
  assert.equal(atDenver('2026-11-22T23:00:00Z'), 'Closed · opens 8 am Monday');
});

test('holiday special dates: Dec 24 early close, Dec 25 Christmas, Jan 1 New Year', () => {
  // Thu 2026-12-24 (MST, UTC-7): 08:00–14:00 (15:00Z–21:00Z); next open day skips Dec 25 -> Saturday
  assert.equal(atDenver('2026-12-24T20:29:00Z'), 'Open now · until 2 pm');
  assert.equal(atDenver('2026-12-24T20:30:00Z'), 'Closes soon · 2 pm');
  assert.equal(atDenver('2026-12-24T21:00:00Z'), 'Closed · opens 8 am Saturday');

  // Fri 2026-12-25: closed all day
  assert.equal(atDenver('2026-12-25T18:00:00Z'), 'Closed today for Christmas');

  // Fri 2027-01-01: closed all day
  assert.equal(atDenver('2027-01-01T18:00:00Z'), "Closed today for New Year's Day");
});

test('DST transitions in America/Denver on 2026-11-01 (fall back) and 2027-03-14 (spring forward)', () => {
  // 2026-11-01 (Sun): clocks fall back to MST (UTC-7) at 02:00 -> 10:00 local is 17:00Z
  assert.equal(atDenver('2026-11-01T16:59:00Z'), 'Closed · opens 10 am today');
  assert.equal(atDenver('2026-11-01T17:00:00Z'), 'Open now · until 4 pm');

  // 2027-03-14 (Sun): clocks spring forward to MDT (UTC-6) at 02:00 -> 10:00 local is 16:00Z
  assert.equal(atDenver('2027-03-14T15:59:00Z'), 'Closed · opens 10 am today');
  assert.equal(atDenver('2027-03-14T16:00:00Z'), 'Open now · until 4 pm');
});

test('missing/invalid zones stay neutral and invalid schedules name the weekday to fix', () => {
  assert.equal(openingLabel(hours, '', new Date('2026-11-17T16:00:00Z')), 'Yard hours');
  assert.equal(openingLabel(hours, 'Mars/Base', new Date('2026-11-17T16:00:00Z')), 'Yard hours');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC', new Date('2026-11-17T16:00:00Z')), 'Closed · see yard hours');

  assert.doesNotThrow(() => validateHours(hours, specialDates));
  for (const opens of ['24:00', '9:00', '18:00']) {
    assert.throws(
      () => validateHours(hours.map(x => (x.day === 'Tuesday' ? { ...x, opens } : x))),
      /Tuesday/,
    );
  }
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(
    () => validateHours(hours.map(x => (x.day === 'Tuesday' ? { ...x, closes: undefined } : x))),
    /Tuesday/,
  );
});

test('footer hours group only adjacent days and omit a missing schedule', () => {
  assert.equal(weeklyHoursLabel(hours), 'Mon–Sat 8 am–5:30 pm · Sun 10 am–4 pm');
  assert.equal(weeklyHoursLabel(parseOpeningHours('Mo 09:00–17:00; We 09:00–17:00')), 'Mon 9 am–5 pm · Wed 9 am–5 pm');
  assert.equal(weeklyHoursLabel(parseOpeningHours('')), '');
  assert.equal(openingLabel([], 'America/Halifax'), 'Yard hours');
});
