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

## Dutch

The same pages, under `/games/dutch`. The starting rules are our own way of playing, since there is no single official version, and the rules, practice steps and answers are in `lib/games/dutch.ts`.

## How it fits together

House rules travel in the web address, and only what differs from the starting rules is written there. Players and wins are saved on the phone.

The Egyptian Rat Screw rules, practice steps and answers are in `lib/games/ers.ts`. Screens that every game shares are in `components/game`.

`components/game/explain.tsx` is the "Explain it" screen for any game. Give it the steps and the game's links.

To rename the app, change `lib/site.ts`.
