export function calculateAgeInDays(isoDate: string, referenceDate = '2026-07-31'): number {
  const target = new Date(isoDate).getTime();
  const ref = new Date(referenceDate).getTime();
  const diffMs = Math.max(0, ref - target);
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

export function formatAge(isoDate: string, referenceDate = '2026-07-31'): string {
  const days = calculateAgeInDays(isoDate, referenceDate);
  if (days === 0) return 'today';
  if (days === 1) return '1 day old';
  if (days < 30) return `${days} days old`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? 's' : ''} old`;
  const years = Math.floor(days / 365);
  return `${years} year${years > 1 ? 's' : ''} old`;
}

export function formatRelativeTime(isoDate: string, referenceDate = '2026-07-31'): string {
  const days = calculateAgeInDays(isoDate, referenceDate);
  if (days === 0) return 'today';
  if (days === 1) return '1d ago';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  const years = Math.floor(days / 365);
  return `${years}y ago`;
}
