import Link from "next/link"

import { Screen } from "@/components/ers/rule-pieces"
import { CardRow } from "@/components/playing-card"
import { SLAPS } from "@/lib/games/ers"
import { APP_NAME } from "@/lib/site"

export default function Page() {
  return (
    <Screen className="pt-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{APP_NAME}</h1>
        <p className="text-lg text-muted-foreground">
          Learn a game, agree on your house rules, and put the phone down.
        </p>
      </header>
      <Link
        href="/games/ers"
        className="flex flex-col gap-5 rounded-3xl bg-card p-5 text-card-foreground ring-1 ring-border transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring"
      >
        <CardRow
          cards={SLAPS[1].example}
          between={SLAPS[1].between}
          cardClassName="w-16"
        />
        <span className="flex flex-col gap-1">
          <span className="text-xl font-semibold">Egyptian Rat Screw</span>
          <span className="text-muted-foreground">
            2 to 6 players, one deck. Fast hands win.
          </span>
        </span>
      </Link>
    </Screen>
  )
}
