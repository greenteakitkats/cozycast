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
  const partner = partnerLabel || 'your s/o';
  const [draft, setDraft] = useState('');
  const shareLink = `${window.location.origin}${window.location.pathname}?s=${myCode}`;

  async function copy(text: string, message: string) {
    try {
      await navigator.clipboard.writeText(text);
      onToast(message);
    } catch {
      onToast('Copy failed. Select the code and copy it manually 🥲');
    }
  }

  function handleReceive(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    if (onReceive(draft)) {
      setDraft('');
    } else {
      onToast('That code confused the oracle 😵‍💫 Double-check it?');
    }
  }

  return (
    <section className="card exchange-card">
      <h2>📮 The Vibe Exchange</h2>
      <p className="exchange-blurb">
        Pick your mood above, send your code to {partner}, and paste theirs here. Once both vibes
        are in, the oracle deals you both the exact same plan.
      </p>
      <div className="exchange-grid">
        <div className="exchange-half">
          <h3>Your vibe code</h3>
          <div className="vibe-code">{myCode}</div>
          <div className="exchange-buttons">
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => copy(myCode, 'Code copied! Send it to your s/o 💘')}
            >
              Copy code
            </button>
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => copy(shareLink, 'Link copied! Send it to your s/o 💘')}
            >
              Copy invite link
            </button>
          </div>
        </div>
        <div className="exchange-half">
          <h3>{partnerLabel ? `${partnerLabel}'s vibe` : 'Their vibe'}</h3>
          {partnerMood ? (
            <div className="partner-status">
              <p className="partner-creature">💞 {vibeCreature(partnerMood.vibe)} detected!</p>
              <p className="partner-summary">
                {partnerMood.energy} energy · {partnerMood.vibe} · {partnerMood.time} ·{' '}
                {partnerMood.activityType}
              </p>
              <button type="button" className="btn btn-soft" onClick={onClearPartner}>
                Clear their vibe
              </button>
            </div>
          ) : (
            <div className="partner-waiting">
              <form className="code-input-row" onSubmit={handleReceive}>
                <input
                  className="text-input code-input"
                  placeholder="COZY-··-···"
                  aria-label="Your s/o's vibe code"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
                <button type="submit" className="btn btn-soft">
                  Receive
                </button>
              </form>
              <p className="exchange-hint">Waiting for their code… it looks like COZY-2K-9F3</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
