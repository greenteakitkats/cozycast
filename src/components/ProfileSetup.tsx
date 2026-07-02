import { useState } from 'react';

export interface Profile {
  name: string;
  emoji: string;
  partnerName: string;
  partnerEmoji: string;
}

export const DEFAULT_PROFILE: Profile = {
  name: '',
  emoji: '🐻',
  partnerName: '',
  partnerEmoji: '🐰',
};

const EMOJI_CHOICES = ['🐻', '🐰', '🐱', '🐶', '🦊', '🐸', '🐧', '🦉'];

interface PersonRowProps {
  legend: string;
  name: string;
  emoji: string;
  onName: (name: string) => void;
  onEmoji: (emoji: string) => void;
}

function PersonRow({ legend, name, emoji, onName, onEmoji }: PersonRowProps) {
  return (
    <div className="profile-row">
      <span className="chip-label">{legend}</span>
      <input
        className="text-input"
        placeholder="Name or nickname"
        maxLength={20}
        value={name}
        onChange={(e) => onName(e.target.value)}
      />
      <div className="chip-row">
        {EMOJI_CHOICES.map((option) => (
          <button
            key={option}
            type="button"
            className={`chip chip-emoji ${emoji === option ? 'chip-active' : ''}`}
            onClick={() => onEmoji(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

interface ProfileSetupProps {
  profile: Profile;
  onChange: (profile: Profile) => void;
}

export default function ProfileSetup({ profile, onChange }: ProfileSetupProps) {
  const [editing, setEditing] = useState(false);

  if (!editing) {
    const hasNames = profile.name || profile.partnerName;
    return (
      <button type="button" className="profile-pill" onClick={() => setEditing(true)}>
        {hasNames
          ? `${profile.emoji} ${profile.name || '?'} × ${profile.partnerEmoji} ${profile.partnerName || '?'}`
          : 'Set your names'}{' '}
        ✎
      </button>
    );
  }

  return (
    <div className="card profile-card">
      <PersonRow
        legend="You"
        name={profile.name}
        emoji={profile.emoji}
        onName={(name) => onChange({ ...profile, name })}
        onEmoji={(emoji) => onChange({ ...profile, emoji })}
      />
      <PersonRow
        legend="Your s/o"
        name={profile.partnerName}
        emoji={profile.partnerEmoji}
        onName={(partnerName) => onChange({ ...profile, partnerName })}
        onEmoji={(partnerEmoji) => onChange({ ...profile, partnerEmoji })}
      />
      <button type="button" className="btn btn-primary btn-small" onClick={() => setEditing(false)}>
        Done 💾
      </button>
    </div>
  );
}
