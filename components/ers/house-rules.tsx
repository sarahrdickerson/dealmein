"use client"

import { changeRules } from "@/components/ers/use-rules"
import { CardPile } from "@/components/playing-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  PENALTY_CHOICES,
  rulesFromQuery,
  rulesToQuery,
  SLAPS,
  STANDARD_RULES,
  TIME_LIMIT_CHOICES,
  type ErsRules,
} from "@/lib/games/ers"
import { useSavedErs } from "@/lib/games/ers-storage"

function Choice({
  label,
  description,
  changed,
  options,
  value,
  onChange,
}: {
  label: string
  description: string
  changed: boolean
  options: { value: number; label: string }[]
  value: number
  onChange: (value: number) => void
}) {
  return (
    <Field>
      <FieldTitle>
        {label}
        {changed && <Badge>Changed</Badge>}
      </FieldTitle>
      <FieldDescription>{description}</FieldDescription>
      <ToggleGroup
        aria-label={label}
        variant="outline"
        value={[String(value)]}
        onValueChange={([next]) => next !== undefined && onChange(Number(next))}
      >
        {options.map((option) => (
          <ToggleGroupItem
            key={option.value}
            value={String(option.value)}
            className="h-11 flex-1"
          >
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Field>
  )
}

export function HouseRules({ rules }: { rules: ErsRules }) {
  const saved = useSavedErs().rules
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
            <Field key={slap.id} orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor={`slap-${slap.id}`}>
                  {slap.name}
                  {changed(slap.id) && <Badge>Changed</Badge>}
                </FieldLabel>
                <FieldDescription>{slap.description}</FieldDescription>
                <CardPile
                  cards={slap.example}
                  between={slap.between}
                  className="h-20"
                />
              </FieldContent>
              <Switch
                id={`slap-${slap.id}`}
                checked={rules[slap.id]}
                onCheckedChange={(checked) => set({ [slap.id]: checked })}
              />
            </Field>
          ))}
        </FieldGroup>
      </FieldSet>
      <FieldSet>
        <FieldLegend>Everything else</FieldLegend>
        <FieldGroup>
          <Choice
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
          <Choice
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
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="slap-back-in">
                Slapping back in
                {changed("slapBackIn") && <Badge>Changed</Badge>}
              </FieldLabel>
              <FieldDescription>
                Players with no cards can slap to rejoin
              </FieldDescription>
            </FieldContent>
            <Switch
              id="slap-back-in"
              checked={rules.slapBackIn}
              onCheckedChange={(slapBackIn) => set({ slapBackIn })}
            />
          </Field>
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
