import { business } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';

/** GardenStore schema.org JSON-LD derived directly from content/business.ts. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openingHoursSpecification = business.hours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  const specialOpeningHoursSpecification = business.specialDates.map(special => ({
    '@type': 'OpeningHoursSpecification',
    validFrom: special.date,
    validThrough: special.date,
    ...(special.closed ? {} : { opens: special.opens, closes: special.closes }),
    description: special.closed ? `Closed for ${special.note}` : `${special.note} special hours`,
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'GardenStore',
    name: business.name,
    description: business.introduction,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.locality,
      addressRegion: business.region,
      postalCode: business.postalCode,
      addressCountry: 'US',
    },
    openingHoursSpecification,
    ...(specialOpeningHoursSpecification.length > 0 ? { specialOpeningHoursSpecification } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
