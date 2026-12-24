"use client"

import { PracticeRound } from "@/components/game/practice-round"
import { useRules } from "@/components/ers/use-rules"
import { CardPile, PlayingCard } from "@/components/playing-card"
import { ersHref, practiceSteps } from "@/lib/games/ers"

export function ErsPractice() {
  const rules = useRules()
  const steps = practiceSteps(rules).map(
    ({ cards, between, ...step }, index) => ({
      ...step,
      picture:
        index === 0 ? (
          <div className="flex flex-wrap gap-2">
            {cards.map((face) => (
              <PlayingCard
                key={`${face.rank}-${face.suit}`}
                face={face}
                className="w-14"
              />
            ))}
          </div>
        ) : (
          cards.length > 0 && (
            <CardPile cards={cards} between={between} className="h-44" />
          )
        ),
    })
  )
  return (
    <PracticeRound
      steps={steps}
      gameHref={ersHref("", rules)}
      tableHref={ersHref("/table", rules)}
      sheetHref={ersHref("/sheet", rules)}
    />
  )
}
