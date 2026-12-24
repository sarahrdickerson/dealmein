import type { PlayingCardFace, Suit } from "@/lib/games/cards"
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

/** The card itself, drawn 60 by 84 so it can stand alone or sit in a pile. */
function CardFace({ face, faded }: { face: PlayingCardFace; faded?: boolean }) {
  const joker = face.rank === "Joker"
  const color =
    joker || face.suit === "hearts" || face.suit === "diamonds"
      ? "var(--playing-card-red)"
      : "var(--playing-card-black)"

  return (
    <>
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
      <g fill={color} opacity={faded ? 0.45 : 1}>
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
    </>
  )
}

function CardBack() {
  return (
    <>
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
      <rect x="6" y="6" width="48" height="72" rx="4" fill="var(--primary)" />
      <path
        d="M30 24l11 18-11 18-11-18z"
        fill="none"
        stroke="var(--playing-card)"
        strokeWidth="2"
      />
    </>
  )
}

export function PlayingCard({
  face,
  className,
}: {
  face: PlayingCardFace
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 60 84"
      role="img"
      aria-label={cardName(face)}
      className={cn("w-12 shrink-0", className)}
    >
      <CardFace face={face} />
    </svg>
  )
}

const HAND_GAP = 8

/** Cards side by side in front of a player. A null is a face-down card. */
export function CardRow({
  cards,
  className,
}: {
  cards: (PlayingCardFace | null)[]
  className?: string
}) {
  return (
    <svg
      viewBox={`0 0 ${cards.length * (60 + HAND_GAP) - HAND_GAP} 84`}
      role="img"
      aria-label={`In front of a player: ${cards
        .map((face) => (face ? cardName(face) : "a face-down card"))
        .join(", ")}`}
      className={cn("h-24 w-auto max-w-full self-start", className)}
    >
      {cards.map((face, index) => (
        <g key={index} transform={`translate(${index * (60 + HAND_GAP)} 0)`}>
          {face ? <CardFace face={face} /> : <CardBack />}
        </g>
      ))}
    </svg>
  )
}

const STEP_X = 27
const STEP_Y = 7
const MARGIN = 5
const TILTS = [-4, 3, -2, 4]

/**
 * Cards played on top of each other, first card at the bottom. Each one is
 * shifted just enough to leave the rank below it readable. Cards that only
 * separate the matching ones are faded.
 *
 * Size it by height, so cards are the same size in every pile.
 */
export function CardPile({
  cards,
  between = [],
  className,
}: {
  cards: PlayingCardFace[]
  between?: number[]
  className?: string
}) {
  const width = 60 + STEP_X * (cards.length - 1) + MARGIN * 2
  // Room for four cards, whatever the pile holds, keeps the scale the same.
  const height = 84 + STEP_Y * 3 + MARGIN * 2
  const top = MARGIN + (STEP_Y * (4 - cards.length)) / 2
  const names = cards.map(cardName)

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={
        names.length === 1
          ? names[0]
          : `A pile, from bottom to top: ${names.join(", ")}`
      }
      className={cn("h-24 w-auto max-w-full self-start", className)}
    >
      {cards.map((face, index) => (
        <g
          key={`${face.rank}-${face.suit}`}
          transform={`translate(${MARGIN + index * STEP_X} ${top + index * STEP_Y}) rotate(${TILTS[index % TILTS.length]} 30 42)`}
        >
          <CardFace face={face} faded={between.includes(index)} />
        </g>
      ))}
    </svg>
  )
}

/** A face-down stack, such as a player's own cards or the draw pile. */
export function CardStack({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 96"
      role="img"
      aria-label="A stack of face-down cards"
      className={cn("h-24 w-auto max-w-full", className)}
    >
      {[0, 1, 2, 3].map((layer) => (
        <g key={layer} transform={`translate(${layer * 4} ${12 - layer * 4})`}>
          <CardBack />
        </g>
      ))}
    </svg>
  )
}
