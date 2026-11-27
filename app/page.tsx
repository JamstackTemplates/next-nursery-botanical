import type { Metadata } from 'next';
import { business } from '../content/business';
import { calendarMonths } from '../content/calendar';
import { deliveryZones } from '../content/delivery';
import { stock } from '../content/stock';
import { GramaSprig, PenstemonSprig } from '../components/artwork';
import { EnquiryBand } from '../components/enquiry-band';
import {
  BenchSection,
  DeliveryBand,
  FrontRangeSection,
  HomeHero,
} from '../components/home-sections';
import { SeedTrayCalendar } from '../components/seed-tray';
import { StakeTag } from '../components/stake-tag';
import { VisitBlock } from '../components/visit-block';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/') },
};

export default function HomePage() {
  const featured = stock.filter(item => item.featured);

  return (
    <>
      {/* 1. Hero — Painted glasshouse plate + Front Range ridgeline edge */}
      <HomeHero>
        <HomeHero.Eyebrow>
          <span>Denver, Colorado</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span>{business.currentSeason.label} benches</span>
        </HomeHero.Eyebrow>
        <HomeHero.Heading>Plants that thrive at 5,280 feet.</HomeHero.Heading>
        <HomeHero.Introduction>
          Seasonal stock grown and chosen for Front Range clay, sun and wind, from a glasshouse yard near the Botanic Gardens.
        </HomeHero.Introduction>
        <HomeHero.Actions>
          <HomeHero.Primary href="/stock/">See this season&apos;s stock</HomeHero.Primary>
          <HomeHero.Secondary href="/contact/">Ask about a plant</HomeHero.Secondary>
        </HomeHero.Actions>
        <HomeHero.Note>Natives, xeric perennials &amp; trees, tagged for the yard.</HomeHero.Note>
      </HomeHero>

      {/* 2. On the bench this week — Cedar bench shelf with 6 stake tags */}
      <BenchSection>
        <BenchSection.Header>
          <div>
            <p className="eyebrow">{business.currentSeason.label} selection</p>
            <BenchSection.Heading>On the bench this week</BenchSection.Heading>
          </div>
          <BenchSection.Link href="/stock/">All seasonal stock</BenchSection.Link>
        </BenchSection.Header>
        <BenchSection.Row>
          {featured.map(item => (
            <StakeTag key={item.id} item={item} compact />
          ))}
        </BenchSection.Row>
      </BenchSection>

      {/* 3. Grown for the Front Range — Soil profile split + oversized figures */}
      <FrontRangeSection>
        <p className="eyebrow">Local conditions</p>
        <FrontRangeSection.Heading>Grown for the Front Range</FrontRangeSection.Heading>
        <FrontRangeSection.List>
          <FrontRangeSection.Fact figure="5,280 ft">
            Intense sun and fast-drying soil — plants need strong UV tolerance from day one.
          </FrontRangeSection.Fact>
          <FrontRangeSection.Fact figure="15 in.">
            Average yearly rainfall — xeric and low-water choices settle cleanly without constant watering.
          </FrontRangeSection.Fact>
          <FrontRangeSection.Fact figure="pH 7.8">
            Alkaline clay is the norm — skip acid-loving fuss and plant what roots gladly into heavy soil.
          </FrontRangeSection.Fact>
          <FrontRangeSection.Fact figure="May 15">
            Typical last spring frost — hardy natives go in early while tender starts wait for warm nights.
          </FrontRangeSection.Fact>
        </FrontRangeSection.List>
        <FrontRangeSection.Link href="/conditions/">Find plants for your spot</FrontRangeSection.Link>
      </FrontRangeSection>

      {/* 4. Through the year — 12-cell seed-tray planting calendar on a pressed-paper band */}
      <section className="surface-band relative isolate overflow-hidden">
        <PenstemonSprig className="sprig -left-6 bottom-6 hidden h-72 w-32 rotate-3 lg:block" />
        <div className="wrap py-12 sm:py-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Planting calendar</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Through the year
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Twelve months of Front Range timing, from dormant tree planting to autumn seed heads.
          </p>
        </div>
        <SeedTrayCalendar
          months={calendarMonths}
          staticSeason={business.currentSeason.calendarSeason}
          timeZone={business.timeZone}
        />
        </div>
      </section>

      {/* 5. Delivered across Denver — Full-bleed terracotta band + torn docket stubs */}
      <DeliveryBand>
        <p className="text-xs font-bold uppercase tracking-widest text-[#FFFDF7]/80">
          Van &amp; flatbed runs
        </p>
        <DeliveryBand.Heading>Delivered across Denver</DeliveryBand.Heading>
        <DeliveryBand.Rule>
          Van runs cover potted stock across three zones from York Street; trees 15 gal and up and living spruce go on the flatbed truck (+$40) once we confirm stock and a day by enquiry.
        </DeliveryBand.Rule>
        <DeliveryBand.Stubs>
          {deliveryZones.map(z => (
            <div key={z.id} className="docket-stub rounded-sm p-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-sm font-bold text-tag-ink">{z.zone}</span>
                <span className="font-hand text-3xl leading-none text-terracotta">${z.feeUsd}</span>
              </div>
              <p className="mt-1 text-xs font-semibold text-tag-muted">{z.distanceLabel}</p>
              <p className="mt-0.5 text-xs text-tag-muted">{z.day}</p>
            </div>
          ))}
        </DeliveryBand.Stubs>
        <DeliveryBand.Action href="/delivery/">Delivery details</DeliveryBand.Action>
      </DeliveryBand>

      {/* 6. Visit the yard — Chalkboard A-frame + landmark & pinned closures */}
      <section className="topo-deco relative">
        <GramaSprig className="sprig right-[2%] top-10 hidden h-56 w-36 -rotate-3 lg:block" />
        <div className="wrap py-16">
        <div className="mb-8">
          <p className="eyebrow">York Street glasshouse</p>
          <h2 className="mt-1 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Visit the yard
          </h2>
        </div>
        <VisitBlock />
        </div>
      </section>

      {/* 7. Closing enquiry — Oversized horizontal stake tag */}
      <EnquiryBand>
        <EnquiryBand.Copy>
          <EnquiryBand.Heading>Looking for something that isn&apos;t on the bench?</EnquiryBand.Heading>
          <EnquiryBand.Body>
            Tell us the plant, the size and when you need it. We&apos;ll check the benches and our growers and reply.
          </EnquiryBand.Body>
        </EnquiryBand.Copy>
        <EnquiryBand.Action>Ask about a plant</EnquiryBand.Action>
      </EnquiryBand>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />
    </>
  );
}
