import type { PlayingCardFace, Suit } from "@/lib/games/ers"
import { cn } from "@/lib/utils"

const SUIT_PATHS: Record<Suit, string> = {
  hearts:
    "M12 21C5 15.5 2 12 2 8.2A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 10 2.2C22 12 19 15.5 12 21z",
  diamonds: "M12 2l7.5 10L12 22 4.5 12z",
  spades:
    "M12 2C7.5 7 3 10 3 14a4.5 4.5 0 0 0 8 2.8L9.5 22h5L13 16.8A4.5 4.5 0 0 0 21 14c0-4-4.5-7-9-12z",
  clubs:
    "M12 2a4.5 4.5 0 0 1 3.9 6.800A4.5 4.5 0 1 1 13 15.500L14.5 22h-5L11 15.500A4.5 4.5 0 1 1 8.1 8.8 4.5 4.5 0 0 1 12 2z",
}

const STAR_PATH =
  "M12 2l3 6.6 7.2.8-5.4 4.8 1.5 7.100L12 17.700l-6.3 3.6 1.5-7.100L1.8 9.4 9 8.600z"

export function cardName({ rank, suit }: PlayingCardFace) {
  const names: Record<string, string> = {
    A: "Ace",
    J: "Jack",
    Q: "Queen",
    K: "King",
  }
  return rank === "Joker" ? "Joker" : `${names[rank] ?? rank} of ${suit}`
}

export function PlayingCard({
  face,
  className,
}: {
  face: PlayingCardFace
  className?: string
}) {
  const joker = face.rank === "Joker"
  const color =
    joker || face.suit === "hearts" || face.suit === "diamonds"
      ? "var(--playing-card-red)"
      : "var(--playing-card-black)"

  return (
    <svg
      viewBox="0 0 60 84"
      role="img"
      aria-label={cardName(face)}
      className={cn("w-12 min-w-0", className)}
    >
      <rect
        x="0.75"
        y="0.75"
        width="58.5"
        height="82.5"
        rx="7"
        fill="var(--playing-card)"
        stroke="var(--playing-card-edge)"
        strokeWidth="1.5"
      />
      <g fill={color}>
        <text
          x={joker ? 30 : 7}
          y={joker ? 24 : 30}
          textAnchor={joker ? "middle" : "start"}
          fontSize={joker ? 15 : 28}
          fontWeight="700"
          letterSpacing={face.rank === "10" ? -2 : 0}
        >
          {face.rank}
        </text>
        <path
          d={joker ? STAR_PATH : SUIT_PATHS[face.suit]}
          transform={
            joker
              ? "translate(13.2 34) scale(1.4)"
              : "translate(20 42) scale(1.4)"
          }
        />
      </g>
    </svg>
  )
}

/** Cards in the order they were laid. Cards that only sit between are lowered. */
export function CardRow({
  cards,
  between = [],
  className,
  cardClassName,
}: {
  cards: PlayingCardFace[]
  between?: number[]
  className?: string
  cardClassName?: string
}) {
  return (
    <div
      className={cn("flex gap-0.5", between.length > 0 && "pb-2", className)}
    >
      {cards.map((face, index) => (
        <PlayingCard
          key={`${face.rank}-${face.suit}`}
          face={face}
          className={cn(
            between.includes(index) && "translate-y-2 opacity-60",
            cardClassName
          )}
        />
      ))}
    </div>
  )
}
