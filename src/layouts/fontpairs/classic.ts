import type { FontPair } from '../types';

/**
 * Classic pack font pairings. Ids MUST start with "classic-".
 * Add the Google Fonts families you use to `googleFamilies` in the form 'Family Name:wght@400;700'
 * or 'Family Name:ital,wght@0,400;0,700;1,400' (only the weights you use; no ranges). Families
 * shared with other packs are merged automatically.
 *
 * export const classicPairs: FontPair[] = [
 *   { id: 'classic-example', name: 'Heading + Body', heading: "'Cinzel', Georgia, serif", body: "'Lato', Arial, sans-serif" },
 * ];
 * export const googleFamilies = ['Cinzel:wght@500;700', 'Lato:wght@400;700'];
 */
export const classicPairs: FontPair[] = [];

export const googleFamilies: string[] = [];
