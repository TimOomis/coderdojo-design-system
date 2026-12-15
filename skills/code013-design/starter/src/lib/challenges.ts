import { getCollection, type CollectionEntry } from 'astro:content';
import { getRelativeLocaleUrl } from 'astro:i18n';
import type { Lang } from '../i18n/ui';
import { asset } from './paths';

export type Challenge = CollectionEntry<'challenges'>;

// Every challenge has its own folder: src/content/challenges/<slug>/{nl,en}.md (+ its scripts).
// An entry's id is "<slug>/<lang>", e.g. "03-geheime-code/nl".

/** The language-independent id: the folder name, e.g. "03-geheime-code". */
export function slugOf(entry: Challenge): string {
  return entry.id.split('/')[0];
}

/** Where a challenge's own script is served, e.g. "/js/challenges/03-geheime-code/caesar.js" (plus the base path, if any). */
export function scriptUrl(entry: Challenge, file: string): string {
  return asset(`js/challenges/${slugOf(entry)}/${file}`);
}

/** All challenges in one language, sorted by number. */
export async function getChallenges(lang: Lang): Promise<Challenge[]> {
  const all = await getCollection('challenges', (entry) => entry.id.endsWith(`/${lang}`));
  return all.sort((a, b) => a.data.number - b.data.number);
}

export function challengeUrl(lang: Lang, entry: Challenge): string {
  return getRelativeLocaleUrl(lang, slugOf(entry));
}

/** The challenges before and after this one (by number), for ChallengeNav. */
export async function getNeighbours(lang: Lang, entry: Challenge) {
  const all = await getChallenges(lang);
  const index = all.findIndex((other) => other.id === entry.id);
  const link = (other?: Challenge) =>
    other && {
      number: other.data.number,
      title: other.data.title,
      href: challengeUrl(lang, other),
      opensOn: other.data.opensOn,
    };
  return { previous: link(all[index - 1]), next: link(all[index + 1]) };
}

/** getStaticPaths() for the challenge pages of one language. */
export async function challengePaths(lang: Lang) {
  const challenges = await getChallenges(lang);
  return challenges.map((entry) => ({ params: { challenge: slugOf(entry) }, props: { entry } }));
}
