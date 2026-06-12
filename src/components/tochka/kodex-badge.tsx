'use client';

import { cn, getKodexLevelName, getKodexLevelColor } from '@/lib/utils-tochka';

interface KodexBadgeProps {
  level: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const sizeConfig = {
  sm: {
    container: 'px-1.5 py-0.5 text-[9px] gap-0.5',
    icon: 'text-[9px]',
    dot: 'w-1.5 h-1.5',
  },
  md: {
    container: 'px-2 py-0.5 text-[11px] gap-1',
    icon: 'text-[11px]',
    dot: 'w-2 h-2',
  },
  lg: {
    container: 'px-3 py-1 text-sm gap-1.5',
    icon: 'text-sm',
    dot: 'w-2.5 h-2.5',
  },
};

export function KodexBadge({ level, size = 'md', showLabel = true, className }: KodexBadgeProps) {
  const config = sizeConfig[size];
  const levelName = getKodexLevelName(level);
  const color = getKodexLevelColor(level);

  return (
    <span
      className={cn(
        'inline-flex items-center font-semibold uppercase tracking-wide rounded-full',
        config.container,
        className
      )}
      style={{
        backgroundColor: `${color}20`,
        color: color,
        border: `1px solid ${color}40`,
      }}
    >
      <span
        className={cn('rounded-full shrink-0', config.dot)}
        style={{ backgroundColor: color }}
      />
      {showLabel && (
        <span>
          Ур. {level} — {levelName}
        </span>
      )}
      {!showLabel && <span>Ур. {level}</span>}
    </span>
  );
}
