# Deal Me In

A phone-first companion for the card table. It teaches a game, settles house rules, and stays out of the way while people play.

Built with Next.js, shadcn/ui and Tailwind. There is no database yet.

```bash
npm install
npm run dev
```

## Egyptian Rat Screw

| Page | What it does |
| --- | --- |
| `/games/ers` | How to play, house rules and rules search |
| `/games/ers/table` | The table card: tonight's rules in large type, with an optional win count |
| `/games/ers/explain` | "Explain it": the game in a few swipeable screens |
| `/games/ers/practice` | Guided practice round with real cards |
| `/games/ers/sheet` | Cheat sheet that players open by scanning a code |

House rules travel in the web address, and only what differs from the standard game is written there. Players and wins are saved on the phone.

The rules, practice steps and answers are in `lib/games/ers.ts`.

`components/game/explain.tsx` is the "Explain it" screen for any game. Give it the steps and the game's links.

To rename the app, change `lib/site.ts`.
