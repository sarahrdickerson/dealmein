/**
 * Dutch: our own way of playing as the starting rules, the options a group can
 * change, and everything on screen that depends on those options.
 */

import { card, cards, cardsToPull, type PlayingCardFace } from "./cards"
import { resolveQuestions, type QuestionSource } from "./questions"
import { readRules, writeRules } from "./rules-query"

export type DutchRules = {
  /** Cards drawn after putting down a card that doesn't match. */
  penalty: number
  /** Whether you take your turn and then call, or call instead of your turn. */
  callAfterTurn: boolean
  /** Whether you can take the top discard instead of drawing. */
  drawDiscard: boolean
  /** Whether red Kings count 0 and only black Kings count 13. */
  redKings: boolean
}

export const PENALTY_CHOICES = [1, 2]

export const STARTING_RULES: DutchRules = {
  penalty: 1,
  callAfterTurn: false,
  drawDiscard: false,
  redKings: false,
}

export const rulesToQuery = (rules: DutchRules) =>
  writeRules(rules, STARTING_RULES)

export const rulesFromQuery = (query: string) =>
  readRules(query, STARTING_RULES, { penalty: PENALTY_CHOICES })

export function dutchHref(
  path: "" | "/table" | "/explain" | "/practice" | "/sheet",
  rules: DutchRules
) {
  const query = rulesToQuery(rules)
  return `/games/dutch${path}${query ? `?${query}` : ""}`
}

export type Power = {
  name: string
  face: PlayingCardFace
  short: string
  description: string
}

export const POWERS: Power[] = [
  {
    name: "Jack",
    face: card("J", "clubs"),
    short: "Give a card",
    description: "Add a card from the draw pile to any other player’s cards",
  },
  {
    name: "Queen",
    face: card("Q", "hearts"),
    short: "Swap",
    description: "Swap one of your cards with any player’s, without looking",
  },
  {
    name: "King",
    face: card("K", "spades"),
    short: "Look",
    description: "Look at one of your own cards or one of someone else’s",
  },
]

export const cardValues = (
  rules: DutchRules
): { label: string; points: string }[] => [
  { label: "Ace", points: "−1" },
  { label: rules.redKings ? "10, red King" : "10", points: "0" },
  { label: "2 to 9", points: "2–9" },
  { label: "Jack", points: "11" },
  { label: "Queen", points: "12" },
  { label: rules.redKings ? "Black King" : "King", points: "13" },
]

export const howToCall = (rules: DutchRules) =>
  rules.callAfterTurn
    ? "Take your turn, then say “Dutch”."
    : "Say “Dutch” at the start of your turn, instead of drawing."

/** A finished hand to count together: −1 + 0 + 3 + 12. */
export const EXAMPLE_HAND = [
  card("A", "spades"),
  card("10", "diamonds"),
  card("3", "clubs"),
  card("Q", "hearts"),
]

export const MATCH_EXAMPLE = [card("7", "spades"), card("7", "hearts")]

export type DutchStep = {
  id: string
  title: string
  /** What the person leading does with the cards. */
  lay: string
  /** What everyone else tries. */
  attempt?: string
  /** The discard pile, oldest card first. */
  pile?: PlayingCardFace[]
  /** Positions in `pile` of cards left over from earlier steps. */
  between?: number[]
  /** Cards in front of one player. A null is face down. */
  row?: (PlayingCardFace | null)[]
}

const FACE_DOWN = [null, null, null, null]

export function practiceSteps(rules: DutchRules): DutchStep[] {
  const sevenMatched = MATCH_EXAMPLE[1]
  const four = card("4", "diamonds")
  const [jack, queen, king] = POWERS.map((power) => power.face)

  return [
    {
      id: "setUp",
      title: "Set up",
      lay: "Take out these cards and keep them by you. Shuffle the rest and deal everyone four cards, face down in front of them.",
      attempt:
        "Put the other cards face down in the middle as the draw pile. Nobody looks yet.",
      row: cardsToPull([...MATCH_EXAMPLE, four, jack, queen, king]),
    },
    {
      id: "look",
      title: "Look at two",
      lay: "Everyone looks at any two of their own cards, then puts them back face down in the same place.",
      attempt:
        "Remember them. You can’t look again unless a King lets you, and you want the lowest total at the end.",
      row: [card("3", "clubs"), card("9", "hearts"), null, null],
    },
    {
      id: "turn",
      title: "Take a turn",
      lay: `Draw the top card${
        rules.drawDiscard ? ", or take the last discard," : ""
      } and look at it without showing anyone.`,
      attempt:
        "Swap it for one of your cards and put the old one face up on the discard pile, or discard the card you drew. Everyone takes one turn, skipping any special cards for now.",
      row: FACE_DOWN,
    },
    {
      id: "match",
      title: "Match a discard",
      lay: "Give one player the 7 of hearts to add face down to their cards. Then lay the 7 of spades on the discard pile.",
      attempt:
        "They put their 7 on top of it, even though it isn’t their turn. That’s one less card to count at the end.",
      pile: MATCH_EXAMPLE,
    },
    {
      id: "wrongMatch",
      title: "Wrong match",
      lay: "Lay the 4 on the discard pile.",
      attempt: `Someone puts down a card that isn’t a 4, on purpose. They take it back and add ${cards(rules.penalty)} from the draw pile, face down.`,
      pile: [...MATCH_EXAMPLE, four],
      between: [0, 1],
    },
    {
      id: "king",
      title: "King: look",
      lay: "Lay the King on the discard pile and pick a player.",
      attempt:
        "They look at one of their own cards or one of someone else’s, then put it back face down.",
      pile: [sevenMatched, four, king],
      between: [0, 1],
    },
    {
      id: "queen",
      title: "Queen: swap",
      lay: "Lay the Queen on the discard pile and pick a player.",
      attempt:
        "They swap one of their cards with one of anyone else’s. Nobody looks at either card.",
      pile: [four, king, queen],
      between: [0, 1],
    },
    {
      id: "jack",
      title: "Jack: give a card",
      lay: "Lay the Jack on the discard pile and pick a player.",
      attempt:
        "They take the top card of the draw pile and add it, face down, to anyone else’s cards.",
      pile: [king, queen, jack],
      between: [0, 1],
    },
    {
      id: "call",
      title: "Call Dutch",
      lay: `When you think you have the lowest total, end the round. ${howToCall(rules)}`,
      attempt:
        "Everyone else gets one more turn, until it comes back around to the person who called.",
      row: FACE_DOWN,
    },
    {
      id: "count",
      title: "Count up",
      lay: "Everyone turns over their cards and adds them up. The lowest total wins.",
      attempt: `This hand is −1 + 0 + 3 + 12, so 14 points. Jacks are 11, Queens are 12 and ${
        rules.redKings
          ? "black Kings are 13, but red Kings are 0."
          : "Kings are 13."
      }`,
      row: EXAMPLE_HAND,
    },
    {
      id: "play",
      title: "Play for real",
      lay: "Gather every card, shuffle, and deal everyone four new cards.",
      attempt:
        "Everyone looks at two, then the player to the dealer’s left starts.",
    },
  ]
}

