/**
 * Egyptian Rat Screw: the standard rules, the options a group can change, and
 * everything on screen that depends on those options.
 */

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

export type SlapId =
  | "doubles"
  | "sandwich"
  | "topBottom"
  | "marriage"
  | "tens"
  | "run"
  | "sixNine"
  | "jokers"

export type ErsRules = Record<SlapId, boolean> & {
  /** Cards put under the pile after a wrong slap. */
  penalty: number
  /** Whether players with no cards can slap to rejoin. */
  slapBackIn: boolean
  /** Agreed length in minutes, or 0 for no limit. The app never runs a timer. */
  timeLimit: number
}

export type Slap = {
  id: SlapId
  name: string
  description: string
  /** Cards in the order they are laid. This is also the practice example. */
  example: PlayingCardFace[]
  /** Positions in `example` of cards that are only there to separate the others. */
  between?: number[]
}

const card = (rank: Rank, suit: Suit): PlayingCardFace => ({ rank, suit })

export const SLAPS: Slap[] = [
  {
    id: "doubles",
    name: "Doubles",
    description: "Two of the same rank, one right on top of the other",
    example: [card("7", "spades"), card("7", "hearts")],
  },
  {
    id: "sandwich",
    name: "Sandwich",
    description: "Two of the same rank with one card between",
    example: [card("7", "spades"), card("4", "diamonds"), card("7", "hearts")],
    between: [1],
  },
  {
    id: "topBottom",
    name: "Top and bottom",
    description: "The new card matches the first card in the pile",
    example: [
      card("7", "spades"),
      card("4", "diamonds"),
      card("2", "clubs"),
      card("7", "hearts"),
    ],
    between: [1, 2],
  },
  {
    id: "marriage",
    name: "Marriage",
    description: "A King on a Queen, or a Queen on a King",
    example: [card("Q", "hearts"), card("K", "spades")],
  },
  {
    id: "tens",
    name: "Tens",
    description: "Two cards in a row that add up to 10, counting Aces as 1",
    example: [card("6", "clubs"), card("4", "diamonds")],
  },
  {
    id: "run",
    name: "Four in a row",
    description: "Four cards in order, up or down",
    example: [
      card("4", "diamonds"),
      card("5", "spades"),
      card("6", "clubs"),
      card("7", "hearts"),
    ],
  },
  {
    id: "sixNine",
    name: "Six and nine",
    description: "A 6 on a 9, or a 9 on a 6",
    example: [card("6", "clubs"), card("9", "diamonds")],
  },
  {
    id: "jokers",
    name: "Jokers",
    description: "Any Joker, once they’re added to the deck",
    example: [card("Joker", "hearts")],
  },
]

export const HIGH_CARDS: { rank: Rank; name: string; chances: number }[] = [
  { rank: "J", name: "Jack", chances: 1 },
  { rank: "Q", name: "Queen", chances: 2 },
  { rank: "K", name: "King", chances: 3 },
  { rank: "A", name: "Ace", chances: 4 },
]

export const PENALTY_CHOICES = [1, 2, 3]
export const TIME_LIMIT_CHOICES = [0, 10, 20, 30]

export const STANDARD_RULES: ErsRules = {
  doubles: true,
  sandwich: true,
  topBottom: false,
  marriage: false,
  tens: false,
  run: false,
  sixNine: false,
  jokers: false,
  penalty: 1,
  slapBackIn: true,
  timeLimit: 0,
}

export const activeSlaps = (rules: ErsRules) =>
  SLAPS.filter((slap) => rules[slap.id])

export const cards = (count: number) =>
  count === 1 ? "1 card" : `${count} cards`

/* Rules travel in the web address, and only what differs from standard is
   written, so the plain address always means the standard game. */

export function rulesToQuery(rules: ErsRules): string {
  const params = new URLSearchParams()
  for (const key of Object.keys(STANDARD_RULES) as (keyof ErsRules)[]) {
    if (rules[key] !== STANDARD_RULES[key])
      params.set(key, String(Number(rules[key])))
  }
  return params.toString()
}

export function rulesFromQuery(query: string | URLSearchParams): ErsRules {
  const params = new URLSearchParams(query)
  const flag = (key: SlapId | "slapBackIn") => {
    const value = params.get(key)
    return value === "1" ? true : value === "0" ? false : STANDARD_RULES[key]
  }
  const choice = (key: "penalty" | "timeLimit", allowed: number[]) => {
    const value = params.get(key)
    return value !== null && allowed.map(String).includes(value)
      ? Number(value)
      : STANDARD_RULES[key]
  }
  return {
    doubles: flag("doubles"),
    sandwich: flag("sandwich"),
    topBottom: flag("topBottom"),
    marriage: flag("marriage"),
    tens: flag("tens"),
    run: flag("run"),
    sixNine: flag("sixNine"),
    jokers: flag("jokers"),
    slapBackIn: flag("slapBackIn"),
    penalty: choice("penalty", PENALTY_CHOICES),
    timeLimit: choice("timeLimit", TIME_LIMIT_CHOICES),
  }
}

export function ersHref(
  path: "" | "/table" | "/explain" | "/practice" | "/sheet",
  rules: ErsRules
) {
  const query = rulesToQuery(rules)
  return `/games/ers${path}${query ? `?${query}` : ""}`
}

export type PracticeStep = {
  id: string
  title: string
  /** What the person leading does with the cards. */
  lay: string
  /** What everyone else tries. */
  attempt?: string
  cards: PlayingCardFace[]
  between?: number[]
}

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

