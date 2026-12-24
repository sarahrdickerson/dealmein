"use client"

import { useSearchParams } from "next/navigation"

import {
  dutchHref,
  rulesFromQuery,
  rulesToQuery,
  type DutchRules,
} from "@/lib/games/dutch"
import { saveGame } from "@/lib/games/saved-game"

/** The house rules in the web address. */
export function useRules() {
  return rulesFromQuery(useSearchParams().toString())
}

export function changeRules(rules: DutchRules) {
  window.history.replaceState(null, "", dutchHref("", rules))
  saveGame("dutch", { rules: rulesToQuery(rules) })
}
