import { business, mapAddress, serviceArea } from '../content/business.ts';
import { mapSearchUrl } from './maps.ts';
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

  const specialOpeningHoursSpecification = (business.hours.length ? business.specialDates : []).map(special => ({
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
    ...(mapAddress ? {
      address: {
        '@type': 'PostalAddress',
        ...(business.streetAddress ? { streetAddress: business.streetAddress } : {}),
        ...(business.locality ? { addressLocality: business.locality } : {}),
        ...(business.region ? { addressRegion: business.region } : {}),
        ...(business.postalCode ? { postalCode: business.postalCode } : {}),
        ...(business.country ? { addressCountry: business.country } : {}),
      },
      hasMap: mapSearchUrl(mapAddress),
    } : {}),
    ...(serviceArea ? { areaServed: serviceArea } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    ...(specialOpeningHoursSpecification.length > 0 ? { specialOpeningHoursSpecification } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