/** The fewest cards that cover every step, since cards are reused between them. */
export function cardsToPull(steps: PracticeStep[]): PlayingCardFace[] {
  const pulled = new Map<string, PlayingCardFace>()
  for (const face of steps.flatMap((step) => step.cards)) {
    pulled.set(`${face.rank}-${face.suit}`, face)
  }
  return [...pulled.values()].sort(
    (a, b) => RANK_ORDER.indexOf(a.rank) - RANK_ORDER.indexOf(b.rank)
  )
}

export function practiceSteps(rules: ErsRules): PracticeStep[] {
  const slaps = activeSlaps(rules).map<PracticeStep>((slap, index) => ({
    id: slap.id,
    title: slap.name,
    lay: `${index === 0 ? "Lay" : "Clear the pile, then lay"} ${
      slap.example.length === 1
        ? "this card face up in the middle."
        : "these face up in one pile, each on top of the last."
    }`,
    attempt:
      index === 0
        ? "Everyone slaps the pile. The first hand down would win every card in it."
        : `Everyone slaps again. What counts here: ${slap.description[0].toLowerCase()}${slap.description.slice(1)}.`,
    cards: slap.example,
    between: slap.between,
  }))

  const tries: PracticeStep[] = [
    ...slaps,
    {
      id: "highCard",
      title: "High card",
      lay: "Clear the pile, then lay the Queen.",
      attempt:
        "The next player has two chances to flip a Jack, Queen, King or Ace. If they do, the player after them is challenged. If they don’t, whoever laid the Queen takes the pile.",
      cards: [card("Q", "hearts")],
    },
    {
      id: "wrongSlap",
      title: "Wrong slap",
      lay: "Clear the pile, then lay the 4 by itself.",
      attempt: `Someone slaps it on purpose. It doesn’t count, so they put ${cards(rules.penalty)} from their own stack under the pile.`,
      cards: [card("4", "diamonds")],
    },
  ]

  return [
    {
      id: "setUp",
      title: "Set up",
      lay: `${rules.jokers ? "Add the Jokers to the deck, then take" : "Take"} out these cards and keep them by you. Deal everyone five practice cards, face down, from the rest.`,
      attempt: "Nobody looks at their cards, in practice or in the real game.",
      cards: cardsToPull(tries),
    },
    ...tries,
    {
      id: "play",
      title: "Play for real",
      lay: "Gather every card, shuffle, and deal out the whole deck.",
      attempt: "The player to the dealer’s left starts.",
      cards: [],
    },
  ]
}

export type Question = {
  id: string
  question: string
  answer: string
  /** Set only when the group’s rules give a different answer. */
  standardAnswer?: string
  /** True where groups commonly disagree and there is no setting for it. */
  varies?: boolean
}

type QuestionSource = {
  id: string
  question: string
  answer: string | ((rules: ErsRules) => string)
  varies?: boolean
}

const QUESTIONS: QuestionSource[] = [
  {
    id: "which-slaps",
    question: "Which slaps count?",
    answer: (rules) => {
      const names = activeSlaps(rules).map((slap) => slap.name)
      return names.length
        ? `${names.join(", ")}.`
        : "None, so only high cards win piles."
    },
  },
  {
    id: "slap-winner",
    question: "Who gets the pile after a slap?",
    answer:
      "The first hand down on a slap that counts. They add the pile to the bottom of their stack and start the next one.",
  },
  {
    id: "tie",
    question: "What if two people slap at the same time?",
    answer:
      "Whoever’s hand is at the bottom, touching the cards, wins the pile.",
  },
  {
    id: "wrong-slap",
    question: "What happens after a wrong slap?",
    answer: (rules) =>
      `Put ${cards(rules.penalty)} from the top of your stack under the pile, without looking.`,
  },
  {
    id: "penalty-empty",
    question: "What if I slap wrong and have no cards left?",
    answer:
      "You have nothing to pay, so you can’t slap again until the next pile starts.",
    varies: true,
  },
  {
    id: "no-cards",
    question: "Am I out if I run out of cards?",
    answer: (rules) =>
      rules.slapBackIn
        ? "Not yet. You can still slap, and winning a pile puts you back in."
        : "Yes. Once your cards are gone, you can’t slap back in.",
  },
  {
    id: "high-cards",
    question: "How many chances do I get after a high card?",
    answer:
      "One after a Jack, two after a Queen, three after a King and four after an Ace.",
  },
  {
    id: "answer-high-card",
    question: "What if I flip a high card during a challenge?",
    answer:
      "You stop there, and the next player is challenged by your card, with the number of chances it gives.",
  },
  {
    id: "fail-challenge",
    question: "What if nobody flips a high card in time?",
    answer:
      "Whoever played the last high card takes the pile and starts the next one.",
  },
  {
    id: "slap-during-challenge",
    question: "Can I slap during a high card challenge?",
    answer: "Yes. A slap that counts beats the challenge and wins the pile.",
  },
  {
    id: "penalty-bottom",
    question: "Do penalty cards count as part of a slap?",
    answer:
      "No. Only cards played face up on top count, in the order they were played.",
    varies: true,
  },
  {
    id: "flip",
    question: "Which way should I flip my card?",
    answer: "Away from you, so you don’t see it before everyone else.",
  },
  {
    id: "look",
    question: "Can I look at my cards?",
    answer: "No. Keep your stack face down, and don’t rearrange it.",
  },
  {
    id: "win",
    question: "How does someone win?",
    answer: (rules) =>
      rules.timeLimit
        ? `By holding every card, or the most cards after ${rules.timeLimit} minutes.`
        : "By holding every card in the deck.",
  },
]

export function questions(rules: ErsRules): Question[] {
  return QUESTIONS.map(({ answer, ...rest }) => {
    if (typeof answer === "string") return { ...rest, answer }
    const ours = answer(rules)
    const standard = answer(STANDARD_RULES)
    return {
      ...rest,
      answer: ours,
      standardAnswer: ours === standard ? undefined : standard,
    }
  })
}
