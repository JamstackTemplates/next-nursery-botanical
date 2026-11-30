'use client';

import { useEffect, useState } from 'react';
import type { CalendarSeason } from '../content/business';
import type { CalendarMonth } from '../content/calendar';
import { site } from '../lib/site';

type SeedTrayProps = {
  months: readonly CalendarMonth[];
  staticSeason: CalendarSeason;
  timeZone?: string;
  detailed?: boolean;
};

/** Seedling icon that grows taller from winter through summer and sets seed in autumn. */
function SeedlingGlyph({ monthNumber }: { monthNumber: number }) {
  const stage =
    monthNumber <= 2 || monthNumber === 12
      ? 1
      : monthNumber <= 5
        ? 2
        : monthNumber <= 8
          ? 3
          : 4;

  return (
    <svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true">
      <path d="M4 19 H24" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
      {stage === 1 && (
        <>
          <ellipse cx="14" cy="17" rx="3" ry="2" fill="var(--bench)" stroke="currentColor" strokeWidth="1.2" />
          <path d="M14 15 V11" stroke="var(--primary)" strokeWidth="1.75" strokeLinecap="round" />
        </>
      )}
      {stage === 2 && (
        <>
          <path d="M14 19 V9" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M14 11 C10 8, 8 9, 8 11 C10 13, 12 13, 14 11 Z" fill="var(--primary)" />
          <path d="M14 10 C18 7, 20 8, 20 10 C18 12, 16 12, 14 10 Z" fill="var(--primary)" />
        </>
      )}
      {stage === 3 && (
        <>
          <path d="M14 19 V5 M14 14 L9 10 M14 12 L19 8" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="14" cy="5" r="2.8" fill="var(--sun)" stroke="currentColor" strokeWidth="1.1" />
        </>
      )}
      {stage === 4 && (
        <>
          <path d="M14 19 C13 13, 15 9, 17 6 M14 19 C12 14, 10 11, 8 8" stroke="var(--terracotta)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M15 6 H20 M6 8 H10" stroke="var(--sun)" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/**
 * 12-cell propagation seed-tray planting calendar.
 * Statically highlights the owner's configured season; in the browser highlights the current month.
 */
export function SeedTrayCalendar({ months, staticSeason, timeZone, detailed = false }: SeedTrayProps) {
  const [currentMonth, setCurrentMonth] = useState<number | null>(null);
  const zone = site.timeZone || timeZone;

  useEffect(() => {
    if (!zone) return;
    try {
      const m = Number(
        new Intl.DateTimeFormat('en-US', { timeZone: zone, month: 'numeric' }).format(new Date()),
      );
      if (m >= 1 && m <= 12) setCurrentMonth(m);
    } catch {
      // keep static season highlight
    }
  }, [zone]);

  if (detailed) {
    return (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {months.map(month => {
          const isLit =
            currentMonth !== null ? month.monthNumber === currentMonth : month.season === staticSeason;
          return (
            <article
              key={month.id}
              className={`rounded border p-4 transition-colors ${
                isLit
                  ? 'border-primary bg-glass/65 ring-1 ring-primary'
                  : 'border-line bg-surface'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-ink">{month.name}</h3>
                <SeedlingGlyph monthNumber={month.monthNumber} />
              </div>
              <p className="mt-1 text-sm font-semibold text-primary">{month.headline}</p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-muted">
                {month.tasks.map(task => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <div className="rounded border-2 border-ink/25 bg-surface p-2 shadow-sm">
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 lg:grid-cols-12">
        {months.map(month => {
          const isLit =
            currentMonth !== null ? month.monthNumber === currentMonth : month.season === staticSeason;
          return (
            <div
              key={month.id}
              className={`flex flex-col justify-between rounded-sm border p-2.5 ${
                isLit
                  ? 'border-primary bg-glass text-ink'
                  : 'border-line bg-paper/70 text-ink'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-display text-xs font-extrabold uppercase tracking-wider">
                  {month.shortName}
                </span>
                <SeedlingGlyph monthNumber={month.monthNumber} />
              </div>
              <p className="mt-2 text-xs leading-snug text-muted">{month.headline}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
