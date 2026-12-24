"use client"

import { GavelIcon, GraduationCapIcon, XIcon } from "lucide-react"
import Link from "next/link"

import {
  CardValues,
  DutchSettleIt,
  Ending,
  Match,
  Powers,
} from "@/components/dutch/rule-pieces"
import { useRules } from "@/components/dutch/use-rules"
import { CheatSheetCode } from "@/components/game/cheat-sheet-code"
import { Screen, Section } from "@/components/game/screen"
import { TableDialog } from "@/components/game/table-dialog"
import { Winner } from "@/components/game/winner"
import { Button, buttonVariants } from "@/components/ui/button"
import { useWakeLock } from "@/hooks/use-wake-lock"
import { dutchHref } from "@/lib/games/dutch"
import { cn } from "@/lib/utils"

export function TableCard() {
  const rules = useRules()
  useWakeLock()

  return (
    <Screen className="gap-6 landscape:sm:max-w-4xl">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Lowest total wins</h1>
        <Link
          href={dutchHref("", rules)}
          aria-label="Close the table card"
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon" }),
            "-mr-2 size-11"
          )}
        >
          <XIcon />
        </Link>
      </header>
      <div className="grid gap-x-10 gap-y-8 landscape:sm:grid-cols-2">
        <Section title="When you discard one of these">
          <Powers large />
        </Section>
        <Section title="Matching a discard">
          <Match rules={rules} large />
        </Section>
        <Section title="Points at the end">
          <CardValues rules={rules} large />
        </Section>
        <Section title="Ending the round">
          <Ending rules={rules} large />
        </Section>
      </div>
      <footer className="mt-auto grid grid-cols-2 gap-2">
        <TableDialog
          trigger={
            <Button variant="outline" className="h-12">
              <GavelIcon data-icon="inline-start" />
              Settle it
            </Button>
          }
          title="Settle it"
        >
          <DutchSettleIt rules={rules} />
        </TableDialog>
        <CheatSheetCode href={dutchHref("/sheet", rules)} className="h-12" />
        <Link
          href={dutchHref("/practice", rules)}
          className={cn(buttonVariants({ variant: "outline" }), "h-12")}
        >
          <GraduationCapIcon data-icon="inline-start" />
          Practice
        </Link>
        <Winner game="dutch" className="h-12" />
      </footer>
    </Screen>
  )
}
