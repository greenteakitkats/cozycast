import { FormEvent, useState } from 'react';
import {
  ACTIVITY_TYPES,
  Activity,
  ActivityType,
  ENERGIES,
  Energy,
  TIMES,
  TimeSlot,
  VIBES,
  Vibe,
} from '../types';

const TYPE_EMOJI: Record<ActivityType, string> = {
  Watch: '📺',
  Game: '🎮',
  Chat: '💬',
  'Mini Activity': '✨',
};

interface QueueProps {
  queue: Activity[];
  onAdd: (activity: Activity) => void;
  onDelete: (id: string) => void;
}

const EMPTY_FORM = {
  title: '',
  type: 'Watch' as ActivityType,
  energy: 'Medium' as Energy,
  time: '1 hour' as TimeSlot,
  vibes: [] as Vibe[],
  notes: '',
  discordFriendly: true,
};

export default function Queue({ queue, onAdd, onDelete }: QueueProps) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  function toggleVibe(vibe: Vibe) {
    setForm((f) => ({
      ...f,
      vibes: f.vibes.includes(vibe) ? f.vibes.filter((v) => v !== vibe) : [...f.vibes, vibe],
    }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!form.title.trim()) return;
    onAdd({ ...form, id: crypto.randomUUID(), title: form.title.trim() });
    setForm(EMPTY_FORM);
    setShowForm(false);
  }

  return (
    <section className="card queue-card">
      <div className="section-header">
        <h2>💌 Our Date Queue</h2>
        <button type="button" className="btn btn-soft" onClick={() => setShowForm((s) => !s)}>
          {showForm ? 'Never mind' : '+ Add an idea'}
        </button>
      </div>

      {showForm && (
        <form className="add-form" onSubmit={handleSubmit}>
          <input
            className="text-input"
            placeholder="What's the idea? (e.g. Bake-along night)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            autoFocus
          />
          <div className="form-row">
            <label>
              Type
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as ActivityType })}
              >
                {ACTIVITY_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              Energy
              <select
                value={form.energy}
                onChange={(e) => setForm({ ...form, energy: e.target.value as Energy })}
              >
                {ENERGIES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              Time
              <select
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value as TimeSlot })}
              >
                {TIMES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="chip-row">
            {VIBES.map((vibe) => (
              <button
                key={vibe}
                type="button"
                className={`chip ${form.vibes.includes(vibe) ? 'chip-active' : ''}`}
                onClick={() => toggleVibe(vibe)}
              >
                {vibe}
              </button>
            ))}
          </div>
          <input
            className="text-input"
            placeholder="Notes (optional, cute details welcome)"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={form.discordFriendly}
              onChange={(e) => setForm({ ...form, discordFriendly: e.target.checked })}
            />
            Discord-friendly 🎧
          </label>
          <button type="submit" className="btn btn-primary btn-small">
            Add to queue
          </button>
        </form>
      )}

      <ul className="queue-list">
        {queue.map((activity) => (
          <li key={activity.id} className="queue-item">
            <span className="queue-emoji">{TYPE_EMOJI[activity.type]}</span>
            <div className="queue-info">
              <span className="queue-title">{activity.title}</span>
              <span className="queue-meta">
                {activity.energy} energy · {activity.time} · {activity.vibes.join(', ') || 'no vibe tags'}
                {activity.discordFriendly && ' · 🎧'}
              </span>
              {activity.notes && <span className="queue-notes">{activity.notes}</span>}
            </div>
            <button
              type="button"
              className="delete-btn"
              aria-label={`Delete ${activity.title}`}
              onClick={() => onDelete(activity.id)}
            >
              ✕
            </button>
          </li>
        ))}
        {queue.length === 0 && (
          <li className="empty-note">The queue is empty. Add some ideas so the oracle has something to work with!</li>
        )}
      </ul>
    </section>
  );
}
