# The Cozy Oracle 🔮

A cozy date night decider for long-distance couples who can't choose. Each of you picks your mood on your own device, you swap short vibe codes over Discord, and the Cozy Oracle deals the exact same date plan to both screens. No accounts, no backend, no data leaving your browsers.

Try it: https://greenteakitkats.github.io/cozy-oracle/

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

- **Mood Check**: each person picks energy, vibe, time available, and activity type on their own device.
- **The Vibe Exchange**: your mood becomes a short code (like `COZY-2K-9F3`). Send it to your s/o over Discord, either as the code or as an invite link, and paste theirs in. Once both vibes are in, the app confirms it. The last part of the code is a random per-device tag that rotates daily, so every couple's rolls are unique to them.
- **We Can't Decide**: scores every activity in the queue against both moods (+3 type match, +3 energy match, +2 time match, +2 per matching vibe, +1 Discord-friendly), drops anything longer than the busier person's time, then picks randomly from the top 3 so it still feels like gacha. Picking "Anything" skips the type bonus entirely.
- **Synced rolls**: when both codes are in, the randomness is seeded from the pair of codes plus today's date and the roll number, so both of you see the exact same plan without any backend. Press the button "together" and reroll the same number of times to stay in sync. This assumes matching queues; if one of you added custom activities the other doesn't have, picks can diverge.
- **Rerolls**: Veto avoids the current pick, Lower Energy prefers Low-energy activities, Shorter prefers 30 min ones.
- **Queue sync**: "Copy queue code" in the Date Queue packs your whole queue into a `CZQ-...` code your s/o can paste to replace theirs, so synced rolls always agree.
- **Broad default ideas**: the starter queue is intentionally service-agnostic (co-op game night, movie night, cook the same thing, tier list, and so on) so any couple can use it without owning a specific game or app. "Restore default ideas" swaps your queue back to the latest built-in list, which is also how existing users pull in new defaults, since the queue is cached in local storage.
- **Names & mascots**: tap "Set your names" under the header to pick names and animal emoji for both of you. The mood card and result card use them.
- **Lamplight mode**: the sun/moon button toggles a warm dark palette. Until you touch it, the app follows your system dark-mode setting and switches to lamplight from 6pm to 6am. Applied before first paint, so no flash.
- **Date Book**: accepted and starred plans are saved to local storage. The queue is saved there too, so your custom ideas stick around (per browser).

## Customizing

- **Default activities**: edit `src/data/defaultActivities.ts`. Note: the queue is cached in local storage after first load, so use the in-app "Restore default ideas" button (or clear the `cozycast-*` keys) to see changes to defaults.
- **Rules, snacks, Discord tips, date titles, couple vibe creatures**: all live in `src/logic/oracle.ts` as simple string arrays. Add your own inside jokes here, this is the fun part.
- **Labels and mascots**: the mood card label and emoji are set in `src/App.tsx`. Swap in your names and favorite emoji.
- **Colors**: the whole palette is CSS variables at the top of `src/styles.css`.
- **Plan structure timings**: `buildStructure` in `src/logic/oracle.ts`.

## Structure

```
src/
  App.tsx                    top-level state and layout
  types.ts                   shared types and option lists
  data/defaultActivities.ts  starter date queue
  logic/oracle.ts            scoring, rolling, and plan generation
  logic/moodCode.ts          vibe code encode/decode and shared-seed RNG
  logic/queueCode.ts         queue code encode/decode for matching queues
  hooks/useLocalStorage.ts   persistence helper
  components/
    HeaderScene.tsx          illustrated two-friends-and-fairy-lights hero
    MoodCheck.tsx            mood picker
    MoodExchange.tsx         vibe code swap (send yours, receive theirs)
    ProfileSetup.tsx         names and mascot emoji for you two
    Queue.tsx                date queue with add/delete
    ResultCard.tsx           the screenshottable plan card
    Favorites.tsx            saved dates history
```

No backend, no accounts, no database. Everything lives in your browser's local storage.
