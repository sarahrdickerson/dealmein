"use client"

import { ArrowLeftIcon } from "lucide-react"
import Link from "next/link"

import { CheatSheetCode } from "@/components/game/cheat-sheet-code"
import { HouseRules } from "@/components/ers/house-rules"
import { HighCards } from "@/components/ers/rule-pieces"
import { SettleIt } from "@/components/game/settle-it"
import { Screen, Section } from "@/components/game/screen"
import { useRules } from "@/components/ers/use-rules"
import { buttonVariants } from "@/components/ui/button"
import { ersHref, questions } from "@/lib/games/ers"
import { cn } from "@/lib/utils"

const big = "h-12 text-base"

export function GamePage() {
  const rules = useRules()
  return (
    <Screen className="gap-10">
      <header className="flex flex-col gap-4">
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "-ml-3 h-11 self-start"
          )}
        >
          <ArrowLeftIcon data-icon="inline-start" />
          All games
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-balance">
          Egyptian Rat Screw
        </h1>
        <p className="text-lg text-muted-foreground">
          Flip cards fast, slap the pile when you spot a pattern, and win the
          whole deck. Best with 2 to 6 players and one deck.
        </p>
        <div className="flex flex-col gap-2">
          <Link
            href={ersHref("/table", rules)}
            className={cn(buttonVariants(), big)}
          >
            Start playing
          </Link>
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={ersHref("/explain", rules)}
              className={cn(buttonVariants({ variant: "outline" }), big)}
            >
              Explain it
            </Link>
            <Link
              href={ersHref("/practice", rules)}
              className={cn(buttonVariants({ variant: "outline" }), big)}
            >
              Practice round
            </Link>
            <CheatSheetCode
              href={ersHref("/sheet", rules)}
              className={cn(big, "col-span-2")}
            />
          </div>
        </div>
      </header>

      <Section title="How to play">
        <ol className="flex list-decimal flex-col gap-3 pl-5 text-base marker:text-muted-foreground">
          <li>
            Deal out the whole deck, face down. Nobody looks at their cards.
          </li>
          <li>
            Starting left of the dealer, take turns flipping your top card face
            up on top of the pile. Flip it away from you, so everyone sees it at
            once.
          </li>
          <li>
            If you flip a Jack, Queen, King or Ace, the next player has a few
            chances to flip one too. If they can’t, you take the pile.
          </li>
          <li>
            Slap the pile when you see a pattern that counts. The first hand
            down takes it.
          </li>
          <li>Hold every card and you win.</li>
        </ol>
      </Section>

      <Section title="Chances after a high card">
        <HighCards />
      </Section>

      <Section title="Your house rules">
        <HouseRules rules={rules} />
      </Section>

      <Section title="Settle it">
        <SettleIt
          questions={questions(rules)}
          placeholder="Try “same time” or “no cards”"
          standardLabel="Standard rule"
        />
      </Section>
    </Screen>
  )
}
