import type { Metadata } from 'next';
import { business, mapAddress, serviceArea } from '../../content/business';
import { deliveryRules, deliveryZones } from '../../content/delivery';
import { DeliveryTruckArt, ZoneRingsArt } from '../../components/artwork';
import { EnquiryBand } from '../../components/enquiry-band';
import { TrolleyIcon, TruckIcon, VanIcon } from '../../components/icons';
import { PageHead } from '../../components/page-head';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Delivery',
  description: 'Ask about plant delivery or yard collection from ' + business.name + '.',
  alternates: { canonical: absoluteUrl('/delivery/') },
};

export default function DeliveryPage() {
  return (
    <>
      <PageHead
        eyebrow={serviceArea ? 'Delivery across ' + serviceArea : 'Delivery enquiries'}
        title="Delivered from the yard"
        art={<DeliveryTruckArt className="w-full max-w-sm" />}
      >
        <p>
          Deliveries are arranged by enquiry after we confirm stock and a date by email. Nothing is scheduled or charged
          until we reply.
        </p>
      </PageHead>

      {/* Zones: concentric rings beside carbon-copy delivery docket */}
      {deliveryZones.length > 0 && (
        <section className="wrap py-14" aria-labelledby="zones-heading">
          <div className="mb-8">
            <p className="eyebrow">Distance from the nursery</p>
            <h2 id="zones-heading" className="mt-1 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Delivery zones &amp; fees
            </h2>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ZoneRingsArt className="mx-auto w-full max-w-xs" />
            </div>
            <div className="lg:col-span-7">
              <div className="docket-paper rounded-md p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-tag-ink/20 pb-3">
                  <span className="font-display text-lg font-extrabold text-tag-ink">
                    {business.name} delivery docket
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-tag-muted">
                    Min. order $75
                  </span>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm text-tag-ink">
                    <caption className="sr-only">Delivery zones, distance bands, fees and scheduled days</caption>
                    <thead>
                      <tr className="border-b border-tag-edge text-xs uppercase tracking-wider text-tag-muted">
                        <th scope="col" className="py-2 pr-3 font-bold">Zone</th>
                        <th scope="col" className="py-2 pr-3 font-bold">Distance</th>
                        <th scope="col" className="py-2 pr-3 font-bold">Run day</th>
                        <th scope="col" className="py-2 text-right font-bold">Van fee</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-tag-edge/70">
                      {deliveryZones.map(z => (
                        <tr key={z.id}>
                          <th scope="row" className="py-3 pr-3 align-top font-display font-bold">
                            {z.zone}
                            <span className="mt-0.5 block font-sans text-xs font-normal text-tag-muted">
                              {z.areas}
                            </span>
                          </th>
                          <td className="py-3 pr-3 align-top whitespace-nowrap">{z.distanceLabel}</td>
                          <td className="py-3 pr-3 align-top">{z.day}</td>
                          <td className="py-3 text-right align-top font-hand text-3xl leading-none text-terracotta">
                            ${z.feeUsd}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      {/* Three loading bays: Van, Truck, Collect-only */}
      {deliveryZones.length > 0 && (
        <section className="border-y border-line bg-surface py-14" aria-labelledby="vehicles-heading">
          <div className="wrap">
            <p className="eyebrow">Loading bays</p>
            <h2 id="vehicles-heading" className="mt-1 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Van, flatbed truck &amp; yard collection
            </h2>

            <div className="mt-8 grid divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="py-6 md:px-6 md:first:pl-0">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded border border-line bg-paper text-primary">
                  <VanIcon size={26} />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">Nursery van</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Perennials, grasses, shrubs up to #5, bulbs, cacti and houseplants travel in padded crates in our
                  covered van at the standard zone fee.
                </p>
              </div>

              <div className="py-6 md:px-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded border border-line bg-paper text-terracotta">
                  <TruckIcon size={26} />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">Flatbed truck (+$40)</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Trees 15 gal and up and living holiday spruce require the flatbed with liftgate. Placed carefully at the
                  kerb or driveway.
                </p>
              </div>

              <div className="py-6 md:px-6 md:last:pr-0">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded border border-line bg-paper text-ink">
                  <TrolleyIcon size={26} />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">Collect-only items</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Loose seed garlic, fragile bowls and small single-unit orders are held at the yard office after we
                  confirm your enquiry.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
      {/* Delivery rules as a clipboard checklist */}
      {deliveryZones.length > 0 && (
        <section className="wrap py-14" aria-labelledby="rules-heading">
          <div className="mx-auto max-w-3xl rounded-lg border-2 border-bench-edge/60 bg-tag-white p-7 text-tag-ink shadow-sm sm:p-9">
            <div className="mx-auto -mt-10 mb-5 flex h-6 w-28 items-center justify-center rounded-t-md border-2 border-bench-edge bg-bench text-[0.65rem] font-bold uppercase tracking-widest text-tag-ink">
              Yard docket
            </div>
            <h2 id="rules-heading" className="font-display text-2xl font-extrabold text-tag-ink">
              Delivery rules
            </h2>
            <ul className="mt-5 space-y-3 text-base">
              {deliveryRules.map(rule => (
                <li key={rule} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border border-primary text-xs font-bold text-primary"
                  >
                    ✓
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {/* Collecting yourself on a cedar slat band */}
      {mapAddress && (
        <section className="cedar-slat-band py-12 text-ink" aria-labelledby="collect-heading">
          <div className="wrap grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="text-xs font-bold uppercase tracking-widest">Yard collection</p>
              <h2 id="collect-heading" className="mt-1 font-display text-3xl font-extrabold">
                Collecting yourself
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed">
                Ask us to confirm where and when to collect your plants before you travel to the yard.
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <p className="font-display text-sm font-bold">Need us to set plants aside?</p>
              <p className="mt-1 text-sm">Send an enquiry first; we&apos;ll confirm by reply before holding stock.</p>
            </div>
          </div>
        </section>
      )}
      <EnquiryBand>
        <EnquiryBand.Copy>
          <EnquiryBand.Heading>Ask about delivery for your order.</EnquiryBand.Heading>
          <EnquiryBand.Body>
            Include the plants, sizes and your neighbourhood or postal code. We&apos;ll confirm stock, the run day and the fee
            by email.
          </EnquiryBand.Body>
        </EnquiryBand.Copy>
        <EnquiryBand.Action>Ask about a plant</EnquiryBand.Action>
      </EnquiryBand>
    </>
  );
}
