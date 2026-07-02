# CozyCast 🔮

A cozy date night decider for when we can't choose. Pick your moods, hit the big button, and let the Cozy Oracle roll a complete date plan for your next Discord hangout.

## Running it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To build for hosting anywhere static (GitHub Pages, Netlify, etc.):

```bash
npm run build
```

The output lands in `dist/`.

## How it works

- **Mood Check**: each person picks energy, vibe, time available, and activity type.
- **We Can't Decide**: scores every activity in the queue against both moods (+3 type match, +3 energy match, +2 time match, +2 per matching vibe, +1 Discord-friendly), drops anything longer than the busier person's time, then picks randomly from the top 3 so it still feels like gacha. Picking "Anything" skips the type bonus entirely.
- **Rerolls**: Veto avoids the current pick, Lower Energy prefers Low-energy activities, Shorter prefers 30 min ones.
- **Date Book**: accepted and starred plans are saved to local storage. The queue is saved there too, so your custom ideas stick around.

## Customizing

- **Default activities**: edit `src/data/defaultActivities.ts`. Note: the queue is cached in local storage after first load, so clear the `cozycast-queue` key (or use the in-app delete/add) to see changes to defaults.
- **Rules, snacks, Discord tips, date titles, couple vibe creatures**: all live in `src/logic/oracle.ts` as simple string arrays. Add your own inside jokes here, this is the fun part.
- **Names and mascots**: the "Person 1 🐻 / Person 2 🐰" labels are set in `src/App.tsx`. Swap in your actual names and favorite emoji.
- **Colors**: the whole palette is CSS variables at the top of `src/styles.css`.
- **Plan structure timings**: `buildStructure` in `src/logic/oracle.ts`.

## Structure

```
src/
  App.tsx                    top-level state and layout
  types.ts                   shared types and option lists
  data/defaultActivities.ts  starter date queue
  logic/oracle.ts            scoring, rolling, and plan generation
  hooks/useLocalStorage.ts   persistence helper
  components/
    MoodCheck.tsx            per-person mood picker
    Queue.tsx                date queue with add/delete
    ResultCard.tsx           the screenshottable plan card
    Favorites.tsx            saved dates history
```

No backend, no accounts, no database. Everything lives in your browser's local storage.
