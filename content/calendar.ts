import type { CalendarSeason } from './business.ts';

export type MonthId =
  | 'jan' | 'feb' | 'mar' | 'apr' | 'may' | 'jun'
  | 'jul' | 'aug' | 'sep' | 'oct' | 'nov' | 'dec';

export interface CalendarMonth {
  id: MonthId;
  /** Month number 1–12 for browser-side current-month highlighting. */
  monthNumber: number;
  name: string;
  shortName: string;
  /** Dec–Feb winter, Mar–May spring, Jun–Aug summer, Sep–Nov autumn. */
  season: CalendarSeason;
  headline: string;
  /** Two or three practical Front Range tasks. */
  tasks: readonly string[];
}

export const EXPECTED_MONTH_IDS: readonly MonthId[] = [
  'jan', 'feb', 'mar', 'apr', 'may', 'jun',
  'jul', 'aug', 'sep', 'oct', 'nov', 'dec',
];

export const calendarMonths: readonly CalendarMonth[] = [
  {
    id: 'jan',
    monthNumber: 1,
    name: 'January',
    shortName: 'Jan',
    season: 'winter',
    headline: 'Winter water on mild days',
    tasks: [
      'Deep-water evergreens and new trees when temperatures top 40°F.',
      'Check forced amaryllis and paperwhites on bright sills.',
      'Sketch dry spots and clay beds before spring stock arrives.',
    ],
  },
  {
    id: 'feb',
    monthNumber: 2,
    name: 'February',
    shortName: 'Feb',
    season: 'winter',
    headline: 'Prune dormant trees & shrubs',
    tasks: [
      'Prune shade trees and summer-blooming shrubs while dormant.',
      'Watch for early hellebores arriving on the shade benches.',
      'Water dry south-facing beds during snowless spells.',
    ],
  },
  {
    id: 'mar',
    monthNumber: 3,
    name: 'March',
    shortName: 'Mar',
    season: 'spring',
    headline: 'Cut back grasses, prep beds',
    tasks: [
      'Cut ornamental grasses like blue grama to 4 inches before new green shoots.',
      'Sow cool-season peas and greens in sheltered beds.',
      'Top-dress perennials with fine gravel rather than heavy bark.',
    ],
  },
  {
    id: 'apr',
    monthNumber: 4,
    name: 'April',
    shortName: 'Apr',
    season: 'spring',
    headline: 'Plant hardy natives & shrubs',
    tasks: [
      'Set out cold-hardy penstemons, shrubs and bare-root stock.',
      'Hold warm-season annuals and tomatoes until mid-May.',
      'Keep frost cloth handy for sudden spring snow.',
    ],
  },
  {
    id: 'may',
    monthNumber: 5,
    name: 'May',
    shortName: 'May',
    season: 'spring',
    headline: 'Past the May 15 frost line',
    tasks: [
      'Plant warm-season perennials, cacti and edibles after May 15.',
      'Shade freshly planted shrubs for their first week in full sun.',
      'Set up drip zones grouped by xeric and moderate water needs.',
    ],
  },
  {
    id: 'jun',
    monthNumber: 6,
    name: 'June',
    shortName: 'Jun',
    season: 'summer',
    headline: 'Deep roots before July heat',
    tasks: [
      'Water deeply and less often to train roots down into clay.',
      'Deadhead early penstemons if you want tidier foliage.',
      'Trim hail-bruised stems cleanly so new growth flushes fast.',
    ],
  },
  {
    id: 'jul',
    monthNumber: 7,
    name: 'July',
    shortName: 'Jul',
    season: 'summer',
    headline: 'Water early, skip mid-day stress',
    tasks: [
      'Water before 8 am so moisture reaches roots before afternoon heat.',
      'Ease back on water for established xeric shrubs and grasses.',
      'Note which corners bake at 4 pm for autumn replanting.',
    ],
  },
  {
    id: 'aug',
    monthNumber: 8,
    name: 'August',
    shortName: 'Aug',
    season: 'summer',
    headline: 'Late-summer bloom & seed heads',
    tasks: [
      'Enjoy hummingbirds on hyssop and warm-season grasses coming into plume.',
      'Order autumn bulbs and seed garlic before October.',
      'Avoid heavy nitrogen fertiliser so shrubs harden off for autumn.',
    ],
  },
  {
    id: 'sep',
    monthNumber: 9,
    name: 'September',
    shortName: 'Sep',
    season: 'autumn',
    headline: 'Best month for trees & perennials',
    tasks: [
      'Plant trees, shrubs and perennials while soil is warm and nights cool.',
      'Divide crowded spring perennials and tuck them back into lean soil.',
      'Watch forecasts as the October 1 frost window approaches.',
    ],
  },
  {
    id: 'oct',
    monthNumber: 10,
    name: 'October',
    shortName: 'Oct',
    season: 'autumn',
    headline: 'Garlic, spring bulbs & frost',
    tasks: [
      'Plant seed garlic and spring-flowering bulbs before the ground freezes.',
      'Leave seed heads standing on grasses and Apache plume for winter structure.',
      'Bring tender houseplants indoors before the first hard freeze.',
    ],
  },
  {
    id: 'nov',
    monthNumber: 11,
    name: 'November',
    shortName: 'Nov',
    season: 'autumn',
    headline: 'Dormant trees & indoor bulbs',
    tasks: [
      'Water trees and evergreens on mild days.',
      'Pot amaryllis and paperwhites.',
      'Plant dormant trees while the ground is workable.',
    ],
  },
  {
    id: 'dec',
    monthNumber: 12,
    name: 'December',
    shortName: 'Dec',
    season: 'winter',
    headline: 'Living spruce & glasshouse greens',
    tasks: [
      'Keep living holiday spruce indoors for ten days at most, then move outside.',
      'Give dry-air houseplants bright light and light watering.',
      'Water outdoor evergreens on snow-free 45°F afternoons.',
    ],
  },
];

export function validateCalendar(months: readonly CalendarMonth[]): void {
  if (months.length !== 12) {
    throw new Error(`calendar: expected 12 months, found ${months.length}`);
  }
  const seen = new Set<string>();
  for (const month of months) {
    if (seen.has(month.id)) throw new Error(`calendar (${month.id}): duplicate month id`);
    seen.add(month.id);
    if (!EXPECTED_MONTH_IDS.includes(month.id)) {
      throw new Error(`calendar (${month.id}): unknown month id`);
    }
    if (!month.headline.trim()) {
      throw new Error(`calendar (${month.id}): headline is required`);
    }
    if (month.tasks.length < 2 || month.tasks.length > 3) {
      throw new Error(`calendar (${month.id}): expected 2–3 tasks, found ${month.tasks.length}`);
    }
    for (const task of month.tasks) {
      if (!task.trim()) throw new Error(`calendar (${month.id}): empty task`);
    }
  }
}
