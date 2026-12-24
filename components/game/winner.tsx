"use client"

import { TrophyIcon } from "lucide-react"
import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { DialogClose } from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { TableDialog } from "@/components/game/table-dialog"
import { saveGame, useSavedGame, type GameId } from "@/lib/games/saved-game"

const games = (wins: number) => (wins === 1 ? "1 win" : `${wins} wins`)

function WinnerPicker({ game }: { game: GameId }) {
  const { players } = useSavedGame(game)
  const [name, setName] = useState("")
  const [winner, setWinner] = useState<string>()

  function addPlayer(event: FormEvent) {
    event.preventDefault()
    const added = name.trim()
    const taken = players.some(
      (player) => player.name.toLowerCase() === added.toLowerCase()
    )
    if (added && !taken) {
      saveGame(game, { players: [...players, { name: added, wins: 0 }] })
    }
    setName("")
  }

  function changeWins(who: string, by: number) {
    saveGame(game, {
      players: players.map((player) =>
        player.name === who ? { ...player, wins: player.wins + by } : player
      ),
    })
    setWinner(by > 0 ? who : undefined)
  }

  if (winner !== undefined) {
    const standings = [...players].sort((a, b) => b.wins - a.wins)
    return (
      <div className="flex flex-col gap-6">
        <p className="text-2xl font-semibold" role="status">
          {winner} wins!
        </p>
        <ol className="flex flex-col gap-2 text-base">
          {standings.map((player) => (
            <li key={player.name} className="flex justify-between gap-4">
              <span className="truncate">{player.name}</span>
              <span className="shrink-0 tabular-nums">
                {games(player.wins)}
              </span>
            </li>
          ))}
        </ol>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className="h-11"
            onClick={() => changeWins(winner, -1)}
          >
            Undo
          </Button>
          <DialogClose render={<Button className="h-11" />}>
            Rematch
          </DialogClose>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {players.length > 0 && (
        <ul className="flex flex-col gap-2">
          {players.map((player) => (
            <li key={player.name}>
              <Button
                variant="secondary"
                className="h-12 w-full justify-between"
                onClick={() => changeWins(player.name, 1)}
              >
                <span className="truncate">{player.name}</span>
                <span className="tabular-nums">{games(player.wins)}</span>
              </Button>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={addPlayer}>
        <Field>
          <FieldLabel htmlFor="player-name">Add a player</FieldLabel>
          <div className="flex gap-2">
            <Input
              id="player-name"
              className="h-11"
              autoComplete="off"
              maxLength={30}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <Button
              type="submit"
              variant="outline"
              className="h-11"
              disabled={!name.trim()}
            >
              Add
            </Button>
          </div>
        </Field>
      </form>
      {players.length > 0 && (
        <Button
          variant="ghost"
          className="h-11"
          onClick={() => saveGame(game, { players: [] })}
        >
          Clear players and wins
        </Button>
      )}
    </div>
  )
}

export function Winner({
  game,
  className,
}: {
  game: GameId
  className?: string
}) {
  return (
    <TableDialog
      trigger={
        <Button className={className}>
          <TrophyIcon data-icon="inline-start" />
          Who won?
        </Button>
      }
      title="Who won?"
      description="Only if you want to keep count. It’s saved on this phone."
    >
      <WinnerPicker game={game} />
    </TableDialog>
  )
}
