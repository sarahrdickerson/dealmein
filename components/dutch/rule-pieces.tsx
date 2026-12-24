import { CardPile, PlayingCard } from "@/components/playing-card"
import { SettleIt } from "@/components/game/settle-it"
import { cards } from "@/lib/games/cards"
import {
  cardValues,
  howToCall,
  MATCH_EXAMPLE,
  POWERS,
  questions,
  type DutchRules,
} from "@/lib/games/dutch"
import { cn } from "@/lib/utils"

export function Powers({ large }: { large?: boolean }) {
  return (
    <ul className="flex flex-col gap-3">
      {POWERS.map(({ name, face, short, description }) => (
        <li key={name} className="flex items-center gap-4">
          <PlayingCard face={face} className={large ? "w-14" : "w-12"} />
          <div>
            <p className={cn("font-semibold", large ? "text-xl" : "text-base")}>
              {short}
            </p>
            <p
              className={cn(
                "text-muted-foreground",
                large ? "text-base" : "text-sm"
              )}
            >
              {description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Match({
  rules,
  large,
}: {
  rules: DutchRules
  large?: boolean
}) {
  return (
    <div className="flex items-center gap-4">
      <CardPile
        cards={MATCH_EXAMPLE}
        className={cn("shrink-0 self-center", large ? "h-28" : "h-24")}
      />
      <div className={cn("flex flex-col gap-1", large && "text-lg")}>
        <p>Got the same card? Put it on top, even when it’s not your turn.</p>
        <p className="text-sm text-muted-foreground">
          Wrong? Take it back and add {cards(rules.penalty)} from the draw pile.
        </p>
      </div>
    </div>
  )
}

export function CardValues({
  rules,
  large,
}: {
  rules: DutchRules
  large?: boolean
}) {
  return (
    <dl className="grid grid-cols-3 gap-2 text-center">
      {cardValues(rules).map(({ label, points }) => (
        <div key={label} className="flex flex-col rounded-2xl bg-muted py-2">
          <dt className={large ? "text-base" : "text-sm"}>{label}</dt>
          <dd
            className={cn(
              "font-bold tabular-nums",
              large ? "text-3xl" : "text-2xl"
            )}
          >
            {points}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function Ending({
  rules,
  large,
}: {
  rules: DutchRules
  large?: boolean
}) {
  return (
    <p className={large ? "text-lg" : "text-base"}>
      {howToCall(rules)} Everyone else gets one more turn, then the lowest total
      wins. If the person who called ties for lowest, the other player wins.
    </p>
  )
}

export function DutchSettleIt({ rules }: { rules: DutchRules }) {
  return (
    <SettleIt
      questions={questions(rules)}
      placeholder="Try “tie” or “no cards”"
      standardLabel="Before your changes"
    />
  )
}
