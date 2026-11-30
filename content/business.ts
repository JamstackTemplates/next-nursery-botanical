import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, type OpeningHours, type SpecialDate } from '../lib/hours.ts';

export const headline: string = "Plants that thrive at 5,280 feet.";
export const introduction: string = "Seasonal stock grown and chosen for Front Range clay, sun and wind, from a glasshouse yard near the Botanic Gardens.";
export const publicEmail: string = "hello@next-nursery-botanical.jamstacks.net";
export const publicPhone: string = "(303) 555-0164";
export const serviceArea: string = "the Denver metro area";

// Keep one line each for street, locality, region, postal code and country.
export const postalAddress = "York Street\nDenver\nCO\n80206\nUS";
const [streetAddress = '', locality = '', region = '', postalCode = '', country = ''] = postalAddress.split('\n');
export const mapAddress = [streetAddress, locality, [region, postalCode].filter(Boolean).join(' '), country].filter(Boolean).join(', ');
export const openingSchedule = "Mo-Sa 08:00–17:30; Su 10:00–16:00";

export type CalendarSeason = 'winter' | 'spring' | 'summer' | 'autumn';

export interface Business {
  /** Public display name from site.config.json. */
  name: string;
  /** Plain-text introduction used by the page and fallback metadata. */
  introduction: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public telephone number; blank hides it. */
  phone: string;
  streetAddress: string;
  /** City for display and schema.org PostalAddress. */
  locality: string;
  /** State/region code for display and schema.org PostalAddress. */
  region: string;
  /** Postal code for display and schema.org PostalAddress. */
  postalCode: string;
  country: string;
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
  name: config.name,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  streetAddress,
  locality,
  region,
  postalCode,
  country,
  hours: parseOpeningHours(openingSchedule),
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
      'Collect or deliver, with your neighbourhood or postal code',
      "Your spot (sun, soil, water) if you'd like suggestions",
      'When you need it',
    ],
  },
};
