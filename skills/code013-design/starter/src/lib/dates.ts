import type { Lang } from '../i18n/ui';

/**
 * A date like "2026-12-24" written out for people:
 * long  → "24 december 2026" / "24 December 2026"
 * short → "24 dec." / "24 Dec"
 */
export function formatDate(lang: Lang, isoDate: string, style: 'long' | 'short' = 'long'): string {
  const date = new Date(`${isoDate}T12:00:00Z`);
  return date.toLocaleDateString(lang === 'nl' ? 'nl-NL' : 'en-GB', {
    day: 'numeric',
    month: style === 'short' ? 'short' : 'long',
    year: style === 'long' ? 'numeric' : undefined,
    timeZone: 'UTC',
  });
}
