export type Rank =
  | "A"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "10"
  | "J"
  | "Q"
  | "K"
  | "Joker"

export type Suit = "spades" | "hearts" | "diamonds" | "clubs"

export type PlayingCardFace = { rank: Rank; suit: Suit }

export const card = (rank: Rank, suit: Suit): PlayingCardFace => ({
  rank,
  suit,
})

export const cards = (count: number) =>
  count === 1 ? "1 card" : `${count} cards`

const RANK_ORDER: Rank[] = [
  "A",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
  "Joker",
]

/** The fewest cards that cover a practice round, since steps reuse them. */
export function cardsToPull(used: PlayingCardFace[]): PlayingCardFace[] {
  const pulled = new Map<string, PlayingCardFace>()
  for (const face of used) pulled.set(`${face.rank}-${face.suit}`, face)
  return [...pulled.values()].sort(
    (a, b) => RANK_ORDER.indexOf(a.rank) - RANK_ORDER.indexOf(b.rank)
  )
}
