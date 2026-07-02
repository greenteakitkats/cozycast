import { DatePlan } from '../types';

interface FavoritesProps {
  favorites: DatePlan[];
  onDelete: (id: string) => void;
}

export default function Favorites({ favorites, onDelete }: FavoritesProps) {
  if (favorites.length === 0) {
    return (
      <section className="card favorites-card">
        <h2>📖 Our Date Book</h2>
        <p className="empty-note">
          No saved dates yet. Accept a plan or star a favorite and it will live here forever (well, in local storage).
        </p>
      </section>
    );
  }

  return (
    <section className="card favorites-card">
      <h2>📖 Our Date Book</h2>
      <ul className="favorites-list">
        {favorites.map((plan) => (
          <li key={plan.id} className="favorite-item">
            <div className="queue-info">
              <span className="queue-title">
                {plan.status === 'accepted' ? '💖' : '⭐'} {plan.title}
              </span>
              <span className="queue-meta">
                {plan.activity.title} · {plan.activity.time}
                {plan.savedAt && ` · ${new Date(plan.savedAt).toLocaleDateString()}`}
              </span>
            </div>
            <button
              type="button"
              className="delete-btn"
              aria-label={`Remove ${plan.title}`}
              onClick={() => onDelete(plan.id)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
