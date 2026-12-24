import type { Metadata } from "next"
import { Suspense } from "react"

import { GamePage } from "@/components/dutch/game-page"

export const metadata: Metadata = {
  title: "Dutch",
  description: "How to play Dutch, with your own house rules.",
}

export default function Page() {
  return (
    <Suspense>
      <GamePage />
    </Suspense>
  )
}
