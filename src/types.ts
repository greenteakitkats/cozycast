export type Energy = 'Low' | 'Medium' | 'High';
export type TimeSlot = '30 min' | '1 hour' | '2+ hours';
export type ActivityType = 'Watch' | 'Game' | 'Chat' | 'Mini Activity';
export type Vibe =
  | 'Cozy'
  | 'Funny'
  | 'Competitive'
  | 'Romantic'
  | 'Brain-off'
  | 'New Adventure';

export const ENERGIES: Energy[] = ['Low', 'Medium', 'High'];
export const TIMES: TimeSlot[] = ['30 min', '1 hour', '2+ hours'];
export const ACTIVITY_TYPES: ActivityType[] = ['Watch', 'Game', 'Chat', 'Mini Activity'];
export const VIBES: Vibe[] = ['Cozy', 'Funny', 'Competitive', 'Romantic', 'Brain-off', 'New Adventure'];

export interface Activity {
  id: string;
  title: string;
  type: ActivityType;
  energy: Energy;
  time: TimeSlot;
  vibes: Vibe[];
  notes: string;
  discordFriendly: boolean;
}

export interface Mood {
  energy: Energy;
  vibe: Vibe;
  time: TimeSlot;
  activityType: ActivityType | 'Anything';
}

export interface PlanStep {
  duration: string;
  step: string;
}

export interface DatePlan {
  id: string;
  title: string;
  coupleVibe: string;
  activity: Activity;
  structure: PlanStep[];
  rule: string;
  snack: string;
  discordTip: string;
  savedAt?: string;
  status?: 'accepted' | 'saved';
}
