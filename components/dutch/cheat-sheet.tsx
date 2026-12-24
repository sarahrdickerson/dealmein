"use client"

import Link from "next/link"

import {
  CardValues,
  Ending,
  Match,
  Powers,
} from "@/components/dutch/rule-pieces"
import { useRules } from "@/components/dutch/use-rules"
import { Screen, Section } from "@/components/game/screen"
import { buttonVariants } from "@/components/ui/button"
import { dutchHref } from "@/lib/games/dutch"
import { cn } from "@/lib/utils"

export function CheatSheet() {
  const rules = useRules()
  return (
    <Screen>
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Dutch</h1>
        <p className="text-base text-muted-foreground">
          Get the lowest total. On your turn, draw a card
          {rules.drawDiscard && " or take the last discard"}, then swap it for
          one of yours or discard it.
        </p>
      </header>
      <Section title="When you discard one of these">
        <Powers />
      </Section>
      <Section title="Matching a discard">
        <Match rules={rules} />
      </Section>
      <Section title="Points at the end">
        <CardValues rules={rules} />
      </Section>
      <Section title="Ending the round">
        <Ending rules={rules} />
      </Section>
      <Link
        href={dutchHref("/explain", rules)}
        className={cn(buttonVariants(), "h-11")}
      >
        New to this? Explain it
      </Link>
      <Link
        href={dutchHref("", rules)}
        className={cn(buttonVariants({ variant: "outline" }), "h-11")}
      >
        See the full rules
      </Link>
    </Screen>
  )
}
