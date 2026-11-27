export interface DeliveryZone {
  /** Stable unique zone slug. */
  id: string;
  /** Zone display name. */
  zone: string;
  /** Inclusive lower distance bound in miles from the York Street yard. */
  minMiles: number;
  /** Inclusive upper distance bound in miles from the York Street yard. */
  maxMiles: number;
  /** Readable distance label shown on the docket. */
  distanceLabel: string;
  /** Standard van delivery fee in USD. */
  feeUsd: number;
  /** Scheduled delivery day(s) once confirmed by reply. */
  day: string;
  /** Example neighbourhoods covered. */
  areas: string;
}

export const deliveryZones: readonly DeliveryZone[] = [
  {
    id: 'zone-a',
    zone: 'Central',
    minMiles: 0,
    maxMiles: 5,
    distanceLabel: 'up to 5 mi',
    feeUsd: 35,
    day: 'Tuesday and Friday',
    areas: 'Cheesman Park, Capitol Hill, Park Hill, Washington Park',
  },
  {
    id: 'zone-b',
    zone: 'Metro',
    minMiles: 5,
    maxMiles: 12,
    distanceLabel: '5–12 mi',
    feeUsd: 55,
    day: 'Wednesday',
    areas: 'Lakewood, Englewood, Aurora, Wheat Ridge',
  },
  {
    id: 'zone-c',
    zone: 'Outer metro',
    minMiles: 12,
    maxMiles: 25,
    distanceLabel: '12–25 mi',
    feeUsd: 85,
    day: 'Thursday',
    areas: 'Arvada, Littleton, Centennial, Thornton',
  },
];

export const deliveryRules: readonly string[] = [
  'Minimum order of $75 before delivery.',
  'Truck items (trees 15 gal and up, living spruce) add $40 and are placed at the kerb or driveway.',
  'We confirm stock, the day and the fee by reply; nothing is scheduled until then.',
  'Collect-only items are held at the yard office.',
  "Beyond 25 miles, ask and we'll quote by enquiry.",
];

export function validateDelivery(zones: readonly DeliveryZone[], rules: readonly string[]): void {
  const seen = new Set<string>();
  if (zones.length === 0) throw new Error('delivery: at least one zone is required');

  for (const z of zones) {
    if (!z.id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(z.id)) {
      throw new Error(`delivery (${z.id || 'missing'}): id must be a URL-safe slug`);
    }
    if (seen.has(z.id)) throw new Error(`delivery (${z.id}): duplicate zone id`);
    seen.add(z.id);

    if (!Number.isFinite(z.feeUsd) || z.feeUsd <= 0) {
      throw new Error(`delivery (${z.id}): feeUsd must be positive`);
    }
    if (!Number.isFinite(z.minMiles) || !Number.isFinite(z.maxMiles) || z.minMiles < 0 || z.minMiles >= z.maxMiles) {
      throw new Error(`delivery (${z.id}): minMiles must be >= 0 and less than maxMiles`);
    }
    if (!z.zone.trim() || !z.day.trim() || !z.areas.trim()) {
      throw new Error(`delivery (${z.id}): zone, day and areas are required`);
    }
  }

  // Ensure distance ranges do not overlap (touching boundaries like 0–5 and 5–12 are valid).
  const sorted = [...zones].sort((a, b) => a.minMiles - b.minMiles);
  for (let i = 1; i < sorted.length; i++) {
    const prev = sorted[i - 1];
    const curr = sorted[i];
    if (curr.minMiles < prev.maxMiles) {
      throw new Error(`delivery (${curr.id}): distance range overlaps with ${prev.id}`);
    }
  }

  if (rules.length === 0) throw new Error('delivery: at least one rule is required');
  for (const rule of rules) {
    if (!rule.trim()) throw new Error('delivery: empty rule');
  }
}
