"use client"

import { ArrowLeftIcon, XIcon } from "lucide-react"
import Link from "next/link"
import { useRef, useState } from "react"

import { Button, buttonVariants } from "@/components/ui/button"
import { useWakeLock } from "@/hooks/use-wake-lock"
import { cn } from "@/lib/utils"

export type ExplainStep = {
  id: string
  title: string
  /** A sentence or two that sounds natural read aloud. */
  text: string
  picture?: React.ReactNode
}

/**
 * "Explain it": a few swipeable screens that teach a game to someone new.
 * Works for any game. Each screen is one idea, one picture, a sentence or two.
 */
export function Explain({
  game,
  steps,
  gameHref,
  practiceHref,
  tableHref,
}: {
  game: string
  steps: ExplainStep[]
  gameHref: string
  practiceHref: string
  tableHref: string
}) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const last = index === steps.length - 1
  useWakeLock()

  function goTo(next: number) {
    const element = track.current
    element?.scrollTo({ left: next * element.clientWidth })
  }

  return (
    <main className="mx-auto flex h-svh w-full max-w-xl flex-col gap-4 pt-5 pb-8">
      <header className="flex items-center justify-between px-5">
        <p className="text-muted-foreground">{game}</p>
        <Link
          href={gameHref}
          aria-label="Close"
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon" }),
            "-mr-2 size-11"
          )}
        >
          <XIcon />
        </Link>
      </header>

      <div
        ref={track}
        role="region"
        aria-label={`How to play ${game}`}
        tabIndex={0}
        onScroll={({ currentTarget: { scrollLeft, clientWidth } }) =>
          setIndex(Math.round(scrollLeft / clientWidth))
        }
        className="no-scrollbar flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:scroll-smooth"
      >
        {steps.map((step) => (
          <section
            key={step.id}
            className="flex w-full shrink-0 snap-center snap-always flex-col gap-6 overflow-y-auto px-5"
          >
            {/* Auto margins center a short screen and let a tall one scroll. */}
            <div className="mt-auto flex flex-col gap-3">
              <h1 className="text-3xl font-bold tracking-tight text-balance">
                {step.title}
              </h1>
              <p className="text-xl">{step.text}</p>
            </div>
            <div className="mb-auto flex justify-center pb-2">
              {step.picture}
            </div>
          </section>
        ))}
      </div>

      <footer className="flex flex-col gap-4 px-5">
        <div
          role="status"
          aria-label={`Screen ${index + 1} of ${steps.length}`}
          className="flex justify-center gap-2"
        >
          {steps.map((step, position) => (
            <span
              key={step.id}
              className={cn(
                "h-2 rounded-full transition-all",
                position === index ? "w-6 bg-primary" : "w-2 bg-input"
              )}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Back"
            className="size-12"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
          >
            <ArrowLeftIcon />
          </Button>
          {last ? (
            <>
              <Link
                href={practiceHref}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-12 flex-1"
                )}
              >
                Practice round
              </Link>
              <Link
                href={tableHref}
                className={cn(buttonVariants(), "h-12 flex-1")}
              >
                Start playing
              </Link>
            </>
          ) : (
            <Button className="h-12 flex-1" onClick={() => goTo(index + 1)}>
              Next
            </Button>
          )}
        </div>
      </footer>
    </main>
  )
}
