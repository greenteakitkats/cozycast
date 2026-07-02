import { ACTIVITY_TYPES, Activity, ENERGIES, TIMES, VIBES } from '../types';

// Compact row format: [title, typeIdx, energyIdx, timeIdx, vibeIdxs[], notes, discord 0/1]
type Row = [string, number, number, number, number[], string, number];

/** Pack the whole queue into a pasteable code like "CZQ-eyJ..." so a couple can match queues. */
export function encodeQueue(queue: Activity[]): string {
  const rows: Row[] = queue.map((a) => [
    a.title,
    ACTIVITY_TYPES.indexOf(a.type),
    ENERGIES.indexOf(a.energy),
    TIMES.indexOf(a.time),
    a.vibes.map((v) => VIBES.indexOf(v)).filter((i) => i >= 0),
    a.notes,
    a.discordFriendly ? 1 : 0,
  ]);
  const bytes = new TextEncoder().encode(JSON.stringify(rows));
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return `CZQ-${btoa(binary)}`;
}

export function decodeQueue(raw: string): Activity[] | null {
  try {
    const cleaned = raw.trim().replace(/^czq-?/i, '');
    const binary = atob(cleaned);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const rows = JSON.parse(new TextDecoder().decode(bytes)) as Row[];
    if (!Array.isArray(rows) || rows.length === 0) return null;
    return rows.map((row) => {
      const [title, type, energy, time, vibes, notes, discord] = row;
      if (
        typeof title !== 'string' ||
        !title.trim() ||
        !ACTIVITY_TYPES[type] ||
        !ENERGIES[energy] ||
        !TIMES[time] ||
        !Array.isArray(vibes)
      ) {
        throw new Error('bad row');
      }
      return {
        id: crypto.randomUUID(),
        title,
        type: ACTIVITY_TYPES[type],
        energy: ENERGIES[energy],
        time: TIMES[time],
        vibes: vibes.map((i) => VIBES[i]).filter(Boolean),
        notes: typeof notes === 'string' ? notes : '',
        discordFriendly: discord === 1,
      };
    });
  } catch {
    return null;
  }
}
