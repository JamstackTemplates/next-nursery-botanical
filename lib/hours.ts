/** Weekly opening-hours and holiday special-date model. Time zone stays in site.config.json. */
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = typeof DAYS[number];

export interface OpeningHours {
  /** Every weekday occurs exactly once. */
  day: Day;
  /** Inclusive local HH:MM; omit both times for a closed day. */
  opens?: string;
  /** Exclusive local HH:MM; overnight intervals are deliberately unsupported. */
  closes?: string;
}

export interface SpecialDate {
  /** ISO calendar date YYYY-MM-DD in the business time zone. */
  date: string;
  /** True when the yard is closed all day. */
  closed: boolean;
  /** Inclusive local HH:MM when open with special hours. */
  opens?: string;
  /** Exclusive local HH:MM when open with special hours. */
  closes?: string;
  /** Short holiday or reason label (e.g. 'Christmas'). */
  note: string;
}

export function parseOpeningHours(schedule: string): OpeningHours[] {
  if (!schedule.trim()) return [];
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const hours: OpeningHours[] = DAYS.map(day => ({ day }));
  for (const entry of schedule.split(';')) {
    const match = /^([A-Za-z]{2})(?:-([A-Za-z]{2}))? (\d{2}:\d{2})[–-](\d{2}:\d{2})$/.exec(entry.trim());
    if (!match) throw new Error(`Invalid opening hours: ${entry.trim()}`);
    const [, start, end, opens, closes] = match;
    const first = days.indexOf(start);
    const last = days.indexOf(end ?? start);
    if (first < 0 || last < first) throw new Error(`Invalid opening days: ${entry.trim()}`);
    for (let day = first; day <= last; day++) {
      if (hours[day].opens) throw new Error(`Opening hours repeat ${hours[day].day}`);
      hours[day] = { day: hours[day].day, opens, closes };
    }
  }
  validateHours(hours);
  return hours;
}

const CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const CLOSES_SOON_MINUTES = 30;

const toMinutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));

/** Format 24-hour HH:MM into compact 12-hour text (e.g. '08:00' -> '8 am', '17:30' -> '5:30 pm'). */
export function formatClock12(hhmm: string): string {
  const hour24 = Number(hhmm.slice(0, 2));
  const minute = Number(hhmm.slice(3));
  const period = hour24 >= 12 ? 'pm' : 'am';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return minute === 0 ? `${hour12} ${period}` : `${hour12}:${String(minute).padStart(2, '0')} ${period}`;
}

/** Condense adjacent days with the same hours for the footer. */
export function weeklyHoursLabel(hours: readonly OpeningHours[]): string {
  const groups: { first: number; last: number; time: string }[] = [];
  for (const { day, opens, closes } of hours) {
    if (!opens || !closes) continue;
    const index = DAYS.indexOf(day);
    const time = formatClock12(opens) + '–' + formatClock12(closes);
    const previous = groups.at(-1);
    if (previous?.time === time && previous.last === index - 1) previous.last = index;
    else groups.push({ first: index, last: index, time });
  }
  return groups.map(({ first, last, time }) => {
    const start = DAYS[first].slice(0, 3);
    const end = first === last ? '' : '–' + DAYS[last].slice(0, 3);
    return start + end + ' ' + time;
  }).join(' · ');
}

function isValidIsoDate(value: string): boolean {
  const match = ISO_DATE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const d = new Date(Date.UTC(year, month - 1, day));
  return d.getUTCFullYear() === year && d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
}

