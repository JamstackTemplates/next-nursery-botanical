import type { ReactNode } from 'react';
import { business } from '../content/business';
import {
  DeliveryTruckArt,
  GlasshousePlate,
  GramaSprig,
  RidgeEdge,
  DocketEdge,
  SoilProfilePlate,
  StrataEdge,
} from './artwork';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

/* ---- 1. Home Hero ---- */
/**
 * Full-bleed painted glasshouse plate. On large screens the copy sits in the plate's own
 * paper margin on the left; on small screens the plate stacks beneath the copy.
 * A Front Range ridgeline closes the hero and leads into the glasshouse-bay bench section.
 */
function HeroRoot({ children }: ContentProps) {
  return (
    <section className="hero-stage topo-deco topo-bottom-left relative isolate overflow-hidden">
      <div className="wrap relative z-10 lg:grid lg:min-h-[clamp(36rem,50vw,52rem)] lg:grid-cols-12 lg:items-center">
        <div className="pb-2 pt-8 sm:pt-12 lg:col-span-5 lg:pb-28 lg:pt-10">
          {/* Hanging open-now chalkboard sign */}
          <div className="mb-5 -mt-2 sm:-mt-4">
            <OpenBadge
              hours={business.hours}
              specialDates={business.specialDates}
              timeZone={business.timeZone}
              variant="sign"
            />
          </div>
          {children}
        </div>
      </div>
      <GlasshousePlate
        priority
        className="plate-fade relative -mt-4 h-[19rem] overflow-hidden w-full sm:h-[27rem] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto"
        imgClassName="absolute inset-0 h-full w-full origin-[30%_60%] scale-[1.08] object-cover object-[84%_60%] lg:origin-[left_60%] lg:scale-[1.06] lg:object-[right_62%]"
      />
      <RidgeEdge fill="var(--surface)" back="var(--glass)" className="relative z-10 -mt-10 sm:-mt-16 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0" />
    </section>
  );
}

function HeroEyebrow({ children }: ContentProps) {
  return (
    <p className="mb-3 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.78rem] font-bold uppercase tracking-[0.16em] text-accent-ink">
      {children}
    </p>
  );
}

function HeroNote({ children }: ContentProps) {
  return <p className="pencil-note mt-5 max-w-sm -rotate-1 text-[1.65rem]">{children}</p>;
}

function HeroHeading({ children }: ContentProps) {
  return (
    <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.0] tracking-[-0.025em] text-ink text-balance sm:text-6xl lg:text-[4.1rem] xl:text-[4.6rem]">
      {children}
    </h1>
  );
}

function HeroIntroduction({ children }: ContentProps) {
  return <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">{children}</p>;
}

function HeroActions({ children }: ContentProps) {
  return <div className="mt-7 flex flex-wrap items-center gap-3">{children}</div>;
}

function HeroPrimary({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SiteLink href={href} className="button button-lg">
      {children} <span aria-hidden="true">→</span>
    </SiteLink>
  );
}

function HeroSecondary({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SiteLink href={href} className="button button-quiet button-lg">
      {children}
    </SiteLink>
  );
}

export const HomeHero = Object.assign(HeroRoot, {
  Eyebrow: HeroEyebrow,
  Note: HeroNote,
  Heading: HeroHeading,
  Introduction: HeroIntroduction,
  Actions: HeroActions,
  Primary: HeroPrimary,
  Secondary: HeroSecondary,
});

/* ---- 2. On the bench shelf ---- */
function BenchRoot({ children }: ContentProps) {
  return (
    <section className="glasshouse-bay relative isolate overflow-hidden pt-10 sm:pt-14">
      <GramaSprig className="sprig -right-4 top-6 hidden h-60 w-40 rotate-6 md:block" />
      {children}
    </section>
  );
}

function BenchHeader({ children }: ContentProps) {
  return (
    <div className="wrap mb-8 flex flex-wrap items-end justify-between gap-4">
      {children}
    </div>
  );
}

