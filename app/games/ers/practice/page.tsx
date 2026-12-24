import type { Metadata } from "next"
import { Suspense } from "react"

import { PracticeRound } from "@/components/ers/practice-round"

export const metadata: Metadata = {
  title: "ERS practice round",
  description: "A guided first round of Egyptian Rat Screw with real cards.",
}

export default function Page() {
  return (
    <Suspense>
      <PracticeRound />
    </Suspense>
  )
}
