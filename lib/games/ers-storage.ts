import { useSyncExternalStore } from "react"

/** Kept on this phone only. */
export type SavedErs = {
  /** The last house rules used, as a web address query. */
  rules: string
  players: { name: string; wins: number }[]
}

const KEY = "card-games:ers"
const EMPTY: SavedErs = { rules: "", players: [] }

const listeners = new Set<() => void>()
let cachedText: string | null = null
let cached = EMPTY

function parse(text: string | null): SavedErs {
  if (!text) return EMPTY
  try {
    const value = JSON.parse(text) as Partial<SavedErs>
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

function read(): SavedErs {
  let text: string | null
  try {
    text = localStorage.getItem(KEY)
  } catch {
    // Storage can be blocked. The tally then lasts until the page closes.
    return cached
  }
  if (text !== cachedText) {
    cachedText = text
    cached = parse(text)
  }
  return cached
}

export function saveErs(change: Partial<SavedErs>) {
  const next = { ...read(), ...change }
  const text = JSON.stringify(next)
  try {
    localStorage.setItem(KEY, text)
    cachedText = text
  } catch {
    // See read().
  }
  cached = next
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

export const useSavedErs = () =>
  useSyncExternalStore(subscribe, read, () => EMPTY)
