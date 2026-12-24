"use client"

import { changeRules } from "@/components/dutch/use-rules"
import { RuleChoice, RuleSwitch } from "@/components/game/rule-fields"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import {
  PENALTY_CHOICES,
  rulesFromQuery,
  rulesToQuery,
  STARTING_RULES,
  type DutchRules,
} from "@/lib/games/dutch"
import { useSavedGame } from "@/lib/games/saved-game"

export function HouseRules({ rules }: { rules: DutchRules }) {
  const saved = useSavedGame("dutch").rules
  const current = rulesToQuery(rules)
  const set = (change: Partial<DutchRules>) =>
    changeRules({ ...rules, ...change })
  const changed = (key: keyof DutchRules) => rules[key] !== STARTING_RULES[key]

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
      <FieldGroup>
        <RuleChoice
          label="Calling Dutch"
          description="Whether calling uses up your turn"
          changed={changed("callAfterTurn")}
          options={[
            { value: 0, label: "Instead of a turn" },
            { value: 1, label: "After your turn" },
          ]}
          value={Number(rules.callAfterTurn)}
          onChange={(value) => set({ callAfterTurn: value === 1 })}
        />
        <RuleChoice
          label="Wrong match"
          description="Penalty cards you add to yours"
          changed={changed("penalty")}
          options={PENALTY_CHOICES.map((value) => ({
            value,
            label: String(value),
          }))}
          value={rules.penalty}
          onChange={(penalty) => set({ penalty })}
        />
        <RuleSwitch
          id="draw-discard"
          label="Drawing from the discard pile"
          description="You can take the last discard and swap it for one of your cards"
          changed={changed("drawDiscard")}
          checked={rules.drawDiscard}
          onChange={(drawDiscard) => set({ drawDiscard })}
        />
        <RuleSwitch
          id="red-kings"
          label="Red Kings are 0"
          description="Only black Kings count 13"
          changed={changed("redKings")}
          checked={rules.redKings}
          onChange={(redKings) => set({ redKings })}
        />
      </FieldGroup>
      {current && (
        <Button
          variant="outline"
          className="h-11"
          onClick={() => changeRules(STARTING_RULES)}
        >
          Undo all changes
        </Button>
      )}
    </div>
  )
}
