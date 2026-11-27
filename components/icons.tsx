import type { LightLevel, WaterNeed } from '../content/stock';

type IconProps = {
  className?: string;
  size?: number;
};

const base = (size = 18) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
});

export function SunIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="12" cy="12" r="4" fill="var(--sun)" fillOpacity="0.45" />
      <path d="M12 2.5v2.5M12 19v2.5M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2.5 12H5M19 12h2.5M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
    </svg>
  );
}

export function PartShadeIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="12" cy="12" r="5" />
      <path d="M12 7a5 5 0 0 0 0 10z" fill="currentColor" stroke="none" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4" />
    </svg>
  );
}

export function ShadeIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="12" cy="12" r="5.5" fill="currentColor" fillOpacity="0.22" />
      <path d="M8.5 12h7M9.5 9.5l5 5" />
    </svg>
  );
}

export function IndoorIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M4 10.5 12 4l8 6.5V20H4z" />
      <path d="M9 13h6v7H9zM12 13v7M9 16.5h6" />
    </svg>
  );
}

export function LightGlyph({ level, size = 16 }: { level: LightLevel; size?: number }) {
  if (level === 'full-sun') return <SunIcon size={size} />;
  if (level === 'part-shade') return <PartShadeIcon size={size} />;
  if (level === 'shade') return <ShadeIcon size={size} />;
  return <IndoorIcon size={size} />;
}

const WATER_COUNT: Record<WaterNeed, number> = {
  xeric: 1,
  low: 2,
  moderate: 3,
  regular: 4,
};

export function WaterDropsIcon({ water, className }: { water: WaterNeed; className?: string }) {
  const filled = WATER_COUNT[water];
  return (
    <svg
      width="32"
      height="14"
      viewBox="0 0 36 14"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {[0, 1, 2, 3].map(idx => {
        const x = 5 + idx * 8.5;
        const active = idx < filled;
        return (
          <path
            key={idx}
            d={`M${x} 2.2 C${x + 2.8} 6, ${x + 3.2} 8.4, ${x + 3.2} 9.8 a3.2 3.2 0 1 1 -6.4 0 C${x - 3.2} 8.4, ${x - 2.8} 6, ${x} 2.2 Z`}
            fill={active ? 'var(--primary)' : 'none'}
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={active ? 1 : 0.35}
          />
        );
      })}
    </svg>
  );
}

export function SnowflakeIcon({ className, size = 15 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M10 5l2 2 2-2M10 19l2-2 2 2" />
    </svg>
  );
}

export function ColumbineIcon({ className, size = 16 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path
        d="M12 3.5 14.2 8.8 19.8 9.2 15.4 12.8 16.8 18.5 12 15.4 7.2 18.5 8.6 12.8 4.2 9.2 9.8 8.8 Z"
        fill="var(--glass)"
      />
      <circle cx="12" cy="11.6" r="2.1" fill="var(--sun)" />
    </svg>
  );
}

export function VanIcon({ className, size = 24 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M2.5 16V8.5a1.5 1.5 0 0 1 1.5-1.5h11l4.5 4.5V16H2.5Z" />
      <path d="M13 7v5h6.5" />
      <circle cx="7" cy="17.5" r="2" fill="var(--surface)" />
      <circle cx="16.5" cy="17.5" r="2" fill="var(--surface)" />
    </svg>
  );
}

export function TruckIcon({ className, size = 24 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M2 15.5h13V9H2v6.5Z" />
      <path d="M15 10.5h4.2l2.8 3v2h-7v-5Z" />
      <circle cx="6.5" cy="17.5" r="2" fill="var(--surface)" />
      <circle cx="18" cy="17.5" r="2" fill="var(--surface)" />
      <path d="M6 9V5.5M4 6.5c1-1.5 3-1.5 4 0M10.5 9V6.5" />
    </svg>
  );
}

export function TrolleyIcon({ className, size = 24 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M4 5h2.5l2 10.5h11" />
      <path d="M7.5 12h11.5l1-4.5H6.8" />
      <circle cx="10" cy="18.5" r="1.75" fill="var(--surface)" />
      <circle cx="17.5" cy="18.5" r="1.75" fill="var(--surface)" />
    </svg>
  );
}

export function PhoneIcon({ className, size = 18 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 5 5.1 1.5 1.5 0 0 1 6.5 3.5Z" />
    </svg>
  );
}

export function MailIcon({ className, size = 18 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m3.5 6 8.5 6.5L20.5 6" />
    </svg>
  );
}

export function ClockIcon({ className, size = 18 }: IconProps) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}
