import { EmptyPot404Art } from '../components/artwork';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return (
    <section className="wrap py-16">
      <div className="mx-auto grid max-w-3xl items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <EmptyPot404Art className="mx-auto w-full max-w-xs" />
        </div>
        <div className="md:col-span-7">
          <div className="stake-tag-body p-7 sm:p-8">
            <p className="eyebrow text-tag-muted">404</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-tag-ink sm:text-4xl">
              This tag&apos;s bench is empty.
            </h1>
            <p className="mt-3 text-base text-tag-muted">
              The page may have sold out or moved. Try the stock benches or ask us directly.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <SiteLink href="/stock/" className="button">See seasonal stock</SiteLink>
              <SiteLink href="/" className="button button-quiet">Home</SiteLink>
              <SiteLink href="/contact/" className="button button-quiet">Contact</SiteLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
