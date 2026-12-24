"use client"

import { ArrowRightIcon } from "lucide-react"

import { useRules } from "@/components/ers/use-rules"
import { CardPile, CardStack, PlayingCard } from "@/components/playing-card"
import { Explain, type ExplainStep } from "@/components/game/explain"
import { cards } from "@/lib/games/cards"
import {
  activeSlaps,
  ersHref,
  HIGH_CARDS,
  type ErsRules,
} from "@/lib/games/ers"

function HighCardChances() {
  return (
    <ul className="flex gap-3">
      {HIGH_CARDS.map(({ rank, chances }, index) => (
        <li key={rank} className="flex flex-col items-center gap-2">
          <PlayingCard
            face={{ rank, suit: index % 2 ? "hearts" : "spades" }}
            className="w-16"
          />
          <span className="text-center">
            <span className="block text-3xl font-bold">{chances}</span>
            <span className="text-sm text-muted-foreground">
              {chances === 1 ? "chance" : "chances"}
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
}

function SlapPictures({ rules }: { rules: ErsRules }) {
  const slaps = activeSlaps(rules)
  return (
    <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-4">
      {slaps.map((slap) => (
        <li key={slap.id} className="flex flex-col gap-1">
          <CardPile
            cards={slap.example}
            between={slap.between}
            className={slaps.length <= 2 ? "h-32" : "h-20"}
          />
          <p className="font-semibold">{slap.name}</p>
          <p className="text-sm text-muted-foreground">{slap.description}</p>
        </li>
      ))}
    </ul>
  )
}

function explainSteps(rules: ErsRules): ExplainStep[] {
  const steps: ExplainStep[] = [
    {
      id: "goal",
      title: "Win all the cards",
      text: `We deal out the whole deck, face down. ${
        rules.timeLimit
          ? `Whoever gets every card wins, or whoever has the most after ${rules.timeLimit} minutes.`
          : "Whoever ends up with every card wins."
      }`,
      picture: <CardStack className="h-44" />,
    },
    {
      id: "turn",
      title: "Flip your top card",
      text: "On your turn, flip your top card onto the pile. Don’t peek at it first.",
      picture: (
        <div className="flex items-center gap-4">
          <CardStack className="h-32" />
          <ArrowRightIcon
            aria-hidden
            className="size-8 text-muted-foreground"
          />
          <CardPile
            cards={[
              { rank: "3", suit: "clubs" },
              { rank: "9", suit: "hearts" },
            ]}
            className="h-36 self-center"
          />
        </div>
      ),
    },
    {
      id: "highCards",
      title: "Watch for high cards",
      text: "After one of these, the next player gets that many chances to flip one too. If they can’t, whoever played it takes the pile.",
      picture: <HighCardChances />,
    },
  ]

  if (activeSlaps(rules).length) {
    steps.push(
      {
        id: "slaps",
        title: "Slap the pile",
        text: "When you see one of these, slap the pile, even if it’s not your turn. The first hand down takes it.",
        picture: <SlapPictures rules={rules} />,
      },
      {
        id: "wrongSlap",
        title: "Don’t slap too soon",
        text: `If nothing matches, you put ${cards(rules.penalty)} from your stack under the pile. ${
          rules.slapBackIn
            ? "If you run out of cards, a good slap gets you back in."
            : "If you run out of cards, you’re out."
        }`,
        picture: (
          <CardPile
            cards={[
              { rank: "4", suit: "diamonds" },
              { rank: "9", suit: "clubs" },
            ]}
            className="h-44"
          />
        ),
      }
    )
  }
  return steps
}

export function ErsExplain() {
  const rules = useRules()
  return (
    <Explain
      game="Egyptian Rat Screw"
      steps={explainSteps(rules)}
      gameHref={ersHref("", rules)}
      practiceHref={ersHref("/practice", rules)}
      tableHref={ersHref("/table", rules)}
    />
  )
}
