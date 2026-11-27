'use client';

import { useEffect, useState } from 'react';
import { openingState, type OpeningHours, type OpenState, type SpecialDate } from '../lib/hours';
import { site } from '../lib/site';

type Props = {
  hours: readonly OpeningHours[];
  specialDates?: readonly SpecialDate[];
  timeZone?: string;
  variant?: 'chip' | 'sign' | 'inline';
  className?: string;
};

/**
 * Browser-only open-now indicator in the business time zone, refreshed every minute.
 * Static/no-JS output stays neutral ("Yard hours").
 */
export function OpenBadge({ hours, specialDates = [], timeZone, variant = 'inline', className = '' }: Props) {
  const [state, setState] = useState<OpenState>({ status: 'neutral', label: 'Yard hours' });
  const zone = site.timeZone || timeZone || '';

  useEffect(() => {
    const update = () => setState(openingState(hours, zone, new Date(), specialDates));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours, specialDates, zone]);

  const dotColor =
    state.status === 'open'
      ? 'bg-primary'
      : state.status === 'closing-soon'
        ? 'bg-sun'
        : state.status === 'closed'
          ? 'bg-terracotta'
          : 'bg-muted';

  if (variant === 'sign') {
    return (
      <div
        className={`inline-flex flex-col items-center ${className}`}
        aria-live="off"
      >
        {/* Hanging wire cords from glazing bar */}
        <svg width="72" height="20" viewBox="0 0 72 20" fill="none" aria-hidden="true" className="-mb-1">
          <path d="M14 0 L24 19 M58 0 L48 19" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="14" cy="2" r="2" fill="var(--ink)" />
          <circle cx="58" cy="2" r="2" fill="var(--ink)" />
        </svg>
        <div className="chalkboard-frame rounded px-4 py-1.5 text-center">
          <span className="inline-flex items-center gap-2 font-hand text-2xl leading-none tracking-wide text-chalk-ink">
            <span className={`inline-block h-2.5 w-2.5 rounded-full ${dotColor}`} aria-hidden="true" />
            {state.label}
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'chip') {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded border border-line bg-paper px-2.5 py-1 font-hand text-xl leading-none tracking-wide text-ink ${className}`}
      >
        <span className={`inline-block h-2 w-2 rounded-full ${dotColor}`} aria-hidden="true" />
        <span>{state.label}</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 font-hand text-2xl leading-none tracking-wide ${className}`}>
      <span className={`inline-block h-2.5 w-2.5 rounded-full ${dotColor}`} aria-hidden="true" />
      <span>{state.label}</span>
    </span>
  );
}
