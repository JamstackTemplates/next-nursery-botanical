import type { Metadata } from 'next';
import { business } from '../../content/business';
import { stock } from '../../content/stock';
import { GlasshousePlate } from '../../components/artwork';
import { EnquiryBand } from '../../components/enquiry-band';
import { PageHead } from '../../components/page-head';
import { StockBrowser } from '../../components/stock-browser';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Seasonal stock',
  description: `Current ${business.currentSeason.label.toLowerCase()} benches at Fernlight Nursery: native grasses, perennials, shrubs, trees, bulbs and houseplants for Denver gardens.`,
  alternates: { canonical: absoluteUrl('/stock/') },
};

const STATUS_KEY = [
  {
    label: 'In stock',
    tone: 'text-primary',
    meaning: 'On the glasshouse or yard benches this week. Enquire to ask us to set one aside.',
  },
  {
    label: 'Low stock',
    tone: 'text-terracotta',
    meaning: 'Only a handful left on the bench; email first so we can check before you drive over.',
  },
  {
    label: 'Arriving',
    tone: 'text-primary',
    meaning: 'Expected date from our growers. Ask to be notified once pots are unloaded.',
  },
  {
    label: 'Sold out',
    tone: 'text-terracotta pencil-strike',
    meaning: 'Finished for the current window. Enquire for the next seasonal run or a close substitute.',
  },
] as const;

export default function StockPage() {
  return (
    <>
      <PageHead
        eyebrow="Seasonal stock"
        title={`On the benches: ${business.currentSeason.label.toLowerCase()}`}
        art={
          <GlasshousePlate
            decorative
            className="plate-crop relative aspect-[4/3] w-[19rem] -rotate-1 overflow-hidden rounded-md border-[6px] border-tag-white shadow-[0_18px_30px_-16px_rgba(16,26,23,0.5)] sm:w-[22rem]"
            imgClassName="absolute inset-0 h-full w-full object-cover object-[86%_70%] scale-[1.35] origin-[86%_70%]"
          />
        }
      >
        <p>
          Current bench list for <strong>{business.currentSeason.label}</strong>. Stock changes weekly. Every item can be
          asked about by enquiry; nothing is held until we reply.
        </p>
      </PageHead>

      <StockBrowser items={stock} />

      {/* Status key as four small tags */}
      <section className="wrap mt-16" aria-labelledby="status-key-heading">
        <h2 id="status-key-heading" className="font-display text-2xl font-extrabold text-ink">
          Reading the stake tags
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATUS_KEY.map(entry => (
            <div key={entry.label} className="stake-tag-body p-4">
              <p className={`font-hand text-2xl leading-none ${entry.tone}`}>{entry.label}</p>
              <p className="mt-2 text-sm leading-snug text-tag-muted">{entry.meaning}</p>
            </div>
          ))}
        </div>
      </section>

      <EnquiryBand>
        <EnquiryBand.Copy>
          <EnquiryBand.Heading>Need a specific size or variety?</EnquiryBand.Heading>
          <EnquiryBand.Body>
            Ask us to check stock, set a plant aside or source a size we don&apos;t carry. Nothing is held until we confirm by email.
          </EnquiryBand.Body>
        </EnquiryBand.Copy>
        <EnquiryBand.Action>Ask about a plant</EnquiryBand.Action>
      </EnquiryBand>
    </>
  );
}
