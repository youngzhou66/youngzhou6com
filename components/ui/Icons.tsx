import type { Position } from '@/data/players';

interface IconProps {
  size?: number;
  className?: string;
}

const baseProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true,
});

/** 召唤师峡谷五位置极简几何图标 */
export function PositionIcon({
  position,
  size = 16,
  className,
}: IconProps & { position: Position }) {
  switch (position) {
    case 'top':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M5 17V5h12" strokeWidth={2.3} />
          <path d="M19 7v12H7" opacity={0.35} />
          <rect x="9.5" y="9.5" width="5" height="5" fill="currentColor" stroke="none" opacity={0.6} />
        </svg>
      );
    case 'jungle':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M12 3c2 4 3 7 3 11l-3 7-3-7c0-4 1-7 3-11Z" />
          <path d="M7.5 8.5c-1.5 3-1.8 5.2-.8 8.5" opacity={0.65} />
          <path d="M16.5 8.5c1.5 3 1.8 5.2.8 8.5" opacity={0.65} />
        </svg>
      );
    case 'mid':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M5 19 19 5" strokeWidth={2.4} />
          <path d="M5 12V5h7" opacity={0.38} />
          <path d="M19 12v7h-7" opacity={0.38} />
        </svg>
      );
    case 'adc':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M19 7v12H7" strokeWidth={2.3} />
          <path d="M5 17V5h12" opacity={0.35} />
          <rect x="9.5" y="9.5" width="5" height="5" fill="currentColor" stroke="none" opacity={0.6} />
        </svg>
      );
    case 'support':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M12 3 5 6.5v5c0 4.2 3 7.8 7 9.5 4-1.7 7-5.3 7-9.5v-5L12 3Z" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
  }
}

export function SearchIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </svg>
  );
}

export function ShuffleIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M3 6h3c5 0 7 12 12 12h3" />
      <path d="m18 15 3 3-3 3" />
      <path d="M3 18h3c2 0 3-2 4-3.5M14 9.5C15 8 16 6 18 6h3" />
      <path d="m18 3 3 3-3 3" />
    </svg>
  );
}

export function LockIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function UnlockIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 7.6-1.7" />
    </svg>
  );
}

export function UsersIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 18.5a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="9.5" r="2.2" />
      <path d="M16 14.5a4 4 0 0 1 4.5 4" />
    </svg>
  );
}

export function DiceIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <circle cx="9" cy="9" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="15" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function HistoryIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function ChartIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <rect x="8" y="12" width="2.5" height="4.5" rx="0.6" />
      <rect x="12.5" y="9" width="2.5" height="7.5" rx="0.6" />
      <rect x="17" y="6.5" width="2.5" height="10" rx="0.6" />
    </svg>
  );
}

export function LayersIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12.5 9 4.5 9-4.5" />
      <path d="m3 17 9 4.5 9-4.5" />
    </svg>
  );
}

export function BookIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
    </svg>
  );
}

export function ScaleIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 4v16M7 20h10" />
      <path d="M5 8h14" />
      <path d="m5 8-2.5 5.5a3 3 0 0 0 5 0L5 8Z" />
      <path d="m19 8-2.5 5.5a3 3 0 0 0 5 0L19 8Z" />
    </svg>
  );
}

export function SlidersIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 7h10M18 7h2M4 17h4M12 17h8M4 12h16" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="10" cy="17" r="2" />
    </svg>
  );
}

export function EyeIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.6" />
    </svg>
  );
}

export function XIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function PlusIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function TrashIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 12.5a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1L17.5 7" />
    </svg>
  );
}

export function RefreshIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20 11a8 8 0 1 0 2 5.3" />
      <path d="M20 4v7h-7" />
    </svg>
  );
}

export function ShieldIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6l-7-3Z" />
    </svg>
  );
}

export function SwordsIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m14.5 17.5 5 5M17 15l5 5M21 3l-8.5 8.5M3 21l6-6" />
      <path d="m3 3 8.5 8.5M14.5 11.5l-3 3M21 21l-3-3M9.5 17.5l-5 5" />
    </svg>
  );
}

export function TrendUpIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m4 17 6-6 4 4 6-7" />
      <path d="M15 8h5v5" />
    </svg>
  );
}

export function ChevronLeftIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function CopyIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function CheckIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function MegaphoneIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m3 11 15-5v12L3 13v-2Z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
