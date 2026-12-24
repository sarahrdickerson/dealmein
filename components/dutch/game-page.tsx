"use client"

import { ArrowLeftIcon } from "lucide-react"
import Link from "next/link"

import { HouseRules } from "@/components/dutch/house-rules"
import {
  CardValues,
  DutchSettleIt,
  Match,
  Powers,
} from "@/components/dutch/rule-pieces"
import { useRules } from "@/components/dutch/use-rules"
import { CheatSheetCode } from "@/components/game/cheat-sheet-code"
import { Screen, Section } from "@/components/game/screen"
import { buttonVariants } from "@/components/ui/button"
import { dutchHref, howToCall } from "@/lib/games/dutch"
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
        <h1 className="text-3xl font-bold tracking-tight">Dutch</h1>
        <p className="text-lg text-muted-foreground">
          Remember your face-down cards, swap out the high ones, and finish with
          the lowest total. Best with 2 to 6 players and one deck.
        </p>
        <div className="flex flex-col gap-2">
          <Link
            href={dutchHref("/table", rules)}
            className={cn(buttonVariants(), big)}
          >
            Start playing
          </Link>
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={dutchHref("/explain", rules)}
              className={cn(buttonVariants({ variant: "outline" }), big)}
            >
              Explain it
            </Link>
            <Link
              href={dutchHref("/practice", rules)}
              className={cn(buttonVariants({ variant: "outline" }), big)}
            >
              Practice round
            </Link>
            <CheatSheetCode
              href={dutchHref("/sheet", rules)}
              className={cn(big, "col-span-2")}
            />
          </div>
        </div>
      </header>

      <Section title="How to play">
        <ol className="flex list-decimal flex-col gap-3 pl-5 text-base marker:text-muted-foreground">
          <li>
            Deal everyone four cards, face down in front of them. The rest is
            the draw pile.
          </li>
          <li>Look at two of your cards, then put them back face down.</li>
          <li>
            On your turn, draw the top card
            {rules.drawDiscard && " or take the last discard"}. Swap it for one
            of yours, or discard it. Discards go face up in one pile, each on
            top of the last.
          </li>
          <li>
            When you discard a Jack, Queen or King on your turn, use its power.
          </li>
          <li>
            If someone puts down a card you think you have too, put yours on top
            of it.
          </li>
          <li>
            Think you have the lowest total? {howToCall(rules)} Everyone else
            gets one more turn, then you all turn over your cards.
          </li>
        </ol>
      </Section>

      <Section title="Special cards">
        <Powers />
      </Section>

      <Section title="Matching a discard">
        <Match rules={rules} />
      </Section>

      <Section title="Points at the end">
        <CardValues rules={rules} />
      </Section>

      <Section title="Your house rules">
        <HouseRules rules={rules} />
      </Section>

      <Section title="Settle it">
        <DutchSettleIt rules={rules} />
      </Section>
    </Screen>
  )
}
