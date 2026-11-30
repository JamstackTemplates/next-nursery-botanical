export type StockCategory =
  | 'perennial'
  | 'grass'
  | 'shrub'
  | 'tree'
  | 'bulb'
  | 'edible'
  | 'houseplant'
  | 'cactus';

export type StockStatus = 'in-stock' | 'low' | 'arriving' | 'sold-out';
export type LightLevel = 'full-sun' | 'part-shade' | 'shade' | 'indoor';
export type OutdoorLight = Exclude<LightLevel, 'indoor'>;
export type WaterNeed = 'xeric' | 'low' | 'moderate' | 'regular';
export type SoilType = 'clay' | 'sandy' | 'loam';
export type DeliveryClass = 'van' | 'truck' | 'collect-only';

export interface StockItem {
  /** Stable URL-safe slug, unique across all stock items. */
  id: string;
  /** Common name shown in Besley on the stake tag. */
  name: string;
  /** Botanical name shown in italic Besley on the stake tag. */
  botanical: string;
  /** Bench grouping on /stock/. */
  category: StockCategory;
  /** Container or unit label (e.g. '#1', '15 gal', 'per bulb'). */
  size: string;
  /** Unit price in USD (0.5 to 2000). */
  priceUsd: number;
  /** Current bench availability; owner's most frequent edit. */
  status: StockStatus;
  /** ISO date (YYYY-MM-DD), required only when status is 'arriving'. */
  arriving?: string;
  /** One or more outdoor light levels, or exactly ['indoor']. */
  light: readonly LightLevel[];
  /** Water need once established. */
  water: WaterNeed;
  /** Tolerated soils; empty array for indoor items. */
  soils: readonly SoilType[];
  /** Minimum USDA hardiness zone (3–9); omitted for indoor items. */
  minZone?: number;
  /** Colorado / Rocky Mountain native. */
  native: boolean;
  /** Delivery method for this size and container. */
  delivery: DeliveryClass;
  /** Shown on Home's bench shelf; exactly six items must be featured. */
  featured: boolean;
  /** One grower's note, at most 110 characters. */
  note: string;
}

export const STOCK_CATEGORIES: readonly { id: StockCategory; label: string }[] = [
  { id: 'grass', label: 'Grasses' },
  { id: 'perennial', label: 'Perennials' },
  { id: 'shrub', label: 'Shrubs' },
  { id: 'tree', label: 'Trees' },
  { id: 'cactus', label: 'Cacti' },
  { id: 'bulb', label: 'Bulbs' },
  { id: 'houseplant', label: 'Houseplants' },
  { id: 'edible', label: 'Edibles' },
];

export const WATER_ORDER: Record<WaterNeed, number> = {
  xeric: 0,
  low: 1,
  moderate: 2,
  regular: 3,
};

