'use client';

import { useEffect, useId, useState } from 'react';
import {
  findPlantsForSpot,
  starterNativePlants,
  type OutdoorLight,
  type SoilType,
  type StockItem,
  type WaterNeed,
} from '../content/stock';
import { StakeTag } from './stake-tag';

const LIGHT_OPTIONS: readonly { value: OutdoorLight; label: string }[] = [
  { value: 'full-sun', label: 'Full sun' },
  { value: 'part-shade', label: 'Part shade' },
  { value: 'shade', label: 'Shade' },
];

const WATER_OPTIONS: readonly { value: WaterNeed; label: string }[] = [
  { value: 'xeric', label: 'Xeric (dry)' },
  { value: 'low', label: 'Low' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'regular', label: 'Regular' },
];

const SOIL_OPTIONS: readonly { value: SoilType; label: string }[] = [
  { value: 'clay', label: 'Clay' },
  { value: 'sandy', label: 'Sandy / gravel' },
  { value: 'loam', label: 'Loam' },
];

/**
 * Interactive "Plants for your spot" finder over the shared stock data.
 * Without JS, shows a static list of native, low-water items under "A safe place to start".
 */
export function SpotFinder({ items, regional }: { items: readonly StockItem[]; regional: boolean }) {
  const [mounted, setMounted] = useState(false);
  const [light, setLight] = useState<OutdoorLight>('full-sun');
  const [water, setWater] = useState<WaterNeed>('xeric');
  const [soil, setSoil] = useState<SoilType>('clay');
  const idPrefix = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    const starter = regional ? starterNativePlants(items) : items.filter(item => !item.light.includes('indoor') && item.status === 'in-stock').slice(0, 3);
    return (
      <div>
        <h3 className="font-display text-2xl font-bold text-ink">A safe place to start</h3>
        <p className="mt-2 max-w-2xl text-muted">
          {regional ? 'Colorado-native, low-water plants for Front Range sun and lean soil.' : 'A few outdoor plants currently on the benches.'}
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {starter.map(item => (
            <StakeTag key={item.id} item={item} />
          ))}
        </div>
      </div>
    );
  }

  const matches = findPlantsForSpot(items, { light, water, soil }, regional ? 6 : null);

  return (
    <div>
      {/* Potting-bench control panel */}
      <div className="rounded-lg border-2 border-bench-edge/40 bg-surface p-6 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-3">
          <fieldset className="border-0 p-0">
            <legend className="font-display text-sm font-bold uppercase tracking-wider text-ink">
              1. Light in your spot
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {LIGHT_OPTIONS.map(opt => {
                const inputId = `${idPrefix}-light-${opt.value}`;
                return (
                  <label key={opt.value} htmlFor={inputId} className="spot-radio-label">
                    <input
                      id={inputId}
                      type="radio"
                      name={`${idPrefix}-light`}
                      value={opt.value}
                      checked={light === opt.value}
                      onChange={() => setLight(opt.value)}
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="border-0 p-0">
            <legend className="font-display text-sm font-bold uppercase tracking-wider text-ink">
              2. Water you can give (up to)
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {WATER_OPTIONS.map(opt => {
                const inputId = `${idPrefix}-water-${opt.value}`;
                return (
                  <label key={opt.value} htmlFor={inputId} className="spot-radio-label">
                    <input
                      id={inputId}
                      type="radio"
                      name={`${idPrefix}-water`}
                      value={opt.value}
                      checked={water === opt.value}
                      onChange={() => setWater(opt.value)}
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="border-0 p-0">
            <legend className="font-display text-sm font-bold uppercase tracking-wider text-ink">
              3. Soil type
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {SOIL_OPTIONS.map(opt => {
                const inputId = `${idPrefix}-soil-${opt.value}`;
                return (
                  <label key={opt.value} htmlFor={inputId} className="spot-radio-label">
                    <input
                      id={inputId}
                      type="radio"
                      name={`${idPrefix}-soil`}
                      value={opt.value}
                      checked={soil === opt.value}
                      onChange={() => setSoil(opt.value)}
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        <p className="mt-5 border-t border-line pt-4 text-sm font-semibold text-muted" role="status" aria-live="polite">
          {matches.length === 0
            ? 'No outdoor plants on this week’s bench match that mix. Try another setting or ask us for suggestions.'
            : `${matches.length} outdoor ${matches.length === 1 ? 'plant matches' : 'plants match'} your selections${regional ? ' (Zone 6 or hardier)' : ''}.`}
        </p>
      </div>

      {matches.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map(item => (
            <StakeTag key={item.id} item={item} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
