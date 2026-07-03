import { ACTIVITY_TYPES, ENERGIES, Mood, TIMES, VIBES } from '../types';

const TYPES_WITH_ANY = [...ACTIVITY_TYPES, 'Anything'] as const;

export interface DecodedCode {
  mood: Mood;
  nonce: string;
}

/**
 * Each device gets a random 3-char nonce that rotates daily. It rides along in
 * the vibe code, so two couples who happen to pick the same moods still get
 * completely different rolls, and codes freshen up each date night.
 */
export function getDeviceNonce(): string {
  const today = new Date().toISOString().slice(0, 10);
  try {
    const stored = JSON.parse(window.localStorage.getItem('cozycast-nonce') ?? 'null');
    if (stored && stored.date === today && /^[0-9A-Z]{3}$/.test(stored.value)) {
      return stored.value;
    }
  } catch {
    // fall through to a fresh nonce
  }
  const value = Math.floor(Math.random() * 36 ** 3)
    .toString(36)
    .toUpperCase()
    .padStart(3, '0');
  try {
    window.localStorage.setItem('cozycast-nonce', JSON.stringify({ value, date: today }));
  } catch {
    // storage unavailable; a per-session nonce still works
  }
  return value;
}

/** Pack a mood plus nonce into a short shareable code like "COZY-2K-9F3". */
export function encodeMood(mood: Mood, nonce = ''): string {
  const e = ENERGIES.indexOf(mood.energy);
  const v = VIBES.indexOf(mood.vibe);
  const t = TIMES.indexOf(mood.time);
  const a = TYPES_WITH_ANY.indexOf(mood.activityType);
  const packed = ((a * TIMES.length + t) * VIBES.length + v) * ENERGIES.length + e;
  const payload = packed.toString(36).toUpperCase().padStart(2, '0');
  return nonce ? `COZY-${payload}-${nonce}` : `COZY-${payload}`;
}

/** Decode a pasted code. Forgiving about case, spaces, and hyphen placement. */
export function decodeMood(raw: string): DecodedCode | null {
  const cleaned = raw
    .trim()
    .toUpperCase()
    .replace(/^COZY/, '')
    .replace(/[-\s]/g, '');
  if (!/^[0-9A-Z]{2,5}$/.test(cleaned)) return null;
  const packed = parseInt(cleaned.slice(0, 2), 36);
  const nonce = cleaned.slice(2);
  const e = packed % ENERGIES.length;
  let rest = Math.floor(packed / ENERGIES.length);
  const v = rest % VIBES.length;
  rest = Math.floor(rest / VIBES.length);
  const t = rest % TIMES.length;
  const a = Math.floor(rest / TIMES.length);
  if (a >= TYPES_WITH_ANY.length) return null;
  return {
    mood: {
      energy: ENERGIES[e],
      vibe: VIBES[v],
      time: TIMES[t],
      activityType: TYPES_WITH_ANY[a],
    },
    nonce,
  };
}

/**
 * Both devices derive the same seed from the same pair of codes (order-independent),
 * so a synced couple rolls identical plans. Nonces inside the codes make the seed
 * unique to the couple; the salt varies it per night and per roll.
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
