import { ACTIVITY_TYPES, ENERGIES, Mood, TIMES, VIBES } from '../types';

interface ChipGroupProps<T extends string> {
  label: string;
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
}

function ChipGroup<T extends string>({ label, options, selected, onSelect }: ChipGroupProps<T>) {
  return (
    <div className="chip-group">
      <span className="chip-label">{label}</span>
      <div className="chip-row">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`chip ${selected === option ? 'chip-active' : ''}`}
            onClick={() => onSelect(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

interface MoodCheckProps {
  personLabel: string;
  emoji: string;
  mood: Mood;
  onChange: (mood: Mood) => void;
}

export default function MoodCheck({ personLabel, emoji, mood, onChange }: MoodCheckProps) {
  return (
    <div className="card mood-card">
      <h3 className="mood-title">
        <span className="mood-emoji">{emoji}</span> {personLabel}
      </h3>
      <ChipGroup
        label="Energy"
        options={ENERGIES}
        selected={mood.energy}
        onSelect={(energy) => onChange({ ...mood, energy })}
      />
      <ChipGroup
        label="Vibe"
        options={VIBES}
        selected={mood.vibe}
        onSelect={(vibe) => onChange({ ...mood, vibe })}
      />
      <ChipGroup
        label="Time available"
        options={TIMES}
        selected={mood.time}
        onSelect={(time) => onChange({ ...mood, time })}
      />
      <ChipGroup
        label="Activity type"
        options={[...ACTIVITY_TYPES, 'Anything'] as const}
        selected={mood.activityType}
        onSelect={(activityType) => onChange({ ...mood, activityType })}
      />
    </div>
  );
}