function addDaysIso(year: number, month: number, day: number, offset: number): string {
  const d = new Date(Date.UTC(year, month - 1, day + offset));
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

export function validateHours(hours: readonly OpeningHours[], specialDates: readonly SpecialDate[] = []): void {
  for (const day of DAYS) {
    const matches = hours.filter(entry => entry.day === day);
    if (matches.length !== 1) throw new Error(`hours: ${day} must occur exactly once`);
    const { opens, closes } = matches[0];
    if (opens === undefined && closes === undefined) continue;
    if (!opens || !closes || !CLOCK.test(opens) || !CLOCK.test(closes) || toMinutes(opens) >= toMinutes(closes)) {
      throw new Error(`hours: ${day} needs HH:MM opening before closing; overnight service is unsupported`);
    }
  }
  if (hours.length !== 7) throw new Error('hours: expected seven weekdays');

  const seenDates = new Set<string>();
  for (const special of specialDates) {
    if (!isValidIsoDate(special.date)) {
      throw new Error(`specialDates (${special.date}): must be a valid ISO date YYYY-MM-DD`);
    }
    if (seenDates.has(special.date)) {
      throw new Error(`specialDates (${special.date}): duplicate date`);
    }
    seenDates.add(special.date);
    if (!special.note.trim()) {
      throw new Error(`specialDates (${special.date}): note is required`);
    }
    if (special.closed) {
      if (special.opens !== undefined || special.closes !== undefined) {
        throw new Error(`specialDates (${special.date}): closed dates must omit opens/closes`);
      }
    } else {
      if (
        !special.opens ||
        !special.closes ||
        !CLOCK.test(special.opens) ||
        !CLOCK.test(special.closes) ||
        toMinutes(special.opens) >= toMinutes(special.closes)
      ) {
        throw new Error(`specialDates (${special.date}): open special date needs valid HH:MM opens before closes`);
      }
    }
  }
}

export interface OpenState {
  status: 'neutral' | 'open' | 'closing-soon' | 'closed';
  label: string;
}

/** Browser callers supply the clock; build/static views never compute current availability. */
export function openingState(
  hours: readonly OpeningHours[],
  timeZone: string,
  now = new Date(),
  specialDates: readonly SpecialDate[] = [],
): OpenState {
  const fallback: OpenState = { status: 'neutral', label: 'Yard hours' };
  if (!timeZone || !hours.length) return fallback;
  validateHours(hours, specialDates);

  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      weekday: 'long',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(now);
  } catch {
    return fallback;
  }

  const part = (type: string) => parts.find(entry => entry.type === type)?.value ?? '';
  const dayIndex = DAYS.indexOf(part('weekday') as Day);
  if (dayIndex < 0) return fallback;

  const year = Number(part('year'));
  const month = Number(part('month'));
  const dayNum = Number(part('day'));
  const hour = Number(part('hour')) % 24;
  const minute = Number(part('minute'));
  const current = hour * 60 + minute;

  const specialByDate = new Map(specialDates.map(s => [s.date, s]));
  const todayIso = addDaysIso(year, month, dayNum, 0);
  const todaySpecial = specialByDate.get(todayIso);

  if (todaySpecial?.closed) {
    return { status: 'closed', label: `Closed today for ${todaySpecial.note}` };
  }

  const todayRegular = hours.find(entry => entry.day === DAYS[dayIndex])!;
  const todayOpens = todaySpecial ? todaySpecial.opens : todayRegular.opens;
  const todayCloses = todaySpecial ? todaySpecial.closes : todayRegular.closes;

  if (todayOpens && todayCloses) {
    const openMin = toMinutes(todayOpens);
    const closeMin = toMinutes(todayCloses);
    if (current >= openMin && current < closeMin) {
      if (closeMin - current <= CLOSES_SOON_MINUTES) {
        return { status: 'closing-soon', label: `Closes soon · ${formatClock12(todayCloses)}` };
      }
      return { status: 'open', label: `Open now · until ${formatClock12(todayCloses)}` };
    }
    if (current < openMin) {
      return { status: 'closed', label: `Closed · opens ${formatClock12(todayOpens)} today` };
    }
  }

  for (let offset = 1; offset <= 14; offset++) {
    const nextIso = addDaysIso(year, month, dayNum, offset);
    const nextDayName = DAYS[(dayIndex + offset) % 7];
    const nextSpecial = specialByDate.get(nextIso);
    if (nextSpecial) {
      if (!nextSpecial.closed && nextSpecial.opens) {
        return { status: 'closed', label: `Closed · opens ${formatClock12(nextSpecial.opens)} ${nextDayName}` };
      }
      continue;
    }
    const nextRegular = hours.find(entry => entry.day === nextDayName)!;
    if (nextRegular.opens) {
      return { status: 'closed', label: `Closed · opens ${formatClock12(nextRegular.opens)} ${nextDayName}` };
    }
  }

  return { status: 'closed', label: 'Closed · see yard hours' };
}

export function openingLabel(
  hours: readonly OpeningHours[],
  timeZone: string,
  now = new Date(),
  specialDates: readonly SpecialDate[] = [],
): string {
  return openingState(hours, timeZone, now, specialDates).label;
}