const QUESTIONS: QuestionSource<DutchRules>[] = [
  {
    id: "special-cards",
    question: "What do the special cards do?",
    answer: POWERS.map(
      ({ name, description }) => `${name}: ${description}.`
    ).join(" "),
  },
  {
    id: "values",
    question: "What is each card worth?",
    answer: (rules) =>
      `Aces are −1 and 10s are 0. Jacks are 11, Queens are 12 and ${
        rules.redKings
          ? "black Kings are 13, but red Kings are 0"
          : "Kings are 13"
      }. Everything else is worth its number.`,
  },
  {
    id: "power-when",
    question: "When does a special card work?",
    answer:
      "When you discard it on your turn, whether you just drew it or swapped it out.",
    varies: true,
  },
  {
    id: "power-match",
    question: "Does a special card work if I put it down as a match?",
    answer: "No. It only works when you discard it on your own turn.",
    varies: true,
  },
  {
    id: "jack-source",
    question: "Where does the Jack’s card come from?",
    answer:
      "The top of the draw pile. It goes face down with the other player’s cards, and nobody looks at it.",
    varies: true,
  },
  {
    id: "queen-look",
    question: "Can I look at the cards when I swap with a Queen?",
    answer: "No. Both cards stay face down.",
    varies: true,
  },
  {
    id: "discard-pile",
    question: "Can I draw from the discard pile?",
    answer: (rules) =>
      rules.drawDiscard
        ? "Yes. You can take the last discard, but you have to swap it for one of your cards."
        : "No. You can only draw from the top of the draw pile.",
  },
  {
    id: "match-when",
    question: "When can I match a discard?",
    answer:
      "Any time someone puts down a card, even when it isn’t your turn. Put your card with the same number or letter on top of it.",
  },
  {
    id: "match-tie",
    question: "What if two people match at the same time?",
    answer: "The first card down counts. The other player takes theirs back.",
    varies: true,
  },
  {
    id: "wrong-match",
    question: "What happens if my match is wrong?",
    answer: (rules) =>
      `Take your card back and add ${cards(rules.penalty)} from the draw pile, face down.`,
  },
  {
    id: "penalty-look",
    question: "Can I look at a penalty card?",
    answer: "No. It goes face down with your other cards.",
    varies: true,
  },
  {
    id: "call-when",
    question: "When can I call Dutch?",
    answer: (rules) => howToCall(rules),
  },
  {
    id: "last-turn",
    question: "What happens after someone calls Dutch?",
    answer:
      "Everyone else gets one more turn, until it comes back around to the person who called. Then everyone turns over their cards.",
  },
  {
    id: "wrong-call",
    question: "What if the person who called doesn’t have the lowest total?",
    answer: "They don’t win. Whoever has the lowest total does.",
    varies: true,
  },
  {
    id: "tie",
    question: "What if two players tie for the lowest total?",
    answer:
      "If one of them called Dutch, the other player wins. If neither did, they share the win.",
    varies: true,
  },
  {
    id: "no-cards",
    question: "What if I get rid of all my cards?",
    answer:
      "You have 0 points. It counts as calling Dutch, so everyone else gets one more turn.",
    varies: true,
  },
  {
    id: "draw-pile-empty",
    question: "What if the draw pile runs out?",
    answer:
      "Leave the last discard where it is, and shuffle the rest of the discards into a new draw pile.",
    varies: true,
  },
  {
    id: "look-again",
    question: "Can I look at my cards again?",
    answer: "Not after the first look, unless you use a King.",
  },
]

export const questions = (rules: DutchRules) =>
  resolveQuestions(QUESTIONS, rules, STARTING_RULES)
