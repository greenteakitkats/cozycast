import { Activity, DatePlan, Energy, Mood, PlanStep, TimeSlot, TIMES, Vibe } from '../types';

export interface RollOptions {
  excludeTitle?: string;
  preferEnergy?: Energy;
  preferTime?: TimeSlot;
}

type Rng = () => number;

const RULES = [
  'One veto allowed, but the second roll is legally binding.',
  'Whoever laughs first picks the next background music.',
  'Compliment each other after every failed mission.',
  'Loser of the first round gets one free "aww" of sympathy.',
  'No phone-scrolling unless it is to send each other memes.',
  'The sleepier person gets final say on when to wrap up.',
];

const SNACKS = [
  'Matching hot drinks. Tea, cocoa, or whatever is in the cupboard.',
  'Something crunchy on both ends of the call, for stereo snack sounds.',
  'A little dessert each. Rate them out of 10 like fancy critics.',
  'Instant noodles date. Fancy toppings optional but encouraged.',
  'Popcorn plus one weird snack you have never tried before.',
  'Cozy comfort snacks only. Tonight is not the night for salad.',
];

const DISCORD_TIPS = [
  'Screen share plus cameras on for maximum couch-together energy.',
  'Voice call with a shared lo-fi bot playing quietly in the background.',
  'Stream in a private channel and spam reaction emojis liberally.',
  'Cameras optional, blanket mandatory. Push-to-talk off, giggles on.',
  'Start the call 5 minutes early just to say hi properly.',
];

const TITLE_TEMPLATES = [
  (a: Activity) => `Operation: ${a.title}`,
  (a: Activity) => `The Great ${a.vibes[0] ?? 'Cozy'} Summit`,
  (a: Activity) => `Tonight's Quest: ${a.title}`,
  (a: Activity) => `A Very Official ${a.vibes[0] ?? 'Cozy'} Date`,
  (a: Activity) => `${a.title}, But Make It a Date`,
];

const VIBE_CREATURES: Record<Vibe, string> = {
  Cozy: 'Sleepy Gremlin',
  Funny: 'Giggle Goblin',
  Competitive: 'Feral Competitor',
  Romantic: 'Lovestruck Duckling',
  'Brain-off': 'Couch Potato',
  'New Adventure': 'Curious Cat',
};

export function vibeCreature(vibe: Vibe): string {
  return VIBE_CREATURES[vibe] ?? 'Cozy Cryptid';
}

function pickRandom<T>(items: T[], rng: Rng): T {
  return items[Math.floor(rng() * items.length)];
}

export function scoreActivity(activity: Activity, moods: Mood[]): number {
  let score = 0;
  for (const mood of moods) {
    if (mood.activityType !== 'Anything' && activity.type === mood.activityType) score += 3;
    if (activity.energy === mood.energy) score += 3;
    if (activity.time === mood.time) score += 2;
    if (activity.vibes.includes(mood.vibe)) score += 2;
  }
  if (activity.discordFriendly) score += 1;
  return score;
}

/**
 * Filter, score, and pick from the top 3 so it still feels like gacha.
 * Filters relax automatically whenever they would leave the pool empty.
 * Exclusion and identity are by title so synced devices agree even though
 * custom activities get different local ids.
 */
export function rollActivity(
  queue: Activity[],
  moods: Mood[],
  opts: RollOptions = {},
  rng: Rng = Math.random,
): Activity | null {
  if (queue.length === 0) return null;

  let pool = queue.filter((a) => a.title !== opts.excludeTitle);
  if (pool.length === 0) pool = queue;

  // Hard mismatch: an activity that needs more time than the busier person has.
  const minTimeIndex = Math.min(...moods.map((m) => TIMES.indexOf(m.time)));
  const fitsTime = pool.filter((a) => TIMES.indexOf(a.time) <= minTimeIndex);
  if (fitsTime.length > 0) pool = fitsTime;

  if (opts.preferEnergy) {
    const calmer = pool.filter((a) => a.energy === opts.preferEnergy);
    if (calmer.length > 0) pool = calmer;
  }
  if (opts.preferTime) {
    const shorter = pool.filter((a) => a.time === opts.preferTime);
    if (shorter.length > 0) pool = shorter;
  }

  const scored = pool
    .map((activity) => ({ activity, score: scoreActivity(activity, moods) }))
    .sort((a, b) => b.score - a.score);

  const topThree = scored.slice(0, 3);
  return pickRandom(topThree, rng).activity;
}

function buildStructure(activity: Activity): PlanStep[] {
  switch (activity.time) {
    case '30 min':
      return [
        { duration: '5 min', step: 'Grab snacks and settle in' },
        { duration: '20 min', step: activity.title },
        { duration: '5 min', step: 'Cozy wrap-up and goodnight-ish chat' },
      ];
    case '1 hour':
      return [
        { duration: '10 min', step: 'Grab snacks, drinks, and get comfy' },
        { duration: '45 min', step: activity.title },
        { duration: '10 min', step: 'Cozy wrap-up and debrief' },
      ];
    case '2+ hours':
      return [
        { duration: '15 min', step: 'Snack run and vibe setup' },
        { duration: '90+ min', step: activity.title },
        { duration: '15 min', step: 'Wind-down chat and plan the next one' },
      ];
  }
}

function coupleVibe(moods: Mood[]): string {
  const creatures = moods.map((m) => vibeCreature(m.vibe));
  if (creatures.length === 1) return `One ${creatures[0]} (solo roll)`;
  const [a, b] = creatures;
  if (a === b) return `Two ${a}s`;
  return `One ${a}, One ${b}`;
}

export function buildPlan(activity: Activity, moods: Mood[], rng: Rng = Math.random): DatePlan {
  return {
    id: crypto.randomUUID(),
    title: pickRandom(TITLE_TEMPLATES, rng)(activity),
    coupleVibe: coupleVibe(moods),
    activity,
    structure: buildStructure(activity),
    rule: pickRandom(RULES, rng),
    snack: pickRandom(SNACKS, rng),
    discordTip: pickRandom(DISCORD_TIPS, rng),
  };
}
