"use client"

import { SearchIcon } from "lucide-react"
import { useState } from "react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import type { Question } from "@/lib/games/questions"

const words = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)

const FILLER = new Set(
  "a an and are at can do does for from get have how i if in is it my of on or should someone the there to u we what when which who with you".split(
    " "
  )
)

export function SettleIt({
  questions,
  placeholder,
  standardLabel,
}: {
  questions: Question[]
  placeholder: string
  /** Comes before the answer that the group’s own rules replaced. */
  standardLabel: string
}) {
  const [search, setSearch] = useState("")
  const wanted = words(search).filter((word) => !FILLER.has(word))
  const found = questions.filter(({ question, answer }) => {
    const text = words(`${question} ${answer}`)
    return wanted.every((word) => text.some((other) => other.startsWith(word)))
  })

  return (
    <div className="flex flex-col gap-5">
      <InputGroup className="h-11">
        <InputGroupInput
          type="search"
          aria-label="Search the rules"
          placeholder={placeholder}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
      {found.length ? (
        <ul className="flex flex-col gap-5 text-base">
          {found.map((item) => (
            <li key={item.id} className="flex flex-col gap-1">
              <h3 className="font-semibold">{item.question}</h3>
              <p>{item.answer}</p>
              {item.standardAnswer && (
                <p className="text-sm text-muted-foreground">
                  {standardLabel}: {item.standardAnswer}
                </p>
              )}
              {item.varies && (
                <p className="text-sm text-muted-foreground">
                  Groups differ on this one, so agree before you play.
                </p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-base text-muted-foreground">
          No rule matches that. Try fewer words, or let the table vote.
        </p>
      )}
    </div>
  )
}
