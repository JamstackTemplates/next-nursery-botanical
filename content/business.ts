import type { OpeningHours, SpecialDate } from '../lib/hours.ts';

export type CalendarSeason = 'winter' | 'spring' | 'summer' | 'autumn';

export interface Business {
  /** Public display name; also update site.config.json's name when renaming. */
  name: string;
  /** Short headline for the home page. */
  tagline: string;
  /** Plain-text introduction used by the page and fallback metadata. */
  introduction: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public telephone number; blank hides it. */
  phone: string;
  /** Landmark description shown instead of a full street number. */
  locationLine: string;
  /** City for display and schema.org PostalAddress. */
  locality: string;
  /** State/region code for display and schema.org PostalAddress. */
  region: string;
  /** Postal code for display and schema.org PostalAddress. */
  postalCode: string;
  /** IANA time zone; keep aligned with site.config.json timeZone. */
  timeZone: string;
  /** One weekly schedule; Monday through Sunday, no overnight hours. */
  hours: readonly OpeningHours[];
  /** Owner-edited holiday closures and early-close dates (ISO YYYY-MM-DD). */
  specialDates: readonly SpecialDate[];
  /** Active season shown on the Stock page head and highlighted statically in the calendar. */
  currentSeason: {
    id: string;
    label: string;
    calendarSeason: CalendarSeason;
  };
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or delivery promises. */
    introduction: string;
    /** Suggestions for the message, not additional form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  name: 'Fernlight Nursery',
  tagline: 'Plants that thrive at 5,280 feet.',
  introduction:
    'Seasonal stock grown and chosen for Front Range clay, sun and wind, from a glasshouse yard near the Botanic Gardens.',
  email: 'hello@next-nursery-botanical.jamstacks.net',
  phone: '(303) 555-0164',
  locationLine: 'The yard on York Street, a short walk from the Denver Botanic Gardens',
  locality: 'Denver',
  region: 'CO',
  postalCode: '80206',
  timeZone: 'America/Denver',
  hours: [
    { day: 'Monday', opens: '08:00', closes: '17:30' },
    { day: 'Tuesday', opens: '08:00', closes: '17:30' },
    { day: 'Wednesday', opens: '08:00', closes: '17:30' },
    { day: 'Thursday', opens: '08:00', closes: '17:30' },
    { day: 'Friday', opens: '08:00', closes: '17:30' },
    { day: 'Saturday', opens: '08:00', closes: '17:30' },
    { day: 'Sunday', opens: '10:00', closes: '16:00' },
  ],
  specialDates: [
    { date: '2026-12-24', closed: false, opens: '08:00', closes: '14:00', note: 'Christmas Eve' },
    { date: '2026-12-25', closed: true, note: 'Christmas' },
    { date: '2027-01-01', closed: true, note: "New Year's Day" },
  ],
  currentSeason: {
    id: 'early-winter',
    label: 'Early winter',
    calendarSeason: 'winter',
  },
  enquiries: {
    title: 'Ask about a plant',
    introduction:
      "Tell us what you're after and we'll check the benches and reply by email, usually within one working day. A plant is only set aside or a delivery booked once we confirm it.",
    usefulToInclude: [
      'The plant name or stock tag',
      'Size and quantity',
      'Collect or deliver, with your neighbourhood or ZIP',
      "Your spot (sun, soil, water) if you'd like suggestions",
      'When you need it',
    ],
  },
};
