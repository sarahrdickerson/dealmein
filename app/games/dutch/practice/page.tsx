import type { Metadata } from "next"
import { Suspense } from "react"

import { DutchPractice } from "@/components/dutch/practice"

export const metadata: Metadata = {
  title: "Dutch practice round",
  description: "A guided first round of Dutch with real cards.",
}

export default function Page() {
  return (
    <Suspense>
      <DutchPractice />
    </Suspense>
  )
}
