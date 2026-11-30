import { showLocalGuide } from '../content/conditions';
import { formatArrivingDate, formatPrice, type StockItem } from '../content/stock';
import { PlantPotSilhouette } from './artwork';
import { ColumbineIcon, LightGlyph, SnowflakeIcon, WaterDropsIcon } from './icons';
import { SiteLink } from './site-link';

const LIGHT_LABELS: Record<string, string> = {
  'full-sun': 'Full sun',
  'part-shade': 'Part shade',
  shade: 'Shade',
  indoor: 'Indoor',
};

const DELIVERY_LABELS: Record<string, string> = {
  van: 'Van',
  truck: 'Truck',
  'collect-only': 'Collect only',
};

function statusLabel(item: StockItem): string {
  if (item.status === 'in-stock') return 'In stock';
  if (item.status === 'low') return 'Low stock';
  if (item.status === 'arriving' && item.arriving) return `Arriving ${formatArrivingDate(item.arriving)}`;
  return 'Sold out';
}

export function StakeTag({ item, compact = false }: { item: StockItem; compact?: boolean }) {
  const soldOut = item.status === 'sold-out';
  const low = item.status === 'low';
  const arriving = item.status === 'arriving';

  const statusColor = soldOut
    ? 'text-terracotta'
    : low
      ? 'text-terracotta'
      : arriving
        ? 'text-primary'
        : 'text-primary';

  return (
    <article className="stake-tag-card flex flex-col justify-end" data-stock-id={item.id} data-status={item.status}>
      <div className={`stake-tag-body flex flex-1 flex-col ${compact ? 'p-3.5' : 'p-4'}`}>
        {/* Tag punch-hole */}
        <span
          aria-hidden="true"
          className="mx-auto mb-2 block h-2.5 w-2.5 rounded-full border border-tag-edge bg-paper"
        />

        {/* Common & botanical name */}
        <h3 className={`font-display font-bold leading-snug text-tag-ink ${compact ? 'text-[0.98rem]' : 'text-[1.08rem]'}`}>
          <span className={soldOut ? 'pencil-strike' : undefined}>{item.name}</span>
        </h3>
        <p className="mt-0.5 font-display text-xs italic text-tag-muted">
          {item.botanical}
        </p>

        {/* Care glyphs */}
        <div
          className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-y border-tag-edge/80 py-1.5 text-xs text-tag-ink"
          aria-label={`Care: ${item.light.map(l => LIGHT_LABELS[l]).join(' or ')}, ${item.water} water${item.minZone ? `, hardy to zone ${item.minZone}` : ''}${item.native && showLocalGuide ? ', Colorado native' : ''}`}
        >
          <span className="inline-flex items-center gap-1" title={item.light.map(l => LIGHT_LABELS[l]).join(' / ')}>
            {item.light.map(level => (
              <LightGlyph key={level} level={level} size={15} />
            ))}
          </span>
          <span className="inline-flex items-center" title={`Water: ${item.water}`}>
            <WaterDropsIcon water={item.water} />
          </span>
          {item.minZone !== undefined ? (
            <span className="inline-flex items-center gap-0.5 font-semibold" title={`USDA Zone ${item.minZone}+`}>
              <SnowflakeIcon size={13} />
              <span>Z{item.minZone}</span>
            </span>
          ) : null}
          {item.native && showLocalGuide ? (
            <span className="inline-flex items-center gap-0.5 font-semibold text-primary" title="Colorado native">
              <ColumbineIcon size={14} />
              <span>Native</span>
            </span>
          ) : null}
        </div>

        {/* Grower's note */}
        <p className={`mt-2 flex-1 leading-snug text-tag-muted ${compact ? 'text-xs' : 'text-[0.83rem]'}`}>
          {item.note}
        </p>

        {/* Size + delivery */}
        <div className="mt-2.5 flex items-center justify-between gap-2 text-[0.72rem] font-semibold uppercase tracking-wide text-tag-muted">
          <span>{item.size}</span>
          <span>{DELIVERY_LABELS[item.delivery]}</span>
        </div>

        {/* Grease-pencil price & status */}
        <div className="mt-1.5 flex items-baseline justify-between gap-2 border-t border-dashed border-tag-edge pt-1.5">
          <span className={`font-hand text-[1.65rem] leading-none text-tag-ink ${soldOut ? 'pencil-strike opacity-70' : ''}`}>
            {formatPrice(item.priceUsd)}
          </span>
          <span className={`font-hand text-[1.35rem] leading-none ${statusColor}`}>
            {statusLabel(item)}
          </span>
        </div>

        {/* Secondary enquiry link */}
        <div className="mt-2 pt-1 text-right">
          <SiteLink
            href="/contact/"
            aria-label={`Ask about ${item.name}`}
            className="text-xs font-semibold text-primary underline hover:text-primary-hover"
          >
            Ask about a plant
          </SiteLink>
        </div>
      </div>

      {/* Pointed stake neck entering terracotta pot */}
      <div className="stake-tag-neck" aria-hidden="true" />
      <div className="-mt-4">
        <PlantPotSilhouette category={item.category} />
      </div>
    </article>
  );
}
