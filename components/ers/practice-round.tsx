"use client"

import { XIcon } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { CheatSheetCode } from "@/components/ers/cheat-sheet-code"
import { Screen } from "@/components/ers/rule-pieces"
import { useRules } from "@/components/ers/use-rules"
import { CardRow, PlayingCard } from "@/components/playing-card"
import { Button, buttonVariants } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useWakeLock } from "@/hooks/use-wake-lock"
import { ersHref, practiceSteps } from "@/lib/games/ers"
import { cn } from "@/lib/utils"

export function PracticeRound() {
  const rules = useRules()
  const steps = practiceSteps(rules)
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
            href={ersHref("", rules)}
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
        {index === 0 ? (
          <div className="flex flex-wrap gap-2">
            {step.cards.map((face) => (
              <PlayingCard
                key={`${face.rank}-${face.suit}`}
                face={face}
                className="w-14"
              />
            ))}
          </div>
        ) : (
          step.cards.length > 0 && (
            <CardRow
              cards={step.cards}
              between={step.between}
              cardClassName="w-20"
            />
          )
        )}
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
        {index === 0 && <CheatSheetCode rules={rules} className="h-12" />}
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
            <Link
              href={ersHref("/table", rules)}
              className={cn(buttonVariants(), "h-12")}
            >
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
