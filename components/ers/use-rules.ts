"use client"

import { useSearchParams } from "next/navigation"

import {
  ersHref,
  rulesFromQuery,
  rulesToQuery,
  type ErsRules,
} from "@/lib/games/ers"
import { saveErs } from "@/lib/games/ers-storage"

/** The house rules in the web address. */
export function useRules() {
  return rulesFromQuery(useSearchParams().toString())
}

export function changeRules(rules: ErsRules) {
  window.history.replaceState(null, "", ersHref("", rules))
  saveErs({ rules: rulesToQuery(rules) })
}
