import { useSyncExternalStore } from "react"

export type GameId = "ers" | "dutch"

/** Kept on this phone only, separately for each game. */
export type SavedGame = {
  /** The last house rules used, as a web address query. */
  rules: string
  players: { name: string; wins: number }[]
}

const EMPTY: SavedGame = { rules: "", players: [] }

const listeners = new Set<() => void>()
const cache = new Map<GameId, { text: string | null; value: SavedGame }>()

const storageKey = (game: GameId) => `card-games:${game}`

function parse(text: string | null): SavedGame {
  if (!text) return EMPTY
  try {
    const value = JSON.parse(text) as Partial<SavedGame>
    return {
      rules: typeof value.rules === "string" ? value.rules : "",
      players: Array.isArray(value.players)
        ? value.players.filter(
            (player) =>
              typeof player?.name === "string" && Number.isInteger(player.wins)
          )
        : [],
    }
  } catch {
    return EMPTY
  }
}

function read(game: GameId): SavedGame {
  const cached = cache.get(game)
  let text: string | null
  try {
    text = localStorage.getItem(storageKey(game))
  } catch {
    // Storage can be blocked. The tally then lasts until the page closes.
    return cached?.value ?? EMPTY
  }
  if (cached && cached.text === text) return cached.value
  const value = parse(text)
  cache.set(game, { text, value })
  return value
}

export function saveGame(game: GameId, change: Partial<SavedGame>) {
  const value = { ...read(game), ...change }
  let text: string | null = JSON.stringify(value)
  try {
    localStorage.setItem(storageKey(game), text)
  } catch {
    // Nothing new was stored, so keep matching what is there. See read().
    text = cache.get(game)?.text ?? null
  }
  cache.set(game, { text, value })
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

export const useSavedGame = (game: GameId) =>
  useSyncExternalStore(
    subscribe,
    () => read(game),
    () => EMPTY
  )
