import { business, mapAddress } from '../content/business';
import { formatClock12 } from '../lib/hours';
import { mapDirectionsUrl } from '../lib/maps';
import { YardAddress } from './nursery-details';
import { ClockIcon, MailIcon, PhoneIcon } from './icons';
import { OpenBadge } from './open-badge';

function formatSpecialDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

/** Chalkboard A-frame hours + landmark, phone, email and pinned holiday closure note. */
export function VisitBlock({ compact = false, hideContactLinks = false }: { compact?: boolean; hideContactLinks?: boolean }) {
  const hasHours = business.hours.length > 0;
  const hasDetails = Boolean(mapAddress || !hideContactLinks);
  const hasSpecialDates = hasHours && business.specialDates.length > 0;
  if (!hasHours && !hasDetails) return null;

  return (
    <div className={compact ? 'grid gap-6' : 'grid items-start gap-8 lg:grid-cols-12'}>
      {/* Chalkboard A-frame hours */}
      {hasHours && (
        <div className={compact ? '' : 'lg:col-span-6'}>
          <div className="chalkboard-frame rounded-md p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-chalk-ink/20 pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-chalk-ink/80">
                <ClockIcon size={16} />
                Yard hours
              </span>
              <OpenBadge
                hours={business.hours}
                specialDates={business.specialDates}
                variant="inline"
                className="text-chalk-ink"
              />
            </div>

            <table className="mt-4 w-full text-left text-sm text-chalk-ink">
              <caption className="sr-only">Weekly nursery yard hours</caption>
              <thead>
                <tr className="border-b border-chalk-ink/20 text-xs uppercase tracking-wider text-chalk-ink/70">
                  <th scope="col" className="py-1.5 font-semibold">Day</th>
                  <th scope="col" className="py-1.5 text-right font-semibold">Hours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-chalk-ink/15">
                {business.hours.map(entry => (
                  <tr key={entry.day}>
                    <th scope="row" className="py-1.5 font-medium">{entry.day}</th>
                    <td className="py-1.5 text-right tabular-nums">
                      {entry.opens && entry.closes
                        ? `${formatClock12(entry.opens)} – ${formatClock12(entry.closes)}`
                        : 'Closed'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Landmark, contact lines and pinned holiday note */}
      {(hasDetails || hasSpecialDates) && (
        <div className={compact ? 'grid gap-5' : 'grid gap-6 ' + (hasHours ? 'lg:col-span-6' : 'lg:col-span-8')}>
          {hasDetails && (
            <div>
              <h3 className="font-display text-xl font-bold text-ink">{mapAddress ? 'Find the yard' : 'Contact the yard'}</h3>
              <YardAddress className="mt-2 text-base text-muted not-italic" />
              {mapAddress && (
                <p className="mt-2 text-sm"><a className="text-link" href={mapDirectionsUrl(mapAddress)}>Get directions</a></p>
              )}
              {!hideContactLinks ? (
                <div className="mt-4 flex flex-col gap-2.5 text-sm">
                  {business.phone ? (
                    <a
                      className="inline-flex items-center gap-2 font-semibold text-ink underline hover:text-primary"
                      href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}
                    >
                      <PhoneIcon size={16} />
                      {business.phone}
                    </a>
                  ) : null}
                  <a
                    className="inline-flex items-center gap-2 font-semibold text-ink underline hover:text-primary wrap-anywhere"
                    href={`mailto:${business.email}`}
                  >
                    <MailIcon size={16} />
                    {business.email}
                  </a>
                </div>
              ) : null}
            </div>
          )}

          {/* Pinned holiday closures note */}
          {hasSpecialDates ? (
            <div className="relative rounded border border-tag-edge bg-tag-white p-4 text-tag-ink shadow-sm">
              <span
                aria-hidden="true"
                className="absolute -top-2 left-6 h-4 w-4 rounded-full border-2 border-tag-ink bg-terracotta"
              />
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-tag-muted">
                Holiday hours &amp; closures
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm">
                {business.specialDates.map(item => (
                  <li key={item.date} className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold">
                      {formatSpecialDate(item.date)} ({item.note})
                    </span>
                    <span className="font-hand text-xl leading-none text-terracotta">
                      {item.closed
                        ? 'Closed'
                        : `Closes ${formatClock12(item.closes!)}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
