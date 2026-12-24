import { Badge } from "@/components/ui/badge"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function RuleChoice({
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

export function RuleSwitch({
  id,
  label,
  description,
  changed,
  checked,
  onChange,
  children,
}: {
  id: string
  label: string
  description: string
  changed: boolean
  checked: boolean
  onChange: (checked: boolean) => void
  /** A picture of the rule, under its description. */
  children?: React.ReactNode
}) {
  return (
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor={id}>
          {label}
          {changed && <Badge>Changed</Badge>}
        </FieldLabel>
        <FieldDescription>{description}</FieldDescription>
        {children}
      </FieldContent>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </Field>
  )
}