function BenchHeading({ children }: ContentProps) {
  return <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">{children}</h2>;
}

function BenchLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SiteLink href={href} className="text-link text-base">
      {children} →
    </SiteLink>
  );
}

function BenchRow({ children }: ContentProps) {
  return (
    <>
      <div className="wrap">
        <div className="bench-scroll">{children}</div>
      </div>
      <div className="bench-shelf-plank mt-1" aria-hidden="true" />
    </>
  );
}

export const BenchSection = Object.assign(BenchRoot, {
  Header: BenchHeader,
  Heading: BenchHeading,
  Link: BenchLink,
  Row: BenchRow,
});

/* ---- 3. Grown for the Front Range split ---- */
function FrontRangeRoot({ children }: ContentProps) {
  return (
    <section className="topo-deco relative">
      <div className="wrap grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SoilProfilePlate className="mx-auto w-full max-w-sm lg:max-w-md" />
        </div>
        <div className="lg:col-span-7">{children}</div>
      </div>
      {/* Cut-bank soil strata close the section and lead into the seed-tray calendar */}
      <StrataEdge fill="var(--surface)" />
    </section>
  );
}

function FrontRangeHeading({ children }: ContentProps) {
  return <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">{children}</h2>;
}

function FrontRangeList({ children }: ContentProps) {
  return <dl className="mt-6 divide-y divide-line border-y border-line">{children}</dl>;
}

function FrontRangeFact({ figure, children }: { figure: string; children: ReactNode }) {
  return (
    <div className="grid items-baseline gap-2 py-4 sm:grid-cols-12">
      <dt className="font-display text-4xl font-extrabold tracking-tight text-accent-ink sm:col-span-4 sm:text-5xl">
        {figure}
      </dt>
      <dd className="text-base text-muted sm:col-span-8">{children}</dd>
    </div>
  );
}

function FrontRangeLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <div className="mt-6">
      <SiteLink href={href} className="button button-quiet">
        {children} →
      </SiteLink>
    </div>
  );
}

export const FrontRangeSection = Object.assign(FrontRangeRoot, {
  Heading: FrontRangeHeading,
  List: FrontRangeList,
  Fact: FrontRangeFact,
  Link: FrontRangeLink,
});

/* ---- 5. Delivered across Denver terracotta band ---- */
function DeliveryBandRoot({ children }: ContentProps) {
  return (
    <section className="relative">
      {/* The van heads out under the Front Range */}
      <RidgeEdge fill="var(--terracotta-band-bg)" back="var(--terracotta-soft)" className="bg-surface" />
      <div className="terracotta-band pb-14 pt-6 sm:pt-4">
        <div className="wrap grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <DeliveryTruckArt className="w-full max-w-md" />
          </div>
          <div className="lg:col-span-7">{children}</div>
        </div>
      </div>
      {/* Perforated docket tear-off edge */}
      <DocketEdge fill="var(--terracotta-band-bg)" />
    </section>
  );
}

function DeliveryBandHeading({ children }: ContentProps) {
  return <h2 className="font-display text-3xl font-extrabold text-[#FFFDF7] sm:text-4xl">{children}</h2>;
}

function DeliveryBandRule({ children }: ContentProps) {
  return <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#FFFDF7]/90">{children}</p>;
}

function DeliveryBandStubs({ children }: ContentProps) {
  return <div className="mt-6 grid gap-3 sm:grid-cols-3">{children}</div>;
}

function DeliveryBandAction({ href, children }: { href: string; children: ReactNode }) {
  return (
    <div className="mt-6">
      <SiteLink href={href} className="button button-terracotta">
        {children} →
      </SiteLink>
    </div>
  );
}

export const DeliveryBand = Object.assign(DeliveryBandRoot, {
  Heading: DeliveryBandHeading,
  Rule: DeliveryBandRule,
  Stubs: DeliveryBandStubs,
  Action: DeliveryBandAction,
});
