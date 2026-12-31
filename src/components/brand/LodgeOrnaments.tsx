import { cn } from '@/lib/utils';

export function GolandBadge({
  compact = false,
  dark = false,
  className,
}: {
  compact?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      dir="ltr"
      className={cn(
        'inline-flex items-center gap-2.5 select-none',
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'relative inline-flex items-center justify-center rounded-full border-2 shadow-sm',
          compact ? 'size-8' : 'size-10',
          dark
            ? 'border-[#e8ae54]/80 bg-[#35502f] text-[#fbf6ee]'
            : 'border-[#35502f]/25 bg-[#35502f] text-[#fbf6ee]'
        )}
      >
        <svg
          viewBox="0 0 36 36"
          className={compact ? 'size-5' : 'size-6'}
          fill="none"
          aria-hidden="true"
        >
          {/* Minimal handmade rolling Golan hills + bowling pin arch emblem */}
          <path
            d="M4 24.5C9.5 18 14.5 18.5 19.5 22C24 25 28 20.5 32 18"
            stroke="#e8ae54"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="13.5" cy="13" r="3.2" fill="#fbf6ee" />
          <path
            d="M22.5 8.5C24.2 8.5 25.1 10.1 24.7 12.2C24.4 13.7 25.4 15.6 25.4 17.7C25.4 19.3 24.2 20.5 22.5 20.5C20.8 20.5 19.6 19.3 19.6 17.7C19.6 15.6 20.6 13.7 20.3 12.2C19.9 10.1 20.8 8.5 22.5 8.5Z"
            fill="#fbf6ee"
          />
          <rect x="20.4" y="13.4" width="4.2" height="1.4" rx="0.7" fill="#c98229" />
        </svg>
      </span>
      <span
        className={cn(
          'font-display font-black tracking-[-0.03em] leading-none',
          compact ? 'text-lg' : 'text-[22px]',
          dark ? 'text-[#fbf6ee]' : 'text-[#231c17]'
        )}
      >
        GO<span className="text-[#c98229]">.</span>Land
      </span>
    </span>
  );
}

/**
 * Small handmade olive-leaf sprig ornament inspired directly by the GO.Land brief.
 */
export function OliveSprig({
  className,
  flip = false,
  tone = 'olive',
}: {
  className?: string;
  flip?: boolean;
  tone?: 'olive' | 'amber' | 'light';
}) {
  const leafColor =
    tone === 'amber' ? '#c98229' : tone === 'light' ? '#e5d8c2' : '#4e6e43';
  const stemColor =
    tone === 'amber' ? '#8f5916' : tone === 'light' ? '#cbb99e' : '#35502f';

  return (
    <svg
      viewBox="0 0 88 28"
      fill="none"
      aria-hidden="true"
      className={cn(
        'h-5 w-16 shrink-0',
        flip && '-scale-x-100',
        className
      )}
    >
      <path
        d="M4 18C20 12 46 10 82 14"
        stroke={stemColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M18 13C14 6 20 3 25 9C23 12 20 13 18 13Z" fill={leafColor} opacity="0.88" />
      <path d="M27 14C29 21 35 23 36 16C33 14 29 13 27 14Z" fill={leafColor} opacity="0.72" />
      <path d="M39 11C38 4 45 2 49 9C46 11 42 12 39 11Z" fill={leafColor} opacity="0.92" />
      <path d="M51 12C53 20 60 22 62 14C58 12 54 11 51 12Z" fill={leafColor} opacity="0.78" />
      <path d="M64 11C65 4 72 3 76 10C72 12 68 12 64 11Z" fill={leafColor} opacity="0.9" />
      <circle cx="48" cy="17.5" r="2.1" fill={stemColor} opacity="0.8" />
      <circle cx="33" cy="8.5" r="1.7" fill={stemColor} opacity="0.7" />
    </svg>
  );
}

/**
 * Brushstroke edge section divider echoing handmade lodge signage.
 */
export function BrushDivider({
  topColor = '#f4ece0',
  bottomColor = '#201b17',
  className,
}: {
  topColor?: string;
  bottomColor?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn('relative w-full overflow-hidden leading-none -my-px select-none', className)}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        className="block h-7 w-full md:h-10"
      >
        <path
          d="M0,22 C96,6 188,36 292,24 C408,11 498,35 612,18 C728,2 842,33 962,21 C1084,9 1196,36 1316,19 C1368,12 1408,16 1440,22 L1440,45 L0,45 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
