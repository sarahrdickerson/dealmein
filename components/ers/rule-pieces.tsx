import { CardPile } from "@/components/playing-card"
import { activeSlaps, cards, HIGH_CARDS, type ErsRules } from "@/lib/games/ers"
import { cn } from "@/lib/utils"

export function SlapGrid({
  rules,
  large,
}: {
  rules: ErsRules
  large?: boolean
}) {
  const slaps = activeSlaps(rules)
  if (!slaps.length) {
    return (
      <p className="text-muted-foreground">
        No slaps. Only high cards win piles.
      </p>
    )
  }
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        Pictures show the pile, newest card on top.
      </p>
      <ul
        className={cn(
          "grid gap-x-4 gap-y-6 landscape:sm:grid-cols-3",
          slaps.length === 3 ? "grid-cols-3" : "grid-cols-2"
        )}
      >
        {slaps.map((slap) => (
          <li key={slap.id} className="flex flex-col gap-2">
            <CardPile
              cards={slap.example}
              between={slap.between}
              className={large && slaps.length <= 2 ? "h-28" : "h-24"}
            />
            <div>
              <p
                className={cn("font-semibold", large ? "text-lg" : "text-base")}
              >
                {slap.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {slap.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function HighCards({ large }: { large?: boolean }) {
  return (
    <dl className="grid grid-cols-4 gap-2 text-center">
      {HIGH_CARDS.map(({ name, chances }) => (
        <div key={name} className="flex flex-col rounded-2xl bg-muted py-3">
          <dt className={cn(large ? "text-base" : "text-sm")}>{name}</dt>
          <dd
            className={cn(
              "font-bold tabular-nums",
              large ? "text-4xl" : "text-2xl"
            )}
          >
            {chances}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function OtherRules({
  rules,
  large,
}: {
  rules: ErsRules
  large?: boolean
}) {
  const items = [
    { term: "Wrong slap", value: `${cards(rules.penalty)} under the pile` },
    {
      term: "Out of cards",
      value: rules.slapBackIn ? "Slap to get back in" : "You’re out",
    },
    ...(rules.timeLimit
      ? [
          {
            term: "Time limit",
            value: `Most cards after ${rules.timeLimit} min wins`,
          },
        ]
      : []),
  ]
  return (
    <dl className={cn("flex flex-col gap-2", large ? "text-lg" : "text-base")}>
      {items.map(({ term, value }) => (
        <div key={term} className="flex flex-wrap justify-between gap-x-4">
          <dt className="text-muted-foreground">{term}</dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export function Screen({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <main
      className={cn(
        "mx-auto flex min-h-svh w-full max-w-xl flex-col gap-8 px-5 pt-5 pb-8",
        className
      )}
    >
      {children}
    </main>
  )
}
