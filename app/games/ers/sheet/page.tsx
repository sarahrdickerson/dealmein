import type { Metadata } from "next"
import { Suspense } from "react"

import { CheatSheet } from "@/components/ers/cheat-sheet"

export const metadata: Metadata = {
  title: "ERS cheat sheet",
  description: "Tonight’s Egyptian Rat Screw rules on one screen.",
}

export default function Page() {
  return (
    <Suspense>
      <CheatSheet />
    </Suspense>
  )
}
