import { DarkModeToggle } from 'jamstacks';
import { business } from '../content/business';
import { FernlightMark, GlazingBarRule } from './artwork';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';

export function SiteHeader() {
  return (
    <header className="bg-surface">
      <div className="wrap flex min-h-20 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
        <SiteLink
          href="/"
          className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-ink no-underline hover:no-underline sm:text-xl"
        >
          <FernlightMark size={34} />
          <span>{business.name}</span>
        </SiteLink>

        <div className="hidden lg:block">
          <OpenBadge
            hours={business.hours}
            specialDates={business.specialDates}
            timeZone={business.timeZone}
            variant="chip"
          />
        </div>

        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold sm:gap-x-5 sm:text-[0.95rem]">
          <SiteLink href="/stock/" markCurrent="page" className="text-ink hover:text-primary">
            Stock
          </SiteLink>
          <SiteLink href="/conditions/" markCurrent="page" className="text-ink hover:text-primary">
            Local conditions
          </SiteLink>
          <SiteLink href="/delivery/" markCurrent="page" className="text-ink hover:text-primary">
            Delivery
          </SiteLink>
          <SiteLink href="/contact/" markCurrent="page" className="text-ink hover:text-primary">
            Contact
          </SiteLink>
          <DarkModeToggle />
        </nav>
      </div>
      <GlazingBarRule />
    </header>
  );
}
