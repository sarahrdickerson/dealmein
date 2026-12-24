/* Rules travel in the web address, and only what differs from standard is
   written, so the plain address always means the standard game. */

type RuleSet = Record<string, boolean | number>

export function writeRules<T extends RuleSet>(rules: T, standard: T): string {
  const params = new URLSearchParams()
  for (const key of Object.keys(standard)) {
    if (rules[key] !== standard[key])
      params.set(key, String(Number(rules[key])))
  }
  return params.toString()
}

/** Anything missing or not allowed falls back to the standard rule. */
export function readRules<T extends RuleSet>(
  query: string,
  standard: T,
  choices: { [Key in keyof T]?: number[] }
): T {
  const params = new URLSearchParams(query)
  const changes: RuleSet = {}
  for (const key of Object.keys(standard)) {
    const value = params.get(key)
    if (value === null) continue
    if (typeof standard[key] === "boolean") {
      if (value === "0" || value === "1") changes[key] = value === "1"
    } else if (choices[key]?.map(String).includes(value)) {
      changes[key] = Number(value)
    }
  }
  return { ...standard, ...changes }
}
