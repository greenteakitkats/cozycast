import { DatePlan } from '../types';

interface ResultCardProps {
  plan: DatePlan;
  coupleLine?: string;
  onAccept: () => void;
  onReroll: () => void;
  onLowerEnergy: () => void;
  onShorter: () => void;
  onSave: () => void;
  onToast: (message: string) => void;
}

/** Format the rolled plan as a tidy emoji block ready to paste into Discord. */
function formatForDiscord(plan: DatePlan, coupleLine?: string): string {
  const lines = ['🔮 **The Cozy Oracle has spoken**', ''];
  if (coupleLine) lines.push(`A date for ${coupleLine} 💘`);
  lines.push(`✨ **${plan.title}**`, `💞 ${plan.coupleVibe}`, '');
  lines.push(
    `🎯 **${plan.activity.title}** — ${plan.activity.type} · ${plan.activity.energy} energy · ${plan.activity.time}`,
    '',
    '⏱️ The plan:',
  );
  for (const step of plan.structure) lines.push(`• ${step.duration} — ${step.step}`);
  lines.push(
    '',
    `📜 ${plan.rule}`,
    `🍪 ${plan.snack}`,
    `🎧 ${plan.discordTip}`,
    '',
    '— rolled at ryantdo.com/cozy-oracle',
  );
  return lines.join('\n');
}

export default function ResultCard({
  plan,
  coupleLine,
  onAccept,
  onReroll,
  onLowerEnergy,
  onShorter,
  onSave,
  onToast,
}: ResultCardProps) {
  async function copyForDiscord() {
    try {
      await navigator.clipboard.writeText(formatForDiscord(plan, coupleLine));
      onToast('Plan copied! Paste it into Discord 💬');
    } catch {
      onToast('Copy failed. Try again? 🥲');
    }
  }

  return (
    <div className="card result-card">
      <span className="frame-corner tl" aria-hidden="true">
        ✦
      </span>
      <span className="frame-corner tr" aria-hidden="true">
        ✦
      </span>
      <span className="frame-corner bl" aria-hidden="true">
        ✦
      </span>
      <span className="frame-corner br" aria-hidden="true">
        ✦
      </span>

      <p className="result-kicker">✦ The Cozy Oracle has spoken ✦</p>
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

      <div className="result-seal" aria-hidden="true">
        <span className="seal-inner">
          <span className="seal-star">★</span>
          <span className="seal-text">
            Oracle
            <br />
            Approved
          </span>
        </span>
      </div>

      <div className="result-buttons">
        <button type="button" className="btn btn-primary" onClick={onAccept}>
          💖 Accept Plan
        </button>
        <button type="button" className="btn btn-soft" onClick={copyForDiscord}>
          💬 Copy for Discord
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
