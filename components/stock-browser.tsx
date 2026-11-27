'use client';

import { useEffect, useState } from 'react';
import { STOCK_CATEGORIES, type StockCategory, type StockItem } from '../content/stock';
import { StakeTag } from './stake-tag';

type Props = {
  items: readonly StockItem[];
};

/**
 * Seasonal stock benches grouped by category.
 * Progressive enhancement: without JS all items render grouped by category with no filter bar;
 * with JS, category chips and an "In stock only" toggle filter the benches with a polite live count.
 */
export function StockBrowser({ items }: Props) {
  const [mounted, setMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<StockCategory | 'all'>('all');
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filtered = mounted
    ? items.filter(item => {
        if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
        if (inStockOnly && (item.status === 'arriving' || item.status === 'sold-out')) return false;
        return true;
      })
    : items;

  const grouped = STOCK_CATEGORIES.map(cat => ({
    ...cat,
    items: filtered.filter(item => item.category === cat.id),
  })).filter(group => group.items.length > 0);

  return (
    <div>
      {mounted ? (
        <div className="wrap pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
              <button
                type="button"
                className="tag-chip"
                aria-pressed={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
              >
                All benches
              </button>
              {STOCK_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  className="tag-chip"
                  aria-pressed={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="tag-chip"
                aria-pressed={inStockOnly}
                onClick={() => setInStockOnly(prev => !prev)}
              >
                In stock only
              </button>
              <p className="text-sm font-semibold text-muted" role="status" aria-live="polite">
                {filtered.length === 1 ? '1 plant shown' : `${filtered.length} plants shown`}
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {grouped.length === 0 ? (
        <div className="wrap py-12">
          <div className="rounded border border-line bg-surface p-8 text-center">
            <p className="font-display text-xl font-bold text-ink">Nothing on that bench matches right now.</p>
            <p className="mt-2 text-muted">Try showing arriving items or switching back to all benches.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-14 pt-10">
          {grouped.map(group => (
            <section key={group.id} aria-labelledby={`bench-${group.id}`}>
              <div className="wrap">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {group.items.map(item => (
                    <StakeTag key={item.id} item={item} />
                  ))}
                </div>
              </div>
              {/* Cedar bench front with painted category label */}
              <div className="bench-shelf-plank relative mt-2 flex min-h-8 items-center">
                <div className="wrap flex items-center justify-between">
                  <h2
                    id={`bench-${group.id}`}
                    className="inline-block rounded-sm border border-bench-edge bg-chalkboard px-3 py-0.5 font-display text-xs font-bold uppercase tracking-widest text-chalk-ink shadow-sm"
                  >
                    {group.label} · {group.items.length}
                  </h2>
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
