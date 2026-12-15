import { getCollection, type CollectionEntry } from 'astro:content';
import { getRelativeLocaleUrl } from 'astro:i18n';
import type { Lang } from '../i18n/ui';

export type Challenge = CollectionEntry<'challenges'>;

/** The language-independent id, e.g. "nl/01-broncode" -> "01-broncode". */
export function slugOf(entry: Challenge): string {
  return entry.id.split('/').slice(1).join('/');
}

/** All challenges in one language, sorted by number. */
export async function getChallenges(lang: Lang): Promise<Challenge[]> {
  const all = await getCollection('challenges', (entry) => entry.id.startsWith(`${lang}/`));
  return all.sort((a, b) => a.data.number - b.data.number);
}

export function challengeUrl(lang: Lang, entry: Challenge): string {
  return getRelativeLocaleUrl(lang, slugOf(entry));
}

/** getStaticPaths() for the challenge pages of one language. */
export async function challengePaths(lang: Lang) {
  const challenges = await getChallenges(lang);
  return challenges.map((entry) => ({ params: { challenge: slugOf(entry) }, props: { entry } }));
}
