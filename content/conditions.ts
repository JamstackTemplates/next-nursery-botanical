export interface ConditionNote {
  /** Stable URL-safe slug. */
  id: string;
  /** Oversized figure shown on Home and the soil profile. */
  figure: string;
  /** Short condition title. */
  label: string;
  /** Soil/elevation context line. */
  detail: string;
  /** Actionable Front Range growing advice. */
  advice: string;
  /** Depth band on the soil profile illustration. */
  stratum: 'sky' | 'topsoil' | 'clay' | 'caliche';
}

/** Publish local climate advice after customising the notes, frost dates and calendar. */
export const showLocalGuide: boolean = true;

export const conditions: readonly ConditionNote[] = [
  {
    id: 'altitude-sun',
    figure: '5,280 ft',
    label: 'Thin air, strong sun',
    detail: 'Intense UV at a mile high dries leaves and soil faster than lower elevations.',
    advice: 'Choose plants tagged full sun with low water; shade new transplants for a week.',
    stratum: 'sky',
  },
  {
    id: 'alkaline-clay',
    figure: 'pH 7.8',
    label: 'Alkaline clay',
    detail: 'Heavy Front Range clay holds winter moisture and locks up iron for acid lovers.',
    advice: 'Loosen a wide hole, skip peat, and pick plants tagged for clay.',
    stratum: 'clay',
  },
  {
    id: 'low-rainfall',
    figure: '15 in.',
    label: 'Low rainfall, low humidity',
    detail: 'Dry air pulls moisture from foliage even when temperatures feel mild.',
    advice: 'Group plants by water need; xeric plants need nothing once settled.',
    stratum: 'topsoil',
  },
  {
    id: 'chinook-winds',
    figure: '60 mph',
    label: 'Chinook winds',
    detail: 'Warm winter gusts sweep off the peaks and desiccate exposed evergreens.',
    advice: 'Water evergreens monthly in dry winters; stake young trees loosely.',
    stratum: 'sky',
  },
  {
    id: 'hail',
    figure: 'Jun–Aug',
    label: 'Summer hail',
    detail: 'Afternoon storms shred broad leaves in minutes across the metro area.',
    advice: 'Flexible, fine-leaved plants recover fastest.',
    stratum: 'topsoil',
  },
  {
    id: 'frost-dates',
    figure: 'May 15',
    label: 'Late frosts',
    detail: 'Warm April afternoons regularly give way to a hard freeze before Mother’s Day.',
    advice: 'Hold tender plants until mid-May; hardy natives can go in from April.',
    stratum: 'caliche',
  },
];

export const frostSummary = {
  lastSpringFrost: 'May 15',
  firstAutumnFrost: 'October 1',
  hardinessZone: 'USDA Zone 5b / 6a',
  growingSeasonDays: '~140 frost-free days',
} as const;

export function validateConditions(items: readonly ConditionNote[]): void {
  const seen = new Set<string>();
  if (items.length !== 6) throw new Error(`conditions: expected 6 notes, found ${items.length}`);
  for (const note of items) {
    if (!note.id || seen.has(note.id)) throw new Error(`conditions (${note.id}): unique id required`);
    seen.add(note.id);
    if (!note.figure.trim() || !note.label.trim() || !note.detail.trim() || !note.advice.trim()) {
      throw new Error(`conditions (${note.id}): figure, label, detail and advice are required`);
    }
  }
}
