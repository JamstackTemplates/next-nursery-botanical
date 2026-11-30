import type { Metadata } from 'next';
import { business } from '../../content/business';
import { calendarMonths } from '../../content/calendar';
import { conditions, frostSummary, showLocalGuide } from '../../content/conditions';
import { stock } from '../../content/stock';
import { SoilProfilePlate } from '../../components/artwork';
import { EnquiryBand } from '../../components/enquiry-band';
import { PageHead } from '../../components/page-head';
import { SeedTrayCalendar } from '../../components/seed-tray';
import { SpotFinder } from '../../components/spot-finder';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Local conditions',
  description: showLocalGuide
    ? 'Front Range growing guide for Denver gardens, with frost dates, a plant finder and a month-by-month planting calendar.'
    : 'Find nursery plants based on the light, water and soil in your garden.',
  alternates: { canonical: absoluteUrl('/conditions/') },
};

function PeaksFrostArt() {
  return (
    <svg
      viewBox="0 0 320 140"
      fill="none"
      role="img"
      aria-label="Front Range skyline with a dashed May 15 frost line."
      className="w-full max-w-xs"
    >
      <rect x="4" y="4" width="312" height="132" rx="4" fill="var(--glass)" stroke="var(--ink)" strokeWidth="1.5" />
      <path d="M4 104 L68 54 L124 82 L198 32 L262 74 L316 48 L316 136 L4 136 Z" fill="var(--primary)" fillOpacity="0.24" />
      <path d="M4 104 L68 54 L124 82 L198 32 L262 74 L316 48" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 92 H308" stroke="var(--terracotta)" strokeWidth="1.75" strokeDasharray="6 5" />
      <text x="16" y="24" fill="var(--terracotta)" fontSize="11" fontWeight="700" letterSpacing="1">
        FROST LINE · MAY 15 — OCT 1
      </text>
    </svg>
  );
}

export default function ConditionsPage() {
  return (
    <>
      <PageHead
        eyebrow={showLocalGuide ? 'Denver & Front Range' : 'Growing advice'}
        title={showLocalGuide ? 'Gardening on the Front Range' : 'Plants for your garden'}
        art={showLocalGuide ? <PeaksFrostArt /> : undefined}
      >
        <p>{showLocalGuide
          ? 'High-altitude sun, alkaline clay, dry air, winter chinook gusts, summer hail and late May frosts shape everything we stock on the benches.'
          : 'Tell us about the light, soil and water in your garden. We can suggest plants from the benches for your conditions.'}</p>
      </PageHead>

      {/* Six condition notes pinned beside the soil profile */}
      {showLocalGuide && (
        <section className="wrap py-14" aria-labelledby="conditions-heading">
          <div className="mb-8">
            <p className="eyebrow">Soil &amp; sky profile</p>
            <h2 id="conditions-heading" className="mt-1 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Six Front Range realities
            </h2>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-8">
              <SoilProfilePlate className="mx-auto w-full max-w-[20rem] lg:max-w-none" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {conditions.map(note => (
                <article
                  key={note.id}
                  className="flex flex-col justify-between rounded border border-line bg-surface p-5"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 border-b border-line pb-2">
                      <span className="font-display text-2xl font-extrabold text-accent-ink">{note.figure}</span>
                      <span className="text-xs font-bold uppercase tracking-wider text-muted">{note.stratum}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-ink">{note.label}</h3>
                    <p className="mt-1.5 text-sm text-muted">{note.detail}</p>
                  </div>
                  <p className="mt-3 border-t border-dashed border-line pt-2.5 text-sm font-medium text-ink">
                    {note.advice}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {/* Interactive Plants for your spot finder */}
      <section className="border-y border-line bg-paper/60 py-14" aria-labelledby="finder-heading">
        <div className="wrap">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Potting-bench matcher</p>
            <h2 id="finder-heading" className="mt-1 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Plants for your spot
            </h2>
            <p className="mt-2 text-base text-muted">
              Pick the light, the most water you plan to give once settled, and your soil. {showLocalGuide
                ? 'See hardy outdoor stock for Zone 6 or colder.'
                : 'See matching outdoor stock and ask us which plants will thrive in your garden.'}
            </p>
          </div>
          <SpotFinder items={stock} regional={showLocalGuide} />
        </div>
      </section>

      {/* Frost dates garden thermometer */}
      {showLocalGuide && (
        <section className="wrap py-14" aria-labelledby="frost-heading">
          <div className="rounded-lg border-2 border-line bg-surface p-6 sm:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="eyebrow">Denver frost window</p>
                <h2 id="frost-heading" className="mt-1 font-display text-3xl font-extrabold text-ink">
                  {frostSummary.hardinessZone}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Average last spring frost lands around <strong>{frostSummary.lastSpringFrost}</strong>, and the first
                  autumn freeze arrives around <strong>{frostSummary.firstAutumnFrost}</strong> — roughly{' '}
                  {frostSummary.growingSeasonDays}.
                </p>
              </div>
              <div className="lg:col-span-7">
                {/* Garden thermometer bar */}
                <div className="rounded border border-line bg-paper p-5">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted">
                    <span>Last spring frost</span>
                    <span>Frost-free window</span>
                    <span>First autumn frost</span>
                  </div>
                  <div className="relative mt-3 h-5 overflow-hidden rounded-full border border-ink/40 bg-glass">
                    <div
                      className="absolute inset-y-0 left-[22%] right-[22%] rounded-full bg-terracotta"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between font-display text-lg font-extrabold text-ink">
                    <span>{frostSummary.lastSpringFrost}</span>
                    <span className="text-sm font-semibold text-terracotta">{frostSummary.growingSeasonDays}</span>
                    <span>{frostSummary.firstAutumnFrost}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      {/* Full 12-month planting calendar */}
      {showLocalGuide && (
        <section className="wrap py-6" aria-labelledby="calendar-heading">
          <div className="mb-8">
            <p className="eyebrow">Seed-tray guide</p>
            <h2 id="calendar-heading" className="mt-1 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Month-by-month planting calendar
            </h2>
          </div>
          <SeedTrayCalendar
            months={calendarMonths}
            staticSeason={business.currentSeason.calendarSeason}
            detailed
          />
        </section>
      )}
      <EnquiryBand>
        <EnquiryBand.Copy>
          <EnquiryBand.Heading>Not sure what will take in that corner?</EnquiryBand.Heading>
          <EnquiryBand.Body>
            Describe your spot and we&apos;ll suggest plants from the benches.
          </EnquiryBand.Body>
        </EnquiryBand.Copy>
        <EnquiryBand.Action>Ask about a plant</EnquiryBand.Action>
      </EnquiryBand>
    </>
  );
}