export const stock: readonly StockItem[] = [
  {
    id: 'blue-grama-blonde-ambition',
    name: "Blue grama 'Blonde Ambition'",
    botanical: 'Bouteloua gracilis',
    category: 'grass',
    size: '#1',
    priceUsd: 16,
    status: 'in-stock',
    light: ['full-sun'],
    water: 'xeric',
    soils: ['clay', 'sandy'],
    minZone: 4,
    native: true,
    delivery: 'van',
    featured: true,
    note: 'Eyelash seed heads hold through winter; cut back in March.',
  },
  {
    id: 'rocky-mountain-penstemon',
    name: 'Rocky Mountain penstemon',
    botanical: 'Penstemon strictus',
    category: 'perennial',
    size: '1 qt',
    priceUsd: 12,
    status: 'in-stock',
    light: ['full-sun', 'part-shade'],
    water: 'low',
    soils: ['clay', 'sandy', 'loam'],
    minZone: 3,
    native: true,
    delivery: 'van',
    featured: false,
    note: 'Plant now in mild spells; skip the compost, it prefers lean soil.',
  },
  {
    id: 'sunset-hyssop',
    name: 'Sunset hyssop',
    botanical: 'Agastache rupestris',
    category: 'perennial',
    size: '#1',
    priceUsd: 15,
    status: 'arriving',
    arriving: '2027-03-20',
    light: ['full-sun'],
    water: 'xeric',
    soils: ['sandy', 'loam'],
    minZone: 5,
    native: true,
    delivery: 'van',
    featured: false,
    note: 'Root-beer scented, a hummingbird favourite. Spring crop from our growers.',
  },
  {
    id: 'apache-plume',
    name: 'Apache plume',
    botanical: 'Fallugia paradoxa',
    category: 'shrub',
    size: '#5',
    priceUsd: 48,
    status: 'in-stock',
    light: ['full-sun'],
    water: 'xeric',
    soils: ['clay', 'sandy'],
    minZone: 4,
    native: true,
    delivery: 'van',
    featured: true,
    note: 'Feathery pink seed plumes; never needs summer water once settled.',
  },
  {
    id: 'fragrant-sumac-gro-low',
    name: "Fragrant sumac 'Gro-Low'",
    botanical: 'Rhus aromatica',
    category: 'shrub',
    size: '#3',
    priceUsd: 42,
    status: 'low',
    light: ['full-sun', 'part-shade'],
    water: 'low',
    soils: ['clay', 'sandy', 'loam'],
    minZone: 3,
    native: false,
    delivery: 'van',
    featured: false,
    note: 'Scarlet autumn colour on a low, slope-holding mound.',
  },
  {
    id: 'kinnikinnick',
    name: 'Kinnikinnick',
    botanical: 'Arctostaphylos uva-ursi',
    category: 'shrub',
    size: '#1',
    priceUsd: 18,
    status: 'in-stock',
    light: ['full-sun', 'part-shade'],
    water: 'low',
    soils: ['sandy', 'loam'],
    minZone: 3,
    native: true,
    delivery: 'van',
    featured: false,
    note: 'Evergreen groundcover; give it grit and good drainage.',
  },
  {
    id: 'bur-oak',
    name: 'Bur oak',
    botanical: 'Quercus macrocarpa',
    category: 'tree',
    size: '15 gal',
    priceUsd: 189,
    status: 'in-stock',
    light: ['full-sun'],
    water: 'low',
    soils: ['clay', 'loam'],
    minZone: 3,
    native: false,
    delivery: 'truck',
    featured: true,
    note: 'Copes with our clay and alkaline soil; dormant planting window is open.',
  },
  {
    id: 'colorado-blue-spruce-living',
    name: 'Living holiday spruce',
    botanical: 'Picea pungens',
    category: 'tree',
    size: '10 gal',
    priceUsd: 139,
    status: 'low',
    light: ['full-sun'],
    water: 'moderate',
    soils: ['clay', 'loam'],
    minZone: 3,
    native: true,
    delivery: 'truck',
    featured: true,
    note: 'Indoors for ten days at most, then plant out or keep in the pot outside.',
  },
  {
    id: 'claret-cup-cactus',
    name: 'Claret cup cactus',
    botanical: 'Echinocereus triglochidiatus',
    category: 'cactus',
    size: '4 in. pot',
    priceUsd: 22,
    status: 'in-stock',
    light: ['full-sun'],
    water: 'xeric',
    soils: ['sandy'],
    minZone: 4,
    native: true,
    delivery: 'van',
    featured: false,
    note: 'Plant in gravel, not mulch; red cups appear in May.',
  },
  {
    id: 'amaryllis-red-lion',
    name: "Amaryllis 'Red Lion'",
    botanical: 'Hippeastrum',
    category: 'bulb',
    size: 'per bulb',
    priceUsd: 14,
    status: 'in-stock',
    light: ['indoor'],
    water: 'moderate',
    soils: [],
    native: false,
    delivery: 'van',
    featured: true,
    note: 'Pot it this week for flowers by the new year.',
  },
  {
    id: 'paperwhite-ziva',
    name: "Paperwhite 'Ziva'",
    botanical: 'Narcissus papyraceus',
    category: 'bulb',
    size: 'per bulb',
    priceUsd: 2.5,
    status: 'in-stock',
    light: ['indoor'],
    water: 'regular',
    soils: [],
    native: false,
    delivery: 'van',
    featured: false,
    note: 'Grows in a bowl of pebbles and water; four to six weeks to flower.',
  },
  {
    id: 'snake-plant-laurentii',
    name: "Snake plant 'Laurentii'",
    botanical: 'Dracaena trifasciata',
    category: 'houseplant',
    size: '6 in. pot',
    priceUsd: 28,
    status: 'in-stock',
    light: ['indoor'],
    water: 'low',
    soils: [],
    native: false,
    delivery: 'van',
    featured: true,
    note: 'Forgives dry winter air and low light.',
  },
  {
    id: 'ivory-prince-hellebore',
    name: "Hellebore 'Ivory Prince'",
    botanical: 'Helleborus',
    category: 'perennial',
    size: '#1',
    priceUsd: 24,
    status: 'arriving',
    arriving: '2027-02-10',
    light: ['part-shade', 'shade'],
    water: 'moderate',
    soils: ['clay', 'loam'],
    minZone: 5,
    native: false,
    delivery: 'van',
    featured: false,
    note: 'Flowers in late winter on the shady side of the house.',
  },
  {
    id: 'music-seed-garlic',
    name: "'Music' seed garlic",
    botanical: 'Allium sativum',
    category: 'edible',
    size: 'per lb',
    priceUsd: 16,
    status: 'sold-out',
    light: ['full-sun'],
    water: 'moderate',
    soils: ['loam', 'clay'],
    minZone: 4,
    native: false,
    delivery: 'collect-only',
    featured: false,
    note: 'Planting window closed for this year; enquire for next October.',
  },
];

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

