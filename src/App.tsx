import { useEffect, useMemo, useRef, useState } from 'react';
import Favorites from './components/Favorites';
import HeaderScene from './components/HeaderScene';
import MoodCheck from './components/MoodCheck';
import MoodExchange from './components/MoodExchange';
import ProfileSetup, { DEFAULT_PROFILE, Profile } from './components/ProfileSetup';
import Queue from './components/Queue';
import ResultCard from './components/ResultCard';
import { DEFAULT_ACTIVITIES } from './data/defaultActivities';
import { useLocalStorage } from './hooks/useLocalStorage';
import { decodeMood, encodeMood, getDeviceNonce, mulberry32, sharedSeed } from './logic/moodCode';
import { RollOptions, buildPlan, rollActivity } from './logic/oracle';
import { Activity, DatePlan, Mood } from './types';

const DEFAULT_MOOD: Mood = {
  energy: 'Medium',
  vibe: 'Cozy',
  time: '1 hour',
  activityType: 'Anything',
};

type ThemePref = 'auto' | 'day' | 'night';

export default function App() {
  const [queue, setQueue] = useLocalStorage<Activity[]>('cozycast-queue', DEFAULT_ACTIVITIES);
  const [favorites, setFavorites] = useLocalStorage<DatePlan[]>('cozycast-favorites', []);
  const [myMood, setMyMood] = useLocalStorage<Mood>('cozycast-my-mood', DEFAULT_MOOD);
  const [profile, setProfile] = useLocalStorage<Profile>('cozycast-profile', DEFAULT_PROFILE);
  const [, setThemePref] = useLocalStorage<ThemePref>('cozycast-theme', 'auto');
  const [partnerCode, setPartnerCode] = useState<string | null>(null);
  const [plan, setPlan] = useState<DatePlan | null>(null);
  const [thinking, setThinking] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [rollCount, setRollCount] = useState(0);
  const resultRef = useRef<HTMLDivElement>(null);

  const [deviceNonce] = useState(getDeviceNonce);
  const myCode = encodeMood(myMood, deviceNonce);
  const partnerMood = useMemo(
    () => (partnerCode ? decodeMood(partnerCode)?.mood ?? null : null),
    [partnerCode],
  );

  // The inline script in index.html sets data-theme before React loads; the DOM
  // attribute is the single source of truth and the toggle flips it directly.
  const [night, setNight] = useState(() => document.documentElement.dataset.theme === 'night');

  function toggleTheme() {
    // Read the live DOM attribute, not the React closure, so the toggle can never
    // get stuck on a stale value (which is what made earlier versions "not flip").
    const next = document.documentElement.dataset.theme !== 'night';
    document.documentElement.dataset.theme = next ? 'night' : 'day';
    setNight(next);
    setThemePref(next ? 'night' : 'day');
    setToast(next ? 'Lamplight mode 🌙' : 'Daylight mode ☀️');
  }

  function receivePartnerCode(raw: string): boolean {
    const decoded = decodeMood(raw);
    if (!decoded) return false;
    setPartnerCode(encodeMood(decoded.mood, decoded.nonce));
    setRollCount(0);
    setToast('Their vibe fluttered in 💌');
    return true;
  }

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('s');
    if (param) {
      if (!receivePartnerCode(param)) {
        setToast('That invite link looked smudged 😵‍💫 Ask them to resend it?');
      }
      window.history.replaceState({}, '', window.location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  function roll(opts: RollOptions = {}) {
    if (queue.length === 0) {
      setToast('The queue is empty! Add some date ideas first 🥺');
      return;
    }
    const moods = partnerMood ? [myMood, partnerMood] : [myMood];
    // When synced, both devices derive the same seed from the pair of codes,
    // today's UTC date, and how many rolls deep they are, so both see one plan.
    const rng =
      partnerMood && partnerCode
        ? mulberry32(
            sharedSeed(myCode, partnerCode, `${new Date().toISOString().slice(0, 10)}|${rollCount}`),
          )
        : Math.random;
    setRollCount((c) => c + 1);
    setThinking(true);
    setTimeout(() => {
      const activity = rollActivity(queue, moods, opts, rng);
      if (activity) setPlan(buildPlan(activity, moods, rng));
      setThinking(false);
      requestAnimationFrame(() =>
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      );
    }, 900);
  }

  function savePlan(status: 'accepted' | 'saved') {
    if (!plan) return;
    const entry: DatePlan = { ...plan, status, savedAt: new Date().toISOString() };
    setFavorites((favs) => [entry, ...favs.filter((f) => f.id !== plan.id)]);
    setToast(status === 'accepted' ? "It's a date! 💌" : 'Tucked into the date book ⭐');
  }

  return (
    <div className="app">
      <header className="header">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={night ? 'Switch to daylight mode' : 'Switch to lamplight mode'}
          title={night ? 'Switch to daylight mode' : 'Switch to lamplight mode'}
        >
          {night ? '🌙' : '☀️'}
        </button>
        <HeaderScene />
        <h1>The Cozy Oracle</h1>
        <p className="subtitle">A cozy date night decider for when we can't choose.</p>
        <p className="tagline">No more decision paralysis. The oracle handles it now.</p>
        <ProfileSetup profile={profile} onChange={setProfile} />
      </header>

      <div className="how-steps">
        <div className="how-step">
          <span className="how-num">1</span> Pick your vibe 🌙
        </div>
        <div className="how-step">
          <span className="how-num">2</span> Swap codes with your s/o 📮
        </div>
        <div className="how-step">
          <span className="how-num">3</span> Roll. Same plan, both screens 🎲
        </div>
      </div>

      <section className="mood-section">
        <h2 className="section-title">🌙 Mood Check</h2>
        <p className="section-blurb">Each of you fills this out on your own device.</p>
        <div className="mood-single">
          <MoodCheck
            personLabel={profile.name ? `${profile.name}'s vibe tonight` : 'Your vibe tonight'}
            emoji={profile.emoji}
            mood={myMood}
            onChange={setMyMood}
          />
        </div>
      </section>

      <MoodExchange
        myCode={myCode}
        partnerMood={partnerMood}
        partnerLabel={profile.partnerName || undefined}
        onReceive={receivePartnerCode}
        onClearPartner={() => setPartnerCode(null)}
        onToast={setToast}
      />

      <div className="decide-wrap">
        <button
          type="button"
          className="btn btn-primary btn-decide"
          onClick={() => roll()}
          disabled={thinking}
        >
          {thinking ? 'The Cozy Oracle is thinking…' : "We Can't Decide"}
        </button>
        <p className="decide-hint">
          {partnerMood
            ? '💞 Both vibes are in! Roll together, see the same plan on both screens.'
            : 'Roll the date gacha 🎰 (solo for now, waiting on their vibe code)'}
        </p>
      </div>

      <div ref={resultRef} className="result-anchor">
        {thinking && (
          <div className="card oracle-thinking">
            <span className="oracle-orb">🔮</span>
            <p>Consulting the snack spirits and vibe charts…</p>
          </div>
        )}
        {!thinking && plan && (
          <ResultCard
            plan={plan}
            coupleLine={
              profile.name && profile.partnerName
                ? `${profile.emoji} ${profile.name} & ${profile.partnerEmoji} ${profile.partnerName}`
                : undefined
            }
            onAccept={() => savePlan('accepted')}
            onReroll={() => roll({ excludeTitle: plan.activity.title })}
            onLowerEnergy={() => roll({ excludeTitle: plan.activity.title, preferEnergy: 'Low' })}
            onShorter={() => roll({ excludeTitle: plan.activity.title, preferTime: '30 min' })}
            onSave={() => savePlan('saved')}
            onToast={setToast}
          />
        )}
      </div>

      <Queue
        queue={queue}
        onAdd={(activity) => setQueue((q) => [...q, activity])}
        onDelete={(id) => setQueue((q) => q.filter((a) => a.id !== id))}
        onReplaceAll={setQueue}
        onRestoreDefaults={() =>
          setQueue(DEFAULT_ACTIVITIES.map((a) => ({ ...a, id: crypto.randomUUID() })))
        }
        onToast={setToast}
      />

      <Favorites
        favorites={favorites}
        onDelete={(id) => setFavorites((favs) => favs.filter((f) => f.id !== id))}
      />

      <footer className="footer">
        Made with 💗 for long-distance date nights everywhere. ·{' '}
        <a href="https://github.com/greenteakitkats/cozy-oracle" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </footer>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
