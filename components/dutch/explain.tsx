"use client"

import { ArrowRightIcon } from "lucide-react"

import { CardValues, Powers } from "@/components/dutch/rule-pieces"
import { useRules } from "@/components/dutch/use-rules"
import { Explain, type ExplainStep } from "@/components/game/explain"
import { CardPile, CardRow, CardStack } from "@/components/playing-card"
import { cards } from "@/lib/games/cards"
import {
  dutchHref,
  howToCall,
  MATCH_EXAMPLE,
  type DutchRules,
} from "@/lib/games/dutch"

const explainSteps = (rules: DutchRules): ExplainStep[] => [
  {
    id: "goal",
    title: "Get the lowest total",
    text: "Everyone gets four cards, face down. At the end we add up our points, and the lowest total wins.",
    picture: (
      <div className="w-full">
        <CardValues rules={rules} large />
      </div>
    ),
  },
  {
    id: "look",
    title: "Look at two cards",
    text: "Before we start, look at any two of your cards and put them back face down. Remember what they are and where they are.",
    picture: (
      <CardRow
        cards={[
          { rank: "3", suit: "clubs" },
          { rank: "9", suit: "hearts" },
          null,
          null,
        ]}
        className="self-center"
      />
    ),
  },
  {
    id: "turn",
    title: "Draw, then swap or discard",
    text: `On your turn, draw the top card${
      rules.drawDiscard ? " or take the last discard" : ""
    }. Swap it for one of yours, or don’t keep it. Either way, one card goes face up on top of the discard pile.`,
    picture: (
      <div className="flex items-center gap-4">
        <CardStack className="h-32" />
        <ArrowRightIcon aria-hidden className="size-8 text-muted-foreground" />
        <CardPile
          cards={[
            { rank: "5", suit: "clubs" },
            { rank: "9", suit: "hearts" },
          ]}
          className="h-36 self-center"
        />
      </div>
    ),
  },
  {
    id: "powers",
    title: "Use the special cards",
    text: "When you discard one of these on your turn, you get to do what it says.",
    picture: <Powers large />,
  },
  {
    id: "match",
    title: "Match to lose a card",
    text: `If someone puts down a card you think you have too, put yours on top, even if it’s not your turn. If you’re wrong, take it back and add ${cards(rules.penalty)} from the draw pile.`,
    picture: <CardPile cards={MATCH_EXAMPLE} className="h-44 self-center" />,
  },
  {
    id: "call",
    title: "Call Dutch",
    text: `Think you have the lowest total? ${howToCall(rules)} Everyone else gets one more turn, then we all turn over our cards.`,
    picture: <CardRow cards={[null, null, null]} className="self-center" />,
  },
]

export function DutchExplain() {
  const rules = useRules()
  return (
    <Explain
      game="Dutch"
      steps={explainSteps(rules)}
      gameHref={dutchHref("", rules)}
      practiceHref={dutchHref("/practice", rules)}
      tableHref={dutchHref("/table", rules)}
    />
  )
}
