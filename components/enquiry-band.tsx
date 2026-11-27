import type { ReactNode } from 'react';
import { PotRimDivider } from './artwork';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

function EnquiryBandRoot({ children, withDivider = true }: ContentProps & { withDivider?: boolean }) {
  return (
    <section className="mt-16">
      {withDivider ? <PotRimDivider className="mb-10" /> : null}
      <div className="wrap">
        <div className="relative mx-auto max-w-4xl rounded-xl border-2 border-tag-edge bg-tag-white p-7 text-tag-ink shadow-md sm:p-10">
          {/* Horizontal stake-tag notch accent on left */}
          <span
            aria-hidden="true"
            className="absolute left-4 top-1/2 hidden h-4 w-4 -translate-y-1/2 rounded-full border border-tag-edge bg-paper sm:block"
          />
          <div className="flex flex-col items-start justify-between gap-6 sm:pl-6 md:flex-row md:items-center">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

function Copy({ children }: ContentProps) {
  return <div className="max-w-xl">{children}</div>;
}

function Heading({ children }: ContentProps) {
  return <h2 className="font-display text-2xl font-extrabold leading-tight text-tag-ink sm:text-3xl">{children}</h2>;
}

function Body({ children }: ContentProps) {
  return <p className="mt-2.5 text-base leading-relaxed text-tag-muted">{children}</p>;
}

function Action({ children }: ContentProps) {
  return (
    <SiteLink href="/contact/" className="button shrink-0">
      {children}
    </SiteLink>
  );
}

export const EnquiryBand = Object.assign(EnquiryBandRoot, { Copy, Heading, Body, Action });
