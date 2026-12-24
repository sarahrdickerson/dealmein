"use client"

import { RuleChoice, RuleSwitch } from "@/components/game/rule-fields"
import { changeRules } from "@/components/ers/use-rules"
import { CardPile } from "@/components/playing-card"
import { Button } from "@/components/ui/button"
import {
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import {
  PENALTY_CHOICES,
  rulesFromQuery,
  rulesToQuery,
  SLAPS,
  STANDARD_RULES,
  TIME_LIMIT_CHOICES,
  type ErsRules,
} from "@/lib/games/ers"
import { useSavedGame } from "@/lib/games/saved-game"

export function HouseRules({ rules }: { rules: ErsRules }) {
  const saved = useSavedGame("ers").rules
  const current = rulesToQuery(rules)
  const set = (change: Partial<ErsRules>) =>
    changeRules({ ...rules, ...change })
  const changed = (key: keyof ErsRules) => rules[key] !== STANDARD_RULES[key]

  return (
    <div className="flex flex-col gap-8">
      {!current && saved && (
        <Button
          variant="secondary"
          className="h-11"
          onClick={() => changeRules(rulesFromQuery(saved))}
        >
          Use your last house rules
        </Button>
      )}
      <FieldSet>
        <FieldLegend>Which slaps count?</FieldLegend>
        <FieldDescription>
          Pictures show the pile, newest card on top.
        </FieldDescription>
        <FieldGroup>
          {SLAPS.map((slap) => (
            <RuleSwitch
              key={slap.id}
              id={`slap-${slap.id}`}
              label={slap.name}
              description={slap.description}
              changed={changed(slap.id)}
              checked={rules[slap.id]}
              onChange={(checked) => set({ [slap.id]: checked })}
            >
              <CardPile
                cards={slap.example}
                between={slap.between}
                className="h-20"
              />
            </RuleSwitch>
          ))}
        </FieldGroup>
      </FieldSet>
      <FieldSet>
        <FieldLegend>Everything else</FieldLegend>
        <FieldGroup>
          <RuleChoice
            label="Wrong slap"
            description="Cards you put under the pile"
            changed={changed("penalty")}
            options={PENALTY_CHOICES.map((value) => ({
              value,
              label: String(value),
            }))}
            value={rules.penalty}
            onChange={(penalty) => set({ penalty })}
          />
          <RuleChoice
            label="Time limit"
            description="Most cards wins when it’s up. There’s no timer in the app, so watch the clock."
            changed={changed("timeLimit")}
            options={TIME_LIMIT_CHOICES.map((value) => ({
              value,
              label: value ? `${value} min` : "None",
            }))}
            value={rules.timeLimit}
            onChange={(timeLimit) => set({ timeLimit })}
          />
          <RuleSwitch
            id="slap-back-in"
            label="Slapping back in"
            description="Players with no cards can slap to rejoin"
            changed={changed("slapBackIn")}
            checked={rules.slapBackIn}
            onChange={(slapBackIn) => set({ slapBackIn })}
          />
        </FieldGroup>
      </FieldSet>
      {current && (
        <Button
          variant="outline"
          className="h-11"
          onClick={() => changeRules(STANDARD_RULES)}
        >
          Go back to standard rules
        </Button>
      )}
    </div>
  )
}
