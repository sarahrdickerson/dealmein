"use client"

import Link from "next/link"

import { HighCards, OtherRules, SlapGrid } from "@/components/ers/rule-pieces"
import { Screen } from "@/components/game/screen"
import { useRules } from "@/components/ers/use-rules"
import { buttonVariants } from "@/components/ui/button"
import { ersHref } from "@/lib/games/ers"
import { cn } from "@/lib/utils"

export function CheatSheet() {
  const rules = useRules()
  return (
    <Screen className="gap-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">
          Egyptian Rat Screw
        </h1>
        <p className="text-base text-muted-foreground">
          Win every card. Flip one on your turn, and slap the pile when you see
          one of these.
        </p>
      </header>
      <SlapGrid rules={rules} />
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Chances after a high card</h2>
        <HighCards />
        <p className="text-sm text-muted-foreground">
          That’s how many cards the next player can flip to find a Jack, Queen,
          King or Ace. If they don’t, whoever played the high card takes the
          pile.
        </p>
      </section>
      <OtherRules rules={rules} />
      <Link
        href={ersHref("/explain", rules)}
        className={cn(buttonVariants(), "h-11")}
      >
        New to this? Explain it
      </Link>
      <Link
        href={ersHref("", rules)}
        className={cn(buttonVariants({ variant: "outline" }), "h-11")}
      >
        See the full rules
      </Link>
    </Screen>
  )
}
