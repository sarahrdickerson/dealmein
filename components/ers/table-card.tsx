"use client"

import { GavelIcon, GraduationCapIcon, XIcon } from "lucide-react"
import Link from "next/link"

import { CheatSheetCode } from "@/components/ers/cheat-sheet-code"
import {
  HighCards,
  OtherRules,
  Screen,
  SlapGrid,
} from "@/components/ers/rule-pieces"
import { SettleIt } from "@/components/ers/settle-it"
import { TableDialog } from "@/components/ers/table-dialog"
import { useRules } from "@/components/ers/use-rules"
import { Winner } from "@/components/ers/winner"
import { Button, buttonVariants } from "@/components/ui/button"
import { useWakeLock } from "@/hooks/use-wake-lock"
import { ersHref } from "@/lib/games/ers"
import { cn } from "@/lib/utils"

export function TableCard() {
  const rules = useRules()
  useWakeLock()

  return (
    <Screen className="gap-6 landscape:sm:max-w-4xl">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Slap it!</h1>
        <Link
          href={ersHref("", rules)}
          aria-label="Close the table card"
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon" }),
            "-mr-2 size-11"
          )}
        >
          <XIcon />
        </Link>
      </header>
      <SlapGrid rules={rules} large />
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Chances after a high card</h2>
        <HighCards large />
      </section>
      <OtherRules rules={rules} large />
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
          <SettleIt rules={rules} />
        </TableDialog>
        <CheatSheetCode rules={rules} className="h-12" />
        <Link
          href={ersHref("/practice", rules)}
          className={cn(buttonVariants({ variant: "outline" }), "h-12")}
        >
          <GraduationCapIcon data-icon="inline-start" />
          Practice
        </Link>
        <Winner className="h-12" />
      </footer>
    </Screen>
  )
}
