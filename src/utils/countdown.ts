const MS_PER_DAY = 24 * 60 * 60 * 1000;

export type CountdownTone = 'today' | 'soon' | 'upcoming' | 'past';

export interface CountdownResult {
  label: string;
  tone: CountdownTone;
  days: number;
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function countdownFor(iso: string | null | undefined, now: Date = new Date()): CountdownResult | null {
  if (!iso) return null;
  const target = new Date(iso);
  if (Number.isNaN(target.getTime())) return null;

  const today = startOfDay(now);
  const day = startOfDay(target);
  const days = Math.round((day.getTime() - today.getTime()) / MS_PER_DAY);

  if (days === 0) return { label: 'Today', tone: 'today', days };
  if (days === 1) return { label: 'Tomorrow', tone: 'soon', days };
  if (days === -1) return { label: 'Yesterday', tone: 'past', days };

  if (days > 0) {
    if (days <= 7) return { label: `In ${days} days`, tone: 'soon', days };
    if (days <= 30) {
      const weeks = Math.round(days / 7);
      return { label: weeks === 1 ? 'In 1 week' : `In ${weeks} weeks`, tone: 'upcoming', days };
    }
    if (days <= 365) {
      const months = Math.max(1, Math.round(days / 30));
      return { label: months === 1 ? 'In 1 month' : `In ${months} months`, tone: 'upcoming', days };
    }
    const years = Math.max(1, Math.round(days / 365));
    return { label: years === 1 ? 'In 1 year' : `In ${years} years`, tone: 'upcoming', days };
  }

  const ago = -days;
  if (ago <= 7) return { label: `${ago} days ago`, tone: 'past', days };
  if (ago <= 30) {
    const weeks = Math.round(ago / 7);
    return { label: weeks === 1 ? '1 week ago' : `${weeks} weeks ago`, tone: 'past', days };
  }
  if (ago <= 365) {
    const months = Math.max(1, Math.round(ago / 30));
    return { label: months === 1 ? '1 month ago' : `${months} months ago`, tone: 'past', days };
  }
  const years = Math.max(1, Math.round(ago / 365));
  return { label: years === 1 ? '1 year ago' : `${years} years ago`, tone: 'past', days };
}