function isValidIsoDate(value: string): boolean {
  const match = ISO_DATE.exec(value);
  if (!match) return false;
  const [, y, m, d] = match;
  const year = Number(y);
  const month = Number(m);
  const day = Number(d);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

/** Validate the stock collection with item-specific errors. */
export function validateStock(items: readonly StockItem[]): void {
  const seen = new Set<string>();
  let featuredCount = 0;

  for (const item of items) {
    const label = item.id || '(missing id)';
    if (!item.id || !SLUG.test(item.id)) {
      throw new Error(`stock (${label}): id must be a URL-safe lowercase slug`);
    }
    if (seen.has(item.id)) {
      throw new Error(`stock (${item.id}): duplicate id`);
    }
    seen.add(item.id);

    if (!item.name.trim()) throw new Error(`stock (${item.id}): name is required`);
    if (!item.botanical.trim()) throw new Error(`stock (${item.id}): botanical name is required`);
    if (!item.size.trim()) throw new Error(`stock (${item.id}): size is required`);

    if (!Number.isFinite(item.priceUsd) || item.priceUsd < 0.5 || item.priceUsd > 2000) {
      throw new Error(`stock (${item.id}): priceUsd must be between 0.5 and 2000`);
    }

    if (item.status === 'arriving') {
      if (!item.arriving || !isValidIsoDate(item.arriving)) {
        throw new Error(`stock (${item.id}): arriving status requires a valid ISO date (YYYY-MM-DD)`);
      }
    } else if (item.arriving !== undefined) {
      throw new Error(`stock (${item.id}): arriving date is only allowed when status is arriving`);
    }

    if (item.light.length === 0) {
      throw new Error(`stock (${item.id}): light must have at least one value`);
    }
    const isIndoor = item.light.includes('indoor');
    if (isIndoor && item.light.length > 1) {
      throw new Error(`stock (${item.id}): indoor cannot be combined with outdoor light values`);
    }

    if (isIndoor) {
      if (item.soils.length > 0) {
        throw new Error(`stock (${item.id}): indoor items must have empty soils`);
      }
      if (item.minZone !== undefined) {
        throw new Error(`stock (${item.id}): indoor items must omit minZone`);
      }
    } else {
      if (item.soils.length === 0) {
        throw new Error(`stock (${item.id}): outdoor items must list at least one soil type`);
      }
      if (
        item.minZone === undefined ||
        !Number.isInteger(item.minZone) ||
        item.minZone < 3 ||
        item.minZone > 9
      ) {
        throw new Error(`stock (${item.id}): outdoor items require an integer minZone between 3 and 9`);
      }
    }

    if (!item.note.trim() || item.note.length > 110) {
      throw new Error(`stock (${item.id}): note is required and must be at most 110 characters`);
    }

    if (item.featured) featuredCount++;
  }

  if (featuredCount !== 6) {
    throw new Error(`stock: expected exactly 6 featured items for the home bench, found ${featuredCount}`);
  }
}

export function formatPrice(priceUsd: number): string {
  return Number.isInteger(priceUsd) ? `$${priceUsd}` : `$${priceUsd.toFixed(2)}`;
}

export function formatArrivingDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** Find outdoor plants matching light, water and soil, with an optional hardiness limit. */
export function findPlantsForSpot(
  items: readonly StockItem[],
  criteria: { light: OutdoorLight; water: WaterNeed; soil: SoilType },
  maxZone: number | null = 6,
): StockItem[] {
  const maxWater = WATER_ORDER[criteria.water];
  const matches = items.filter(
    item =>
      !item.light.includes('indoor') &&
      item.minZone !== undefined &&
      (maxZone === null || item.minZone <= maxZone) &&
      item.light.includes(criteria.light) &&
      WATER_ORDER[item.water] <= maxWater &&
      item.soils.includes(criteria.soil),
  );
  return matches.sort((a, b) => {
    const aSold = a.status === 'sold-out' ? 1 : 0;
    const bSold = b.status === 'sold-out' ? 1 : 0;
    return aSold - bSold;
  });
}

/** Static fallback list for the spot finder when JavaScript is unavailable. */
export function starterNativePlants(items: readonly StockItem[]): StockItem[] {
  return items.filter(
    item =>
      !item.light.includes('indoor') &&
      item.native &&
      WATER_ORDER[item.water] <= WATER_ORDER.low &&
      item.status !== 'sold-out',
  );
}
