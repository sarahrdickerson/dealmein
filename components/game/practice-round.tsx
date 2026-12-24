"use client"

import { XIcon } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { CheatSheetCode } from "@/components/game/cheat-sheet-code"
import { Screen } from "@/components/game/screen"
import { Button, buttonVariants } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useWakeLock } from "@/hooks/use-wake-lock"
import { cn } from "@/lib/utils"

export type PracticeScreen = {
  id: string
  title: string
  /** What the person leading does with the cards. */
  lay: string
  /** What everyone else tries. */
  attempt?: string
  picture?: React.ReactNode
}

/** The first step is always setting up, and the last leads into a real game. */
export function PracticeRound({
  steps,
  gameHref,
  tableHref,
  sheetHref,
}: {
  steps: PracticeScreen[]
  gameHref: string
  tableHref: string
  sheetHref: string
}) {
  const [index, setIndex] = useState(0)
  const step = steps[index]
  const last = index === steps.length - 1
  useWakeLock()

  return (
    <Screen>
      <header className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground">
            Practice, step {index + 1} of {steps.length}
          </p>
          <Link
            href={gameHref}
            aria-label="Leave the practice round"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "-mr-2 size-11"
            )}
          >
            <XIcon />
          </Link>
        </div>
        <Progress
          aria-label="Practice progress"
          value={index + 1}
          max={steps.length}
        />
      </header>

      <div className="flex flex-col gap-6" aria-live="polite">
        <h1 className="text-3xl font-bold tracking-tight">{step.title}</h1>
        {step.picture}
        <p className="text-xl">{step.lay}</p>
        {step.attempt && <p className="text-xl">{step.attempt}</p>}
        {index === 0 && (
          <p className="text-base text-muted-foreground">
            The suits don’t matter. Everyone can scan the cheat sheet and follow
            along.
          </p>
        )}
      </div>

      <footer className="mt-auto flex flex-col gap-2">
        {index === 0 && <CheatSheetCode href={sheetHref} className="h-12" />}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className="h-12"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            Back
          </Button>
          {last ? (
            <Link href={tableHref} className={cn(buttonVariants(), "h-12")}>
              Start playing
            </Link>
          ) : (
            <Button className="h-12" onClick={() => setIndex(index + 1)}>
              Next
            </Button>
          )}
        </div>
      </footer>
    </Screen>
  )
}
