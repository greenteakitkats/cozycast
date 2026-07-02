import { ACTIVITY_TYPES, ENERGIES, Mood, TIMES, VIBES } from '../types';

const TYPES_WITH_ANY = [...ACTIVITY_TYPES, 'Anything'] as const;

/** Pack a mood into a short shareable code like "COZY-2K". */
export function encodeMood(mood: Mood): string {
  const e = ENERGIES.indexOf(mood.energy);
  const v = VIBES.indexOf(mood.vibe);
  const t = TIMES.indexOf(mood.time);
  const a = TYPES_WITH_ANY.indexOf(mood.activityType);
  const packed = ((a * TIMES.length + t) * VIBES.length + v) * ENERGIES.length + e;
  return `COZY-${packed.toString(36).toUpperCase().padStart(2, '0')}`;
}

/** Decode a pasted code back into a mood. Forgiving about case, spaces, and the prefix. */
export function decodeMood(raw: string): Mood | null {
  const cleaned = raw.trim().toUpperCase().replace(/^COZY-?/, '');
  if (!/^[0-9A-Z]{1,3}$/.test(cleaned)) return null;
  const packed = parseInt(cleaned, 36);
  const e = packed % ENERGIES.length;
  let rest = Math.floor(packed / ENERGIES.length);
  const v = rest % VIBES.length;
  rest = Math.floor(rest / VIBES.length);
  const t = rest % TIMES.length;
  const a = Math.floor(rest / TIMES.length);
  if (a >= TYPES_WITH_ANY.length) return null;
  return {
    energy: ENERGIES[e],
    vibe: VIBES[v],
    time: TIMES[t],
    activityType: TYPES_WITH_ANY[a],
  };
}

/**
 * Both devices derive the same seed from the same pair of codes (order-independent),
 * so a synced couple rolls identical plans. The salt varies it per night and per roll.
 */
export function sharedSeed(codeA: string, codeB: string, salt: string): number {
  const input = [codeA, codeB].sort().join('|') + '|' + salt;
  let h = 1779033703;
  for (let i = 0; i < input.length; i++) {
    h = Math.imul(h ^ input.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}

/** Tiny deterministic PRNG (mulberry32). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
