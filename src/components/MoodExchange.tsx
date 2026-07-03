import { FormEvent, useState } from 'react';
import { vibeCreature } from '../logic/oracle';
import { Mood } from '../types';

interface MoodExchangeProps {
  myCode: string;
  partnerMood: Mood | null;
  partnerLabel?: string;
  onReceive: (code: string) => boolean;
  onClearPartner: () => void;
  onToast: (message: string) => void;
}

export default function MoodExchange({
  myCode,
  partnerMood,
  partnerLabel,
  onReceive,
  onClearPartner,
  onToast,
}: MoodExchangeProps) {
  const partner = partnerLabel || 'your partner';
  const [draft, setDraft] = useState('');
  const shareLink = `${window.location.origin}${window.location.pathname}?s=${myCode}`;

  async function copy(text: string, message: string) {
    try {
      await navigator.clipboard.writeText(text);
      onToast(message);
    } catch {
      onToast('Copy failed. Select it and copy manually 🥲');
    }
  }

  function handleReceive(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    if (onReceive(draft)) {
      setDraft('');
    } else {
      onToast("That code didn't look right 😵‍💫 Give it another try?");
    }
  }

  return (
    <section className="card exchange-card">
      <h2>📮 Swap Vibes</h2>
      <p className="exchange-blurb">
        Send your code to {partner}, and paste the one they send you. When both are in, you'll roll
        the same plan on both screens.
      </p>
      <div className="exchange-grid">
        <div className="exchange-half">
          <h3>Your code</h3>
          <div className="vibe-code">{myCode}</div>
          <div className="exchange-buttons">
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => copy(myCode, 'Code copied 💌')}
            >
              Copy code
            </button>
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => copy(shareLink, 'Link copied 💌')}
            >
              Copy link
            </button>
          </div>
        </div>
        <div className="exchange-half">
          <h3>{partnerLabel ? `${partnerLabel}'s code` : 'Their code'}</h3>
          {partnerMood ? (
            <div className="partner-status">
              <p className="partner-creature">💞 {vibeCreature(partnerMood.vibe)} detected!</p>
              <p className="partner-summary">
                {partnerMood.energy} energy · {partnerMood.vibe} · {partnerMood.time} ·{' '}
                {partnerMood.activityType}
              </p>
              <button type="button" className="btn btn-soft" onClick={onClearPartner}>
                Clear
              </button>
            </div>
          ) : (
            <form className="code-input-row" onSubmit={handleReceive}>
              <input
                className="text-input code-input"
                placeholder="Paste their code"
                aria-label={`${partner}'s code`}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <button type="submit" className="btn btn-soft">
                Add
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
