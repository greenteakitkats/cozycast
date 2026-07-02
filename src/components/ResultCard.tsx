import { DatePlan } from '../types';

interface ResultCardProps {
  plan: DatePlan;
  coupleLine?: string;
  onAccept: () => void;
  onReroll: () => void;
  onLowerEnergy: () => void;
  onShorter: () => void;
  onSave: () => void;
}

export default function ResultCard({
  plan,
  coupleLine,
  onAccept,
  onReroll,
  onLowerEnergy,
  onShorter,
  onSave,
}: ResultCardProps) {
  return (
    <div className="card result-card">
      <p className="result-kicker">✨ The Cozy Oracle has spoken ✨</p>
      {coupleLine && <p className="couple-names">A date for {coupleLine} 💘</p>}
      <h2 className="result-title">{plan.title}</h2>
      <p className="couple-vibe">
        Tonight's couple vibe: <strong>{plan.coupleVibe}</strong>
      </p>

      <div className="result-activity">
        <span className="result-activity-title">{plan.activity.title}</span>
        <span className="result-activity-meta">
          {plan.activity.type} · {plan.activity.energy} energy · {plan.activity.time}
        </span>
        {plan.activity.notes && <p className="result-notes">{plan.activity.notes}</p>}
      </div>

      <ul className="structure-list">
        {plan.structure.map((step, i) => (
          <li key={i}>
            <span className="structure-duration">{step.duration}</span>
            <span>{step.step}</span>
          </li>
        ))}
      </ul>

      <div className="result-extras">
        <p>
          <span className="extra-label">📜 House rule:</span> {plan.rule}
        </p>
        <p>
          <span className="extra-label">🍪 Snack plan:</span> {plan.snack}
        </p>
        <p>
          <span className="extra-label">🎧 Discord setup:</span> {plan.discordTip}
        </p>
      </div>

      <div className="result-buttons">
        <button type="button" className="btn btn-primary" onClick={onAccept}>
          💖 Accept Plan
        </button>
        <button type="button" className="btn btn-soft" onClick={onReroll}>
          🎲 Veto / Reroll
        </button>
        <button type="button" className="btn btn-soft" onClick={onLowerEnergy}>
          🛋️ Make It Lower Energy
        </button>
        <button type="button" className="btn btn-soft" onClick={onShorter}>
          ⏱️ Make It Shorter
        </button>
        <button type="button" className="btn btn-soft" onClick={onSave}>
          ⭐ Save to Favorites
        </button>
      </div>
      <p className="fine-print">The second roll is legally binding, probably.</p>
    </div>
  );
}
