import Link from "next/link"

import { Screen } from "@/components/game/screen"
import { CardPile, CardRow } from "@/components/playing-card"
import { EXAMPLE_HAND } from "@/lib/games/dutch"
import { SLAPS } from "@/lib/games/ers"
import { APP_NAME } from "@/lib/site"

function GameLink({
  href,
  name,
  summary,
  children,
}: {
  href: string
  name: string
  summary: string
  /** A picture of the cards. */
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="flex flex-col gap-5 rounded-3xl bg-card p-5 text-card-foreground ring-1 ring-border transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring"
    >
      {children}
      <span className="flex flex-col gap-1">
        <span className="text-xl font-semibold">{name}</span>
        <span className="text-muted-foreground">{summary}</span>
      </span>
    </Link>
  )
}

export default function Page() {
  return (
    <Screen className="pt-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{APP_NAME}</h1>
        <p className="text-lg text-muted-foreground">
          Learn a game, agree on your house rules, and put the phone down.
        </p>
      </header>
      <GameLink
        href="/games/ers"
        name="Egyptian Rat Screw"
        summary="2 to 6 players, one deck. Fast hands win."
      >
        <CardPile
          cards={SLAPS[1].example}
          between={SLAPS[1].between}
          className="h-36"
        />
      </GameLink>
      <GameLink
        href="/games/dutch"
        name="Dutch"
        summary="2 to 6 players, one deck. Good memories win."
      >
        <CardRow cards={[null, EXAMPLE_HAND[0], null, EXAMPLE_HAND[1]]} />
      </GameLink>
    </Screen>
  )
}
