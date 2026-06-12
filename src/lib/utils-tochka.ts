// ============================================
// TOCHKA (Точка) - Utility Helpers
// ============================================

import { cn } from '@/lib/utils';

// Re-export cn for convenience
export { cn };

// --------------------------------------------
// Relative Time Formatting (Russian)
// --------------------------------------------

/**
 * Formats a date into a Russian relative time string.
 * Examples: "только что", "5 мин назад", "2 часа назад", "вчера", "3 дня назад"
 */
export function formatRelativeTime(date: Date | string): string {
  const now = new Date();
  const target = typeof date === 'string' ? new Date(date) : date;
  const diffMs = now.getTime() - target.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (diffSeconds < 60) {
    return 'только что';
  }

  if (diffMinutes < 60) {
    if (diffMinutes === 1) return '1 мин назад';
    if (diffMinutes >= 2 && diffMinutes <= 4) return `${diffMinutes} мин назад`;
    return `${diffMinutes} мин назад`;
  }

  if (diffHours < 24) {
    if (diffHours === 1) return '1 час назад';
    if (diffHours >= 2 && diffHours <= 4) return `${diffHours} часа назад`;
    return `${diffHours} часов назад`;
  }

  if (diffDays === 1) {
    return 'вчера';
  }

  if (diffDays < 7) {
    if (diffDays >= 2 && diffDays <= 4) return `${diffDays} дня назад`;
    return `${diffDays} дней назад`;
  }

  if (diffWeeks < 5) {
    if (diffWeeks === 1) return '1 неделю назад';
    if (diffWeeks >= 2 && diffWeeks <= 4) return `${diffWeeks} недели назад`;
    return `${diffWeeks} недель назад`;
  }

  if (diffMonths < 12) {
    if (diffMonths === 1) return '1 месяц назад';
    if (diffMonths >= 2 && diffMonths <= 4) return `${diffMonths} месяца назад`;
    return `${diffMonths} месяцев назад`;
  }

  if (diffYears === 1) return '1 год назад';
  if (diffYears >= 2 && diffYears <= 4) return `${diffYears} года назад`;
  return `${diffYears} лет назад`;
}

// --------------------------------------------
// Number Formatting
// --------------------------------------------

/**
 * Formats a number with K/M/B suffixes.
 * Examples: 999 → "999", 1200 → "1.2K", 15000 → "15K", 1200000 → "1.2M"
 */
export function formatNumber(num: number): string {
  if (num < 1000) {
    return num.toString();
  }

  if (num < 1000000) {
    const formatted = (num / 1000).toFixed(1);
    // Remove trailing .0
    return formatted.endsWith('.0')
      ? `${Math.floor(num / 1000)}K`
      : `${formatted}K`;
  }

  if (num < 1000000000) {
    const formatted = (num / 1000000).toFixed(1);
    return formatted.endsWith('.0')
      ? `${Math.floor(num / 1000000)}M`
      : `${formatted}M`;
  }

  const formatted = (num / 1000000000).toFixed(1);
  return formatted.endsWith('.0')
    ? `${Math.floor(num / 1000000000)}B`
    : `${formatted}B`;
}

// --------------------------------------------
// Kodex Level Helpers
// --------------------------------------------

const KODEX_LEVEL_NAMES: Record<number, string> = {
  1: 'Новичок',
  2: 'Активист',
  3: 'Мастер',
  4: 'Эксперт',
  5: 'Легенда',
};

/**
 * Returns the Russian name for a Kodex level.
 * Levels: 1-Новичок, 2-Активист, 3-Мастер, 4-Эксперт, 5-Легенда
 */
export function getKodexLevelName(level: number): string {
  return KODEX_LEVEL_NAMES[level] || 'Новичок';
}

/**
 * Kodex level thresholds:
 * Level 1: 0 - 499 points
 * Level 2: 500 - 1499 points
 * Level 3: 1500 - 4999 points
 * Level 4: 5000 - 9999 points
 * Level 5: 10000+ points
 */
const KODEX_THRESHOLDS = [
  { level: 1, min: 0, max: 499 },
  { level: 2, min: 500, max: 1499 },
  { level: 3, min: 1500, max: 4999 },
  { level: 4, min: 5000, max: 9999 },
  { level: 5, min: 10000, max: Infinity },
];

/**
 * Calculates progress toward the next Kodex level.
 * Returns current points, next level threshold, and percentage.
 */
export function getKodexLevelProgress(points: number): {
  current: number;
  next: number;
  percentage: number;
} {
  const threshold = KODEX_THRESHOLDS.find((t) => points >= t.min && points <= t.max);

  if (!threshold) {
    return { current: points, next: 0, percentage: 100 };
  }

  // Level 5 (Legend) - max level
  if (threshold.level === 5) {
    return { current: points, next: 10000, percentage: 100 };
  }

  const range = threshold.max - threshold.min;
  const progress = points - threshold.min;
  const percentage = Math.round((progress / range) * 100);

  return {
    current: points,
    next: threshold.max + 1,
    percentage: Math.min(percentage, 100),
  };
}

/**
 * Returns a color string for each Kodex level.
 */
export function getKodexLevelColor(level: number): string {
  const colors: Record<number, string> = {
    1: '#F1C40F',   // Yellow - Новичок
    2: '#2ECC71',   // Green - Активист
    3: '#6C5CE7',   // Violet - Мастер
    4: '#9B59B6',   // Purple - Эксперт
    5: '#E74C3C',   // Red/Orange - Легенда
  };
  return colors[level] || colors[1];
}

/**
 * Returns a Tailwind class for Kodex level badge styling.
 */
export function getKodexLevelBadgeClass(level: number): string {
  const classes: Record<number, string> = {
    1: 'kodex-badge-1',
    2: 'kodex-badge-2',
    3: 'kodex-badge-3',
    4: 'kodex-badge-4',
    5: 'kodex-badge-5',
  };
  return classes[level] || classes[1];
}

// --------------------------------------------
// Badge Parsing
// --------------------------------------------

/**
 * Parses badges from various formats into a string array.
 * The DB stores badges as a comma-separated string, but the frontend expects string[].
 */
export function parseBadges(badges: string | string[] | undefined | null): string[] {
  if (Array.isArray(badges)) return badges
  if (typeof badges === 'string' && badges.length > 0) return badges.split(',').filter(Boolean)
  return []
}

// --------------------------------------------
// Duration Formatting
// --------------------------------------------

/**
 * Formats seconds into mm:ss or h:mm:ss string.
 */
export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);

  if (h > 0) {
    return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  return `${m}:${s.toString().padStart(2, '0')}`;
}

// --------------------------------------------
// Price Formatting
// --------------------------------------------

/**
 * Formats a price in rubles with proper spacing.
 * Example: 2490 → "2 490 ₽"
 */
export function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' ₽';
}

// --------------------------------------------
// Chat Time Formatting
// --------------------------------------------

/**
 * Formats a timestamp for chat message display.
 * Shows time like "10:30" for today, "Вчера" for yesterday, or date for older.
 */
export function formatChatTime(date: Date | string): string {
  const now = new Date();
  const target = typeof date === 'string' ? new Date(date) : date;
  const diffMs = now.getTime() - target.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return target.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  }

  if (diffDays === 1) {
    return 'Вчера';
  }

  if (diffDays < 7) {
    return target.toLocaleDateString('ru-RU', { weekday: 'short' });
  }

  return target.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });
}

// --------------------------------------------
// Truncate Text
// --------------------------------------------

/**
 * Truncates text to a specified length with ellipsis.
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '...';
}
