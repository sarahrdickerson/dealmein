import type { Metadata } from "next"
import { Suspense } from "react"

import { DutchExplain } from "@/components/dutch/explain"

export const metadata: Metadata = {
  title: "Dutch explained",
  description: "Dutch for a new player, one short screen at a time.",
}

export default function Page() {
  return (
    <Suspense>
      <DutchExplain />
    </Suspense>
  )
}
