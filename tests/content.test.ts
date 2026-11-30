import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business, headline, mapAddress, serviceArea } from '../content/business.ts';
import { calendarMonths, validateCalendar } from '../content/calendar.ts';
import { conditions, validateConditions } from '../content/conditions.ts';
import { deliveryRules, deliveryZones, validateDelivery } from '../content/delivery.ts';
import { findPlantsForSpot, stock, validateStock, type StockItem } from '../content/stock.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

test('business content has actionable required fields', () => {
  for (const key of ['name', 'introduction', 'email'] as const) {
    assert.ok(business[key].trim(), `business.${key}: required`);
  }
  assert.ok(headline.trim(), 'headline: required');
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.ok(business.enquiries.title.trim(), 'business.enquiries.title: required');
  assert.ok(business.enquiries.introduction.trim(), 'business.enquiries.introduction: required');
  assert.ok(business.enquiries.usefulToInclude.length >= 3, 'business.enquiries.usefulToInclude: include message guidance');
  for (const tip of business.enquiries.usefulToInclude) assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
});

test('structured data is GardenStore derived from business content and escapes inline JSON', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'GardenStore');
  assert.equal(schema.name, business.name);
  assert.equal(schema.email, business.email);
  assert.equal(schema.telephone, business.phone || undefined);
  assert.equal(schema.areaServed, serviceArea || undefined);
  assert.equal(schema.address?.streetAddress, business.streetAddress || undefined);
  assert.equal(schema.address?.addressLocality, business.locality || undefined);
  assert.equal(schema.address?.addressRegion, business.region || undefined);
  assert.equal(schema.address?.addressCountry, business.country || undefined);
  assert.equal(Boolean(schema.address), Boolean(mapAddress));
  assert.equal(schema.openingHoursSpecification?.length, business.hours.filter(day => day.opens).length || undefined);
  assert.equal(schema.specialOpeningHoursSpecification?.length, business.specialDates.length || undefined);

  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

test('stock collection passes validation and rejects invalid entries with the item id', () => {
  assert.doesNotThrow(() => validateStock(stock));

  const mutate = (id: string, patch: Partial<StockItem>) =>
    stock.map(item => (item.id === id ? { ...item, ...patch } : item));

  // Duplicate id
  assert.throws(
    () => validateStock([...stock, { ...stock[1], featured: false }]),
    /rocky-mountain-penstemon/,
  );

  // Non-slug id
  assert.throws(
    () => validateStock(mutate('bur-oak', { id: 'Bur Oak!' })),
    /Bur Oak!/,
  );

  // Price outside 0.5–2000
  assert.throws(() => validateStock(mutate('bur-oak', { priceUsd: 0.25 })), /bur-oak/);
  assert.throws(() => validateStock(mutate('bur-oak', { priceUsd: 2500 })), /bur-oak/);

  // Arriving without valid ISO date, or date on non-arriving item
  assert.throws(() => validateStock(mutate('sunset-hyssop', { arriving: undefined })), /sunset-hyssop/);
  assert.throws(() => validateStock(mutate('sunset-hyssop', { arriving: '2027-02-30' })), /sunset-hyssop/);
  assert.throws(() => validateStock(mutate('bur-oak', { arriving: '2027-04-01' })), /bur-oak/);

  // Indoor mixed with outdoor light
  assert.throws(
    () => validateStock(mutate('snake-plant-laurentii', { light: ['indoor', 'full-sun'] })),
    /snake-plant-laurentii/,
  );

  // Indoor with soils or minZone
  assert.throws(
    () => validateStock(mutate('amaryllis-red-lion', { soils: ['loam'] })),
    /amaryllis-red-lion/,
  );
  assert.throws(
    () => validateStock(mutate('amaryllis-red-lion', { minZone: 5 })),
    /amaryllis-red-lion/,
  );

  // Outdoor missing soils or minZone, or zone outside 3–9
  assert.throws(() => validateStock(mutate('apache-plume', { soils: [] })), /apache-plume/);
  assert.throws(() => validateStock(mutate('apache-plume', { minZone: undefined })), /apache-plume/);
  assert.throws(() => validateStock(mutate('apache-plume', { minZone: 2 })), /apache-plume/);
  assert.throws(() => validateStock(mutate('apache-plume', { minZone: 10 })), /apache-plume/);

  // Note over 110 characters
  assert.throws(
    () => validateStock(mutate('kinnikinnick', { note: 'x'.repeat(111) })),
    /kinnikinnick/,
  );

  // Featured count !== 6
  assert.throws(() => validateStock(mutate('bur-oak', { featured: false })), /featured/);
});

test('plants-for-your-spot finder matches light, up-to water, soil and zone <= 6', () => {
  const xericClay = findPlantsForSpot(stock, { light: 'full-sun', water: 'xeric', soil: 'clay' }).map(i => i.id);
  assert.ok(xericClay.includes('blue-grama-blonde-ambition'));
  assert.ok(xericClay.includes('apache-plume'));
  assert.ok(!xericClay.includes('ivory-prince-hellebore'));
  assert.ok(!xericClay.includes('claret-cup-cactus'));

  const shadeClay = findPlantsForSpot(stock, { light: 'shade', water: 'moderate', soil: 'clay' }).map(i => i.id);
  assert.deepEqual(shadeClay, ['ivory-prince-hellebore']);

  const sunModerateClay = findPlantsForSpot(stock, { light: 'full-sun', water: 'moderate', soil: 'clay' });
  assert.equal(sunModerateClay.at(-1)?.status, 'sold-out', 'sold-out items appear last');
});

test('delivery zones validate unique ids, positive fees and non-overlapping ranges', () => {
  assert.doesNotThrow(() => validateDelivery(deliveryZones, deliveryRules));
  const fixture = [
    { id: 'zone-a', zone: 'Near', minMiles: 0, maxMiles: 5, distanceLabel: 'up to 5 mi', feeUsd: 35, day: 'Tuesday', areas: 'Central' },
    { id: 'zone-b', zone: 'Further', minMiles: 5, maxMiles: 10, distanceLabel: '5–10 mi', feeUsd: 55, day: 'Wednesday', areas: 'Outskirts' },
  ];
  assert.throws(() => validateDelivery([...fixture, fixture[0]], deliveryRules), /zone-a/);
  assert.throws(
    () => validateDelivery(fixture.map(z => (z.id === 'zone-b' ? { ...z, feeUsd: 0 } : z)), deliveryRules),
    /zone-b/,
  );
  assert.throws(
    () => validateDelivery(fixture.map(z => (z.id === 'zone-b' ? { ...z, minMiles: 4 } : z)), deliveryRules),
    /zone-b/,
  );
});

test('calendar has 12 unique months with 2–3 tasks each and conditions has 6 notes', () => {
  assert.doesNotThrow(() => validateCalendar(calendarMonths));
  assert.doesNotThrow(() => validateConditions(conditions));
  assert.throws(() => validateCalendar(calendarMonths.slice(0, 11)), /12 months/);
  assert.throws(
    () => validateCalendar(calendarMonths.map(m => (m.id === 'nov' ? { ...m, tasks: ['Only one'] } : m))),
    /nov/,
  );
});
