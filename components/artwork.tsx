import type { StockCategory } from '../content/stock';
import { asset } from '../lib/paths';

/** Unfurling fern crozier with a warm lamp glow inside the curl. */
export function FernlightMark({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="1.5" y="1.5" width="37" height="37" rx="7" fill="var(--primary)" stroke="var(--ink)" strokeWidth="1.5" />
      <circle cx="22.5" cy="16.5" r="5" fill="var(--sun)" opacity="0.92" />
      <path
        d="M14 33 C14 23, 14 14, 21 10.5 C27 7.8, 30.5 13, 28.5 18 C26.6 22, 21.5 22.5, 19.5 19.2 C18 16.8, 20 14, 22.8 14.8"
        stroke="#FFFDF7"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 28 C10.5 26.8, 8.8 25, 8 23 M14 22.5 C10.8 21.2, 9.2 19.5, 8.6 17.5 M15.8 16.8 C12.8 15.5, 12 13, 12.6 11"
        stroke="#FFFDF7"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const HERO_PLATE_ALT =
  'Painted botanical plate of the Fernlight glasshouse: a cedar potting bench crowded with terracotta pots of penstemon, agastache, blue grama, columbine, yucca, rabbitbrush, succulents and a small blue spruce, each with a white stake tag, a zinc watering can on the gravel, and the snow-capped Front Range beyond the glass.';

type ThemedImageProps = {
  name: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

/**
 * A painted plate shipped as `public/<name>-light.webp` + `public/<name>-dark.webp`.
 * Both layers are rendered; CSS (.plate-light / .plate-dark) shows the one matching the theme,
 * for system preference and the manual toggle.
 */
function ThemedImage({ name, width, height, alt, className = '', imgClassName = '', priority = false }: ThemedImageProps) {
  const shared = {
    width,
    height,
    alt,
    decoding: 'async' as const,
    fetchPriority: priority ? ('high' as const) : undefined,
    loading: priority ? undefined : ('lazy' as const),
  };
  return (
    <div className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...shared} src={asset(`/${name}-light.webp`)} className={`plate-light ${imgClassName}`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...shared} src={asset(`/${name}-dark.webp`)} className={`plate-dark ${imgClassName}`} />
    </div>
  );
}

/** The hand-painted glasshouse plate (hero). Edges dissolve into the page via `.plate-fade`. */
export function GlasshousePlate({
  className = '',
  imgClassName = '',
  priority = false,
  decorative = false,
}: {
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <ThemedImage
      name="hero"
      width={1376}
      height={768}
      alt={decorative ? '' : HERO_PLATE_ALT}
      className={className}
      imgClassName={imgClassName}
      priority={priority}
    />
  );
}

export const SOIL_PLATE_ALT =
  'Painted Front Range soil cross-section: a Rocky Mountain penstemon, a clump of blue grama and a young bur oak grow under the snow-capped Front Range. Below the surface a thin dark topsoil, a thick band of cracked reddish alkaline clay and a pale layer of caliche and gravel; the penstemon and grama roots spread through the clay while the bur oak taproot drives down into the caliche.';

const SOIL_PLATE_SIZE = { width: 660, height: 1092 } as const;

const SOIL_LAYERS = [
  { label: 'Topsoil', detail: '0–6 in.', swatch: 'var(--soil-top)' },
  { label: 'Alkaline clay', detail: 'pH 7.8', swatch: 'var(--soil-clay)' },
  { label: 'Caliche & gravel', detail: 'subsoil', swatch: 'var(--soil-caliche)' },
] as const;

/** Painted soil-profile specimen plate with a stratum legend (replaces the old SVG profile). */
export function SoilProfilePlate({ className = '' }: { className?: string }) {
  return (
    <figure className={className}>
      <ThemedImage
        name="soil"
        width={SOIL_PLATE_SIZE.width}
        height={SOIL_PLATE_SIZE.height}
        alt={SOIL_PLATE_ALT}
        className="plate-soft relative"
        imgClassName="h-auto w-full"
      />
      <figcaption className="mx-auto mt-3 flex max-w-sm flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs font-bold uppercase tracking-wider text-muted">
        {SOIL_LAYERS.map(layer => (
          <span key={layer.label} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="inline-block h-3 w-3 rounded-sm border border-line" style={{ background: layer.swatch }} />
            {layer.label} · {layer.detail}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

/* ---------------------------------------------------------------------------
   Section edges — custom borders drawn from the nursery's own world.
   Each fills with `fill` (the colour of the section it leads into) and
   stretches full-bleed. Decorative only.
   --------------------------------------------------------------------------- */

/** Front Range ridgeline: foothills, the Flatirons' slabs and a high snowy line behind. */
export function RidgeEdge({
  fill = 'var(--paper)',
  back = 'var(--surface)',
  flip = false,
  className = '',
}: {
  fill?: string;
  back?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative w-full leading-none ${className}`}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block h-[52px] w-full sm:h-[84px] lg:h-[110px] ${flip ? 'rotate-180' : ''}`}
      >
        {/* Far, high range */}
        <path
          d="M0 74 L70 52 L128 64 L196 30 L238 44 L292 14 L348 46 L410 36 L468 58 L540 24 L590 40 L646 8 L700 38 L772 30 L840 54 L910 20 L962 42 L1030 34 L1092 56 L1160 18 L1214 40 L1270 30 L1330 50 L1388 28 L1440 44 L1440 120 L0 120 Z"
          fill={back}
          opacity="0.75"
        />
        {/* Snow-line strokes on the far peaks */}
        <path
          d="M276 22 L292 14 L306 24 M630 16 L646 8 L662 18 M1146 25 L1160 18 L1176 27"
          stroke="var(--ink)"
          strokeOpacity="0.28"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Near foothills with tilted Flatiron slabs */}
        <path
          d="M0 96 L96 84 L160 90 L206 78 L236 60 L262 74 L280 56 L304 72 L322 58 L350 80 L452 88 L560 76 L640 86 L720 80 L820 92 L930 78 L1010 84 L1080 70 L1120 80 L1190 74 L1280 88 L1360 80 L1440 86 L1440 120 L0 120 Z"
          fill={fill}
        />
        <path
          d="M0 96 L96 84 L160 90 L206 78 L236 60 L262 74 L280 56 L304 72 L322 58 L350 80 L452 88 L560 76 L640 86 L720 80 L820 92 L930 78 L1010 84 L1080 70 L1120 80 L1190 74 L1280 88 L1360 80 L1440 86"
          stroke="var(--ink)"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          fill="none"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/** Soil strata: wavy topsoil, clay and caliche bands, as seen in a cut bank. */
export function StrataEdge({ fill = 'var(--surface)', flip = false, className = '' }: { fill?: string; flip?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none w-full leading-none ${className}`}>
      <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className={`block h-10 w-full sm:h-14 ${flip ? 'rotate-180' : ''}`}>
        <path d="M0 18 C180 6 320 30 520 16 S880 4 1060 20 S1340 26 1440 12 V64 H0 Z" fill="var(--soil-caliche)" />
        <path d="M0 32 C200 20 360 44 560 30 S900 18 1080 34 S1320 38 1440 26 V64 H0 Z" fill="var(--soil-clay)" />
        <path d="M0 44 C220 34 380 54 600 42 S940 32 1100 46 S1330 50 1440 40 V64 H0 Z" fill="var(--soil-top)" />
        <path d="M0 52 C220 46 400 60 620 52 S960 44 1120 56 S1340 58 1440 50 V64 H0 Z" fill={fill} />
        <g fill="var(--tag-white)" opacity="0.5">
          <ellipse cx="210" cy="26" rx="7" ry="2.5" />
          <ellipse cx="690" cy="22" rx="9" ry="3" />
          <ellipse cx="1180" cy="28" rx="6" ry="2.2" />
          <ellipse cx="930" cy="38" rx="5" ry="2" />
        </g>
      </svg>
    </div>
  );
}

/** Docket tear-off: perforation dots above a row of torn teeth hanging from the band. */
export function DocketEdge({ fill = 'var(--terracotta-band-bg)', className = '' }: { fill?: string; className?: string }) {
  const teeth = 72;
  const w = 1440 / teeth;
  let d = 'M0 0 H1440 V8';
  for (let i = teeth - 1; i >= 0; i--) {
    const x = i * w;
    d += ` L${x + w / 2} ${i % 3 === 0 ? 20 : 16} L${x} 8`;
  }
  d += ' Z';
  return (
    <div aria-hidden="true" className={`pointer-events-none w-full leading-none ${className}`}>
      <svg viewBox="0 0 1440 22" preserveAspectRatio="none" className="block h-4 w-full sm:h-5">
        <path d={d} fill={fill} />
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Botanical sprigs — ink line drawings used as quiet background decoration.
   --------------------------------------------------------------------------- */

/** Blue grama grass: arching blades with its signature eyelash seed heads. */
export function GramaSprig({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 260" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M80 258 C78 200 70 140 40 70" />
        <path d="M82 258 C84 196 96 130 128 58" />
        <path d="M80 258 C80 190 84 120 92 30" />
        <path d="M78 258 C70 220 46 190 14 176" />
        <path d="M84 258 C96 222 122 200 150 196" />
        <path d="M79 258 C74 216 60 180 30 132" />
      </g>
      {/* Eyelash seed heads */}
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M40 70 C34 56 26 48 14 44" strokeWidth="2.4" />
        <path d="M36 62 l-4 -6 M31 55 l-4 -5 M26 50 l-4 -4 M21 47 l-3 -4" />
        <path d="M128 58 C136 46 146 40 156 40" strokeWidth="2.4" />
        <path d="M133 51 l3 -6 M139 46 l3 -6 M145 43 l3 -5 M150 41 l3 -5" />
        <path d="M92 30 C94 18 100 10 108 6" strokeWidth="2.4" />
        <path d="M95 22 l5 -2 M98 16 l5 -3 M102 11 l5 -3" />
      </g>
    </svg>
  );
}

/** Rocky Mountain penstemon: an upright stem of tubular blooms. */
export function PenstemonSprig({ className = '' }: { className?: string }) {
  const blooms = [
    [60, 40, -1],
    [60, 64, 1],
    [60, 88, -1],
    [60, 112, 1],
    [60, 136, -1],
  ] as const;
  return (
    <svg viewBox="0 0 120 280" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 276 C60 220 60 120 60 22" />
        {blooms.map(([x, y, s]) => (
          <g key={y}>
            <path d={`M${x} ${y} C${x + s * 10} ${y - 4} ${x + s * 22} ${y - 2} ${x + s * 30} ${y + 6}`} />
            <path d={`M${x + s * 30} ${y + 6} l${s * 4} -6 M${x + s * 30} ${y + 6} l${s * 6} 2`} />
            <path d={`M${x + s * 8} ${y - 2} C${x + s * 14} ${y + 6} ${x + s * 22} ${y + 8} ${x + s * 30} ${y + 6}`} />
          </g>
        ))}
        <path d="M60 200 C44 186 30 186 18 196 C32 204 48 204 60 200 Z" />
        <path d="M60 230 C76 214 92 214 104 222 C90 232 74 234 60 230 Z" />
        <path d="M60 22 C56 14 58 8 62 4" />
      </g>
    </svg>
  );
}

/** Terracotta pot rim + soil + category-specific plant silhouette sitting beneath each stake tag. */
export function PlantPotSilhouette({ category, className = '' }: { category: StockCategory; className?: string }) {
  return (
    <svg
      viewBox="0 0 180 76"
      fill="none"
      aria-hidden="true"
      className={`pot-silhouette w-full max-w-[11rem] mx-auto ${className}`}
    >
      {/* Category silhouette emerging behind the pot rim */}
      <g stroke="var(--ink)" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        {category === 'grass' && (
          <>
            <path d="M90 36 C70 20, 54 14, 40 16 M90 36 C78 16, 72 8, 66 5 M90 36 C92 14, 102 8, 112 6 M90 36 C108 18, 124 14, 140 18" stroke="var(--primary)" strokeWidth="2.1" />
            <path d="M36 16 H48 M62 5 H74 M108 6 H120 M134 18 H146" stroke="var(--sun)" strokeWidth="2.4" />
          </>
        )}
        {category === 'perennial' && (
          <>
            <path d="M68 38 C64 24, 62 14, 60 8 M90 36 V6 M114 38 C118 24, 120 14, 124 10" stroke="var(--primary)" strokeWidth="2" />
            <circle cx="60" cy="10" r="3.5" fill="var(--terracotta)" />
            <circle cx="90" cy="8" r="4" fill="var(--sun)" />
            <circle cx="124" cy="12" r="3.5" fill="var(--terracotta)" />
          </>
        )}
        {category === 'shrub' && (
          <>
            <path d="M46 38 C46 18, 66 10, 90 12 C114 10, 134 18, 134 38 Z" fill="var(--primary)" fillOpacity="0.72" />
            <circle cx="66" cy="22" r="2.5" fill="var(--terracotta-soft)" stroke="none" />
            <circle cx="106" cy="20" r="2.5" fill="var(--terracotta-soft)" stroke="none" />
          </>
        )}
        {category === 'tree' && (
          <>
            <path d="M90 38 V10 M90 26 L74 16 M90 22 L106 14" stroke="var(--bench-edge)" strokeWidth="3" />
            <circle cx="90" cy="14" r="12" fill="var(--primary)" fillOpacity="0.82" />
            <circle cx="74" cy="18" r="9" fill="var(--primary)" fillOpacity="0.72" />
            <circle cx="106" cy="18" r="9" fill="var(--primary)" fillOpacity="0.72" />
          </>
        )}
        {category === 'cactus' && (
          <>
            <ellipse cx="76" cy="26" rx="11" ry="14" fill="var(--primary)" />
            <ellipse cx="98" cy="24" rx="12" ry="16" fill="var(--primary)" />
            <circle cx="76" cy="12" r="4" fill="var(--terracotta)" />
            <circle cx="98" cy="9" r="4.5" fill="var(--terracotta)" />
          </>
        )}
        {category === 'bulb' && (
          <>
            <ellipse cx="90" cy="34" rx="16" ry="11" fill="var(--bench)" />
            <path d="M84 25 C78 16, 76 10, 74 5 M90 23 V4 M96 25 C102 16, 106 10, 110 6" stroke="var(--primary)" strokeWidth="2.2" />
            <circle cx="90" cy="5" r="3.5" fill="var(--terracotta)" />
          </>
        )}
        {category === 'houseplant' && (
          <>
            <path d="M72 38 L64 8 L78 36 Z M90 38 L90 4 L98 36 Z M106 38 L116 10 L114 38 Z" fill="var(--primary)" fillOpacity="0.8" />
          </>
        )}
        {category === 'edible' && (
          <>
            <path d="M76 38 C76 26, 82 22, 90 22 C98 22, 104 26, 104 38 Z" fill="var(--tag-white)" />
            <path d="M90 22 V6 M84 24 C78 16, 74 12, 70 10 M96 24 C102 16, 106 12, 110 10" stroke="var(--primary)" strokeWidth="2" />
          </>
        )}
      </g>

      {/* Soil mound */}
      <ellipse cx="90" cy="38" rx="54" ry="8" fill="var(--soil-top)" stroke="var(--ink)" strokeWidth="1.5" />

      {/* Off-register terracotta pot fill */}
      <path d="M34 40 H150 L141 72 H43 Z" fill="var(--terracotta)" transform="translate(3, 2)" opacity="0.88" />

      {/* Pot rim + body ink lines */}
      <rect x="28" y="34" width="124" height="10" rx="2" fill="var(--terracotta)" stroke="var(--ink)" strokeWidth="1.75" />
      <path d="M35 44 H145 L137 73 H43 Z" fill="none" stroke="var(--ink)" strokeWidth="1.75" strokeLinejoin="round" />
      {/* Hatch shading on left side of pot */}
      <path d="M46 49 L50 68 M56 49 L59 68 M66 49 L68 68" stroke="var(--ink)" strokeWidth="1.2" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

/** Flatbed nursery delivery truck carrying a bur oak in root ball & crates of pots. */
export function DeliveryTruckArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 200"
      fill="none"
      role="img"
      aria-label="Fernlight Nursery flatbed truck carrying a balled-and-burlapped bur oak and crates of potted stock."
      className={className}
    >
      {/* Road baseline */}
      <path d="M16 172 H404" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 6" opacity="0.55" />

      {/* Bur oak canopy on flatbed */}
      <g stroke="var(--ink)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M98 112 V48 M98 84 L74 68 M98 72 L122 58" stroke="var(--bench-edge)" strokeWidth="3.2" />
        <circle cx="98" cy="44" r="22" fill="var(--primary)" />
        <circle cx="72" cy="60" r="16" fill="var(--primary)" />
        <circle cx="122" cy="56" r="17" fill="var(--primary)" />
        {/* Burlap root ball */}
        <ellipse cx="98" cy="116" rx="22" ry="15" fill="var(--bench)" />
        <path d="M80 112 L116 120 M80 120 L116 112" strokeWidth="1.3" opacity="0.6" />

        {/* Crate of pots behind cab */}
        <rect x="148" y="96" width="88" height="32" rx="2" fill="var(--bench)" />
        <path d="M148 106 H236 M148 117 H236" strokeWidth="1.2" opacity="0.5" />
        {[166, 192, 218].map(x => (
          <g key={x}>
            <path d={`M${x} 96 C${x - 8} 82, ${x - 10} 72, ${x - 4} 66 M${x} 96 C${x + 6} 82, ${x + 10} 74, ${x + 12} 68`} stroke="var(--primary)" strokeWidth="2" />
            <rect x={x - 10} y="88" width="20" height="8" fill="var(--terracotta)" />
            <path d={`M${x + 4} 88 L${x + 8} 74 L${x + 14} 75 L${x + 10} 88 Z`} fill="var(--tag-white)" strokeWidth="1.2" />
          </g>
        ))}

        {/* Flatbed deck & side rail */}
        <rect x="42" y="128" width="212" height="16" rx="2" fill="var(--tag-white)" />
        <path d="M46 128 V112 M136 128 V112 M244 128 V96" strokeWidth="2" />

        {/* Truck cab */}
        <path d="M254 84 H316 L354 114 V148 H254 Z" fill="var(--tag-white)" />
        <path d="M266 94 H312 L338 114 H266 Z" fill="var(--glass)" />
        {/* Off-register cab accent stripe */}
        <rect x="254" y="126" width="100" height="10" fill="var(--primary)" stroke="none" />
        <path d="M254 84 H316 L354 114 V148 H254 Z" fill="none" />

        {/* Wheels */}
        <circle cx="96" cy="154" r="18" fill="var(--ink)" />
        <circle cx="96" cy="154" r="8" fill="var(--tag-white)" />
        <circle cx="204" cy="154" r="18" fill="var(--ink)" />
        <circle cx="204" cy="154" r="8" fill="var(--tag-white)" />
        <circle cx="314" cy="154" r="18" fill="var(--ink)" />
        <circle cx="314" cy="154" r="8" fill="var(--tag-white)" />
      </g>
    </svg>
  );
}

/** Three concentric delivery zone rings around the York Street glasshouse pin (not a map). */
export function ZoneRingsArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      role="img"
      aria-label="Concentric distance rings from the York Street glasshouse: Zone A up to 5 miles, Zone B 5 to 12 miles, and Zone C 12 to 25 miles."
      className={className}
    >
      {/* Outer ring: Zone C (25 mi) */}
      <circle cx="160" cy="160" r="144" fill="var(--glass)" fillOpacity="0.28" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="6 5" />
      {/* Middle ring: Zone B (12 mi) */}
      <circle cx="160" cy="160" r="102" fill="var(--glass)" fillOpacity="0.42" stroke="var(--ink)" strokeWidth="1.6" />
      {/* Inner ring: Zone A (5 mi) */}
      <circle cx="160" cy="160" r="58" fill="var(--terracotta)" fillOpacity="0.16" stroke="var(--terracotta)" strokeWidth="1.75" />

      {/* Crosshair ticks */}
      <path d="M160 10 V24 M160 296 V310 M10 160 H24 M296 160 H310" stroke="var(--ink)" strokeWidth="1.4" opacity="0.45" />

      {/* Center glasshouse pin */}
      <g stroke="var(--ink)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M144 156 L160 140 L176 156 V174 H144 Z" fill="var(--primary)" />
        <path d="M160 140 V174 M144 156 H176" stroke="#FFFDF7" strokeWidth="1.3" />
      </g>

      {/* Ring labels */}
      <g fill="var(--ink)" fontSize="11" fontWeight="700" textAnchor="middle">
        <text x="160" y="122">ZONE A · 5 MI</text>
        <text x="160" y="76">ZONE B · 12 MI</text>
        <text x="160" y="34">ZONE C · 25 MI</text>
        <text x="160" y="194" fontSize="10" fill="var(--muted)">YORK ST YARD</text>
      </g>
    </svg>
  );
}

/** 404 illustration: empty terracotta pot with a blank stake tag, hand trowel, and one seedling breaking soil. */
export function EmptyPot404Art({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 260"
      fill="none"
      role="img"
      aria-label="An empty terracotta pot with a blank white stake tag, a single seedling breaking the soil, and a hand trowel resting beside it."
      className={className}
    >
      {/* Bench line */}
      <path d="M24 232 H296" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />

      {/* Blank tilted stake tag */}
      <g transform="translate(154, 44) rotate(12)">
        <path d="M0 6 Q0 0 6 0 H52 Q58 0 58 6 V74 L34 96 H24 L0 74 Z" fill="var(--tag-white)" stroke="var(--ink)" strokeWidth="1.75" />
        <circle cx="29" cy="14" r="3" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.4" />
      </g>

      {/* Single tiny seedling breaking soil */}
      <g stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M126 142 C126 126, 128 118, 130 112" />
        <path d="M130 114 C122 106, 114 108, 114 114 C118 118, 126 118, 130 114 Z" fill="var(--primary)" />
        <path d="M130 114 C138 104, 146 106, 146 112 C142 117, 134 117, 130 114 Z" fill="var(--primary)" />
      </g>

      {/* Soil mound */}
      <ellipse cx="144" cy="144" rx="64" ry="12" fill="var(--soil-top)" stroke="var(--ink)" strokeWidth="1.75" />

      {/* Off-register terracotta pot */}
      <path d="M78 148 H216 L202 230 H92 Z" fill="var(--terracotta)" transform="translate(4, 3)" opacity="0.88" />
      <rect x="70" y="138" width="148" height="16" rx="2.5" fill="var(--terracotta)" stroke="var(--ink)" strokeWidth="1.75" />
      <path d="M78 154 H210 L198 232 H90 Z" fill="none" stroke="var(--ink)" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M96 164 L102 220 M112 164 L116 220 M128 164 L131 220" stroke="var(--ink)" strokeWidth="1.3" strokeLinecap="round" opacity="0.45" />

      {/* Hand trowel resting on right */}
      <g transform="translate(216, 184) rotate(22)" stroke="var(--ink)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 10 L32 0 L42 12 L26 24 Z" fill="var(--glass)" />
        <path d="M36 14 L50 22" strokeWidth="2.5" />
        <rect x="48" y="18" width="32" height="11" rx="5" fill="var(--bench)" />
      </g>
    </svg>
  );
}

/** Divider: a repeating run of terracotta pot rims. */
export function PotRimDivider({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`w-full overflow-hidden ${className}`}>
      <svg viewBox="0 0 960 22" preserveAspectRatio="none" className="block h-5 w-full">
        {Array.from({ length: 16 }).map((_, i) => {
          const x = i * 60 + 4;
          return (
            <g key={i}>
              <rect x={x} y="4" width="50" height="8" rx="1.5" fill="var(--terracotta)" opacity="0.88" />
              <path d={`M${x + 4} 12 H${x + 46} L${x + 43} 20 H${x + 7} Z`} fill="var(--terracotta)" opacity="0.52" />
              <rect x={x} y="4" width="50" height="8" rx="1.5" fill="none" stroke="var(--ink)" strokeWidth="1.2" opacity="0.55" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Divider: thin glazing-bar rule with subtle mullions. */
export function GlazingBarRule({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`w-full ${className}`}>
      <svg viewBox="0 0 960 12" preserveAspectRatio="none" className="block h-3 w-full">
        <path d="M0 6 H960" stroke="var(--line)" strokeWidth="1.5" />
        <path d="M115 0 V12 M278 0 V12 M490 0 V12 M700 0 V12 M864 0 V12" stroke="var(--line)" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
