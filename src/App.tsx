import { useEffect, useRef, useState } from 'react';
import Favorites from './components/Favorites';
import MoodCheck from './components/MoodCheck';
import Queue from './components/Queue';
import ResultCard from './components/ResultCard';
import { DEFAULT_ACTIVITIES } from './data/defaultActivities';
import { useLocalStorage } from './hooks/useLocalStorage';
import { RollOptions, buildPlan, rollActivity } from './logic/oracle';
import { Activity, DatePlan, Mood } from './types';

const DEFAULT_MOOD: Mood = {
  energy: 'Medium',
  vibe: 'Cozy',
  time: '1 hour',
  activityType: 'Anything',
};

export default function App() {
  const [queue, setQueue] = useLocalStorage<Activity[]>('cozycast-queue', DEFAULT_ACTIVITIES);
  const [favorites, setFavorites] = useLocalStorage<DatePlan[]>('cozycast-favorites', []);
  const [moodA, setMoodA] = useState<Mood>(DEFAULT_MOOD);
  const [moodB, setMoodB] = useState<Mood>(DEFAULT_MOOD);
  const [plan, setPlan] = useState<DatePlan | null>(null);
  const [thinking, setThinking] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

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
    setThinking(true);
    setTimeout(() => {
      const activity = rollActivity(queue, [moodA, moodB], opts);
      if (activity) setPlan(buildPlan(activity, [moodA, moodB]));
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
        <div className="mascot">🔮</div>
        <h1>CozyCast</h1>
        <p className="subtitle">A cozy date night decider for when we can't choose.</p>
        <p className="tagline">No more decision paralysis. The oracle handles it now.</p>
      </header>

      <section className="mood-section">
        <h2 className="section-title">🌙 Mood Check</h2>
        <div className="mood-grid">
          <MoodCheck personLabel="Person 1" emoji="🐻" mood={moodA} onChange={setMoodA} />
          <MoodCheck personLabel="Person 2" emoji="🐰" mood={moodB} onChange={setMoodB} />
        </div>
      </section>

      <div className="decide-wrap">
        <button
          type="button"
          className="btn btn-primary btn-decide"
          onClick={() => roll()}
          disabled={thinking}
        >
          {thinking ? 'The Cozy Oracle is thinking…' : "We Can't Decide"}
        </button>
        <p className="decide-hint">Roll the date gacha 🎰</p>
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
            onAccept={() => savePlan('accepted')}
            onReroll={() => roll({ excludeId: plan.activity.id })}
            onLowerEnergy={() => roll({ excludeId: plan.activity.id, preferEnergy: 'Low' })}
            onShorter={() => roll({ excludeId: plan.activity.id, preferTime: '30 min' })}
            onSave={() => savePlan('saved')}
          />
        )}
      </div>

      <Queue
        queue={queue}
        onAdd={(activity) => setQueue((q) => [...q, activity])}
        onDelete={(id) => setQueue((q) => q.filter((a) => a.id !== id))}
      />

      <Favorites
        favorites={favorites}
        onDelete={(id) => setFavorites((favs) => favs.filter((f) => f.id !== id))}
      />

      <footer className="footer">Made with 💗 for our date nights.</footer>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
