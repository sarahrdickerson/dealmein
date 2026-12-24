import type { Metadata } from "next"
import { Suspense } from "react"

import { CheatSheet } from "@/components/dutch/cheat-sheet"

export const metadata: Metadata = {
  title: "Dutch cheat sheet",
  description: "Tonight’s Dutch rules on one screen.",
}

export default function Page() {
  return (
    <Suspense>
      <CheatSheet />
    </Suspense>
  )
}
