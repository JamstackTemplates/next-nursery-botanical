import { business } from '../content/business';
import { weeklyHoursLabel } from '../lib/hours';
import { YardAddress } from './nursery-details';
import { FernlightMark, PotRimDivider } from './artwork';
import { SiteLink } from './site-link';

export function SiteFooter() {
  const hoursLabel = weeklyHoursLabel(business.hours);
  return (
    <footer className="mt-20">
      <PotRimDivider />
      <div className="cedar-slat-band py-10 text-ink">
        <div className="wrap grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold">
              <FernlightMark size={30} />
              <span>{business.name}</span>
            </div>
            <YardAddress className="mt-3 max-w-sm text-sm leading-relaxed not-italic" />
            {hoursLabel && <p className="mt-2 text-sm font-medium">{hoursLabel}</p>}
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider">Yard desk</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li>
                <a className="font-semibold underline wrap-anywhere" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
              </li>
              {business.phone ? (
                <li>
                  <a className="font-semibold underline" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>
                    {business.phone}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider">Explore</h2>
            <ul className="mt-3 space-y-1.5 text-sm font-semibold">
              <li><SiteLink href="/">Home</SiteLink></li>
              <li><SiteLink href="/stock/">Seasonal stock</SiteLink></li>
              <li><SiteLink href="/conditions/">Local conditions</SiteLink></li>
              <li><SiteLink href="/delivery/">Delivery</SiteLink></li>
              <li><SiteLink href="/contact/">Contact</SiteLink></li>
            </ul>
          </nav>
        </div>

        <div className="wrap mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-bench-edge/40 pt-5 text-xs">
          <p>{business.name} · Seasonal stock</p>
          <span title="Made with love by jamstacks.net">
            with <span role="img" aria-label="love">❤️</span>{' '}
            <a className="underline" href="https://jamstacks.net">jamstacks.net</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
