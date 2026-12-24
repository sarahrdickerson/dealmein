"use client"

import { useRules } from "@/components/dutch/use-rules"
import { PracticeRound } from "@/components/game/practice-round"
import { CardPile, CardRow } from "@/components/playing-card"
import { dutchHref, practiceSteps } from "@/lib/games/dutch"

export function DutchPractice() {
  const rules = useRules()
  const steps = practiceSteps(rules).map(({ pile, between, row, ...step }) => ({
    ...step,
    picture: pile ? (
      <CardPile cards={pile} between={between} className="h-44" />
    ) : (
      row && <CardRow cards={row} />
    ),
  }))
  return (
    <PracticeRound
      steps={steps}
      gameHref={dutchHref("", rules)}
      tableHref={dutchHref("/table", rules)}
      sheetHref={dutchHref("/sheet", rules)}
    />
  )
}
