import type { Metadata } from "next"
import { Suspense } from "react"

import { GamePage } from "@/components/ers/game-page"

export const metadata: Metadata = {
  title: "Egyptian Rat Screw",
  description: "How to play Egyptian Rat Screw, with your own house rules.",
}

export default function Page() {
  return (
    <Suspense>
      <GamePage />
    </Suspense>
  )
}
